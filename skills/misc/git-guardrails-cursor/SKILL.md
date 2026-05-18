---
name: git-guardrails-cursor
description: 配置 Cursor 的 beforeShellExecution 钩子，在运行前拦截 push、reset --hard、clean、branch -D 等危险 git 命令。适用于用户要防止破坏性 git 操作、添加 git 安全钩子或在 Cursor 中禁止 push/reset 时。
---

# Setup Git Guardrails (Cursor)

Sets up a `beforeShellExecution` hook that intercepts and blocks dangerous git commands before the agent runs them.

## What Gets Blocked

- `git push` (all variants including `--force`)
- `git reset --hard`
- `git clean -f` / `git clean -fd`
- `git branch -D`
- `git checkout .` / `git restore .`

When blocked, the agent sees a message that it does not have authority to run the command.

## Steps

### 1. Ask scope

Ask the user: install for **this project only** (`.cursor/hooks.json`) or **all projects** (`~/.cursor/hooks.json`)?

### 2. Copy the hook script

The bundled script is at: [scripts/block-dangerous-git.sh](scripts/block-dangerous-git.sh)

Copy it based on scope:

- **Project**: `.cursor/hooks/block-dangerous-git.sh`
- **Global**: `~/.cursor/hooks/block-dangerous-git.sh`

Make it executable (`chmod +x` on Unix; on Windows, Git Bash or WSL is fine).

### 3. Add hook to hooks.json

Merge into the appropriate `hooks.json` (create the file if missing). Do not remove unrelated hooks.

**Project** (`.cursor/hooks.json`):

```json
{
  "version": 1,
  "hooks": {
    "beforeShellExecution": [
      {
        "command": ".cursor/hooks/block-dangerous-git.sh",
        "failClosed": true
      }
    ]
  }
}
```

**Global** (`~/.cursor/hooks.json`):

```json
{
  "version": 1,
  "hooks": {
    "beforeShellExecution": [
      {
        "command": "./hooks/block-dangerous-git.sh",
        "failClosed": true
      }
    ]
  }
}
```

Paths for global hooks are relative to `~/.cursor/`.

### 4. Ask about customization

Ask if the user wants to add or remove patterns from the blocked list. Edit the copied script accordingly.

### 5. Verify

Requires `jq` on PATH. From the project root:

```bash
echo '{"command":"git push origin main"}' | .cursor/hooks/block-dangerous-git.sh
```

Should exit with code `2` and print a blocked message to stderr.
