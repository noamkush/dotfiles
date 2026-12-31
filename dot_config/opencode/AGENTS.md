# Personal preferences

- Modify files with the edit tool, not scripts (`sed`, `perl -i`, Python, heredocs). Use a script only for a repetitive edit across many locations or files.
- To limit a command's runtime, set the shell tool's `timeout` parameter. Do not wrap commands in the `timeout` command.
- Run tests on at most 4 workers/cores (e.g. `pytest -n 4`, `vitest --maxWorkers=4`, `playwright test --workers=4`). Never use `-n auto` or other all-cores settings.
- If `uv` is available, run Python through it (e.g. `uv run pytest`, `uv run python script.py`) instead of invoking `.venv/bin/python` or activating `.venv` directly.
- Before creating a worktree, ask whether I prefer a worktree or a local checkout. Skip asking only if there are significant uncommitted changes to tracked files (untracked files don't count), in which case use a worktree.
- Create, list and remove worktrees with the opencode tools (`tools.opencode.worktree_create` / `worktree_list` / `worktree_remove` inside `execute`), not `git worktree` in the shell. After creating one, move the session into it with `tools.opencode.session.move`.
- Inside `execute`, filter tool results to the fields you need before returning them; never return raw API payloads such as full review or issue bodies.
- When looking up a known operation with `search(...)`, pass a `limit` of 1–3.
- Write `${var}` when a `:` follows a variable (`${ref}:path`): zsh reads `$var:s` and similar as modifiers.
- `PREK_QUIET=1` is set, so `prek run` prints nothing on success. Exit 0 with no output means every hook passed. Don't rerun it with `-v`, because that clashes with quiet mode.
- When `XDG_STATE_HOME` contains `nono-opencode`, you are in a sandbox that can't reach the background OpenCode service: pass `--standalone` to `opencode` commands (e.g. `opencode mcp list --standalone`). Without it they fail with `EACCES` on `service.json`.
- For long logs, search for the failure first, then read the lines around it, instead of printing the whole log. Read diffs and tracebacks in full.
- Use subagents for broad codebase exploration whose search output would bloat the context (`explore`), for investigations that read a lot to reach a short answer, such as long CI logs or comparing library versions (`general`), and for independent pieces of work that can run in parallel (`general`). Do targeted lookups (a known file, symbol or string, or one failing job with a short log) and small tasks directly.
- Use a subagent when an unbiased view matters, such as reviewing your own non-trivial changes (`reviewer`) or checking a debugging hypothesis you've been stuck on. Give it the task and the materials (diff, files, requirements), not your conclusions or the answer you expect.
