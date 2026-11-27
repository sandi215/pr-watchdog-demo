# pr-watchdog-demo

Demo target repo for **PR Watchdog** (Agentware hackathon, Track T5).

This repo exists so the watchdog has a real, public PR to review on camera.
The open PR `risky-login` adds a login helper with a deliberately risky diff
(a secret-looking string, a dependency bump, shell execution) — the watchdog
flags it, runs the tests, and comments. Nothing here is real: the "AWS key"
is AWS's published example value, and the code is a toy.

- Main branch: clean login helper, passing tests.
- PR branch `risky-login`: the risky diff the watchdog reviews.
