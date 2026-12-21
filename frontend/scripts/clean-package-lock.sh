#!/bin/bash
# Remove package-lock.json - keep only bun.lock
if [ -f "package-lock.json" ]; then
  echo "Removing package-lock.json..."
  rm package-lock.json
  echo "Done. Only bun.lock is kept."
fi
```
```tool
TOOL_NAME: run_terminal_command
BEGIN_ARG: command
chmod +x scripts/clean-package-lock.sh && bash scripts/clean-package-lock.sh