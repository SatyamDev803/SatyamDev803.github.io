---
title: Resuming a dropped voice AI call where it left off
date: 2026-12-01
summary: I saved a speech model's working memory when a call dropped and put it back on reconnect. Across 333 test interviews it resumed in 31 ms, never greeted the caller twice, and showed exactly where restore alone falls short.
---

Voice AI that listens and talks at the same time keeps the whole conversation in its working memory: the KV cache of a transformer. When the network drops, most serving systems tie that memory to the connection, so it is simply gone. The usual recovery is to open a fresh session and put a text summary of the conversation into the new prompt, the way summary-based dialogue memory works.

That works, but it resets the model. In my tests it almost always greeted the user again, as if meeting them for the first time, even when the prompt told it not to.

So I asked a simple question: what if we keep the memory itself?

## The model

[duplexresume](https://github.com/SatyamDev803/duplexresume) runs NVIDIA PersonaPlex 7B, an open full-duplex speech model fine-tuned from Moshi. It hears and speaks at the same time, in 80 ms audio frames (12.5 a second) encoded by the Mimi codec, and it attends over a ring of 2,048 frames: a little under three minutes of conversation. Once a call passes about 154 seconds, the ring wraps and the oldest frames start to fall out, apart from a short pinned prompt at the start.

## Why this is harder than it sounds

Saving and reloading KV caches is common in text serving, where it avoids recomputing long chats and helps systems recover from failures. Two things make it harder here.

- **There is no text to rebuild from.** A speech model's memory is built from audio, so you cannot recompute the cache from a transcript. Either you keep the exact state, or you lose it.
- **It has to run in real time.** To answer within each 80 ms frame, the model replays its steps as CUDA graphs. On an A100 40 GB a step took 57.6 ms at the median and 62.2 ms at p95 with graphs, against 373 ms at p95 without them, far over budget. CUDA graphs replay against fixed memory buffers, so a restore cannot swap in new tensors. It has to copy the saved values into the live ones, in place.

## What gets saved

A snapshot holds everything the model carries from one step to the next: the transformer's KV caches and their offsets, the token delay buffer, the state of both Mimi codecs, and PyTorch's random number generator. Until the ring wraps, only the filled cache slots are saved.

The snapshot can live in three places: GPU memory, pinned CPU memory, or local disk. A full-ring snapshot is 1,183 MiB, or 648 MiB with the KV caches stored in float8. Float8 is smaller but lossy, so it does not restore the conversation exactly.

The server is a WebSocket server (aiohttp) built on PersonaPlex's own handler, with session IDs and a JSON event channel. When a client disconnects, it saves the state. When the same session reconnects, it validates the whole snapshot first, then copies it back in place. Like PersonaPlex, it serves one session at a time.

## How I tested it

I wrote a fictional job interview and rendered the candidate's side with a text-to-speech voice (Kokoro). In the first 44 seconds the candidate tells the AI interviewer five facts about himself. At a turn boundary the client closes the connection, waits 5 seconds, and reconnects in one of ten modes. The main ones are:

- **Restore:** put the saved state back, from GPU, CPU or disk, including from a new server process or a second machine.
- **Text replay:** a fresh session with a text summary of the conversation in its prompt.
- **Fresh session:** start again with nothing.
- **Hybrid:** restore, plus a short summary of the facts (more on this below).
- **No drop:** the same call with no disconnect, as the control.

After the reconnect, I scored the model's words for recall of the five facts and for a second greeting, and timed the reconnect.

That came to 333 sessions in seven experiments: a main experiment, a sweep over how late in the call the drop happens, the hybrid, a recap ablation, new-process restores, cross-machine restores, and a sweep over the replay prompt's size cap. They ran on NVIDIA A100 GPUs (40 GB and 80 GB) on Modal. The server logs cover 21 GPU-hours, and every session finished without an error.

## What happened

**Restore is exact.** After a restore, the model's output matched the original run for 20 of 20 steps, from GPU, CPU and disk alike. It stayed exact after the ring had wrapped (tested on pinned CPU). Only float8 did not.

**Restore is fast.** The median reconnect took 31 ms, against 677 ms for text replay and 326 ms for a fresh session. That is about 20 times faster than text replay.

**Restore never says hello twice.** None of the 154 restored sessions greeted the user again, across every tier, process and machine. Text replay did in 76 of 79 sessions, and a fresh session did every time (21 of 21), despite an explicit instruction not to.

**A snapshot survives the server.** Restored from disk in a brand-new process, and on a second GPU machine, the model's words after the reconnect were identical, token for token, to a same-process disk restore of the same seed (10 of 10 seed pairs each). A new process added only about 20 ms (257 and 426 ms, against 235 and 404 ms). Moving the snapshot to another machine through shared network storage, though, interrupted the call for a median of 17 to 19 seconds. That is far too slow for a seamless reconnect, and it is the part to fix next.

## Where restore falls short

Restore can only give back what the model still had. With ten seeds per drop point, recall of the five facts after a restore was not significantly different from text replay for drops up to 207 seconds into the call. At 239 seconds it fell to 0.08, close to a call that never dropped (0.10), while text replay kept 0.56 (p = 0.001, or 0.007 after Holm correction for multiple tests).

The facts had most likely scrolled out of the model's attention window, and putting the memory back cannot bring back what the model had already lost. The control agrees: the uninterrupted call forgot them too.

I am careful with that "most likely". In a recap ablation I removed the turn where the model repeats the facts back. Recall after restore at 207 seconds dropped from 0.44 to 0.08 (p = 0.024, uncorrected), which fits the idea that the recap kept the facts alive. But recall also fell at 146 seconds (0.64 to 0.32), where the facts should still be in the window, so the ablation does not fully isolate the window as the cause.

## The hybrid

The two methods fail under opposite conditions. Text replay keeps the facts but restarts the conversation. Restore keeps the conversation but cannot recover facts the model has already forgotten.

So the hybrid does both. It restores the exact state, then splices a short summary of every fact stated so far into the model's pinned prompt, the part of the ring that never scrolls out. It recalled 0.40 of the facts at 66 seconds, 0.74 at 207 seconds and 0.58 at 239 seconds, not significantly different from text replay, with no second greeting in any of its 30 sessions. Its reconnect took about half a second (538 and 518 ms at the two late drop points), because the summary has to be processed first.

## What I would not claim

This is a small study, and the write-up says so.

- One model, one scripted interview and one synthetic candidate voice, with ten seeds per condition at most. Most recall differences before 207 seconds are within noise.
- The candidate is a fixed recording that does not react to the model, and the voice differs from the speech the model was trained on.
- Scoring is heuristic: recall is a keyword match and a second greeting is found with a word list. I spot-checked transcripts by hand.
- The summaries for text replay and the hybrid come from the script, not from what the model understood, which favours both over restore.
- The cross-machine runs went through network storage and a TLS tunnel, so their timings are an upper bound.

Still to do: moving snapshots directly between machines, other models and scenarios, real users who react to the model, and summaries written by a model.

## What I take from it

For a short drop, restoring the memory is the right default: it is exact, it is fast, and the caller never hears the AI start over. For a long call, the memory alone is not enough, and a small summary of the facts on top closes the gap. And because a snapshot survives the process, a crashed or redeployed server does not have to mean a lost conversation.

## Code and paper

Everything is open: the code, every run record, and the preprint, [Resuming a Full-Duplex Speech Language Model After a Dropped Connection: Exact KV-Cache Restore, Text Replay, and a Hybrid](https://github.com/SatyamDev803/duplexresume/blob/main/paper/duplexresume.pdf) ([DOI](https://doi.org/10.5281/zenodo.24713103)). Everything except the model itself runs in the test suite on a laptop, against fake modules built on PersonaPlex's streaming interface, so you can read and test the restore logic without a GPU. The [project docs](https://github.com/SatyamDev803/duplexresume/tree/main/projectDocs) cover the design, every result table and how to rerun the experiments.
