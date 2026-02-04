#!/bin/bash

# Make hook scripts executable
chmod +x "$CLAUDE_PROJECT_DIR/tooling/claude/hooks/"*.mjs

# Only run remaining setup in remote environments
if [ "$CLAUDE_CODE_REMOTE" != "true" ]; then
  exit 0
fi

## nvm modifies the environment, so we need to persist the changes it makes
## in this start script's shell for future bash commands that claude runs.
ENV_BEFORE=$(export -p | sort)

# Download and install nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash

# in lieu of restarting the shell
\. "$HOME/.nvm/nvm.sh"

nvm install 22
nvm use 22

npm install -g corepack
yarn
yarn build

if [ -n "$CLAUDE_ENV_FILE" ]; then
  ENV_AFTER=$(export -p | sort)
  comm -13 <(echo "$ENV_BEFORE") <(echo "$ENV_AFTER") >> "$CLAUDE_ENV_FILE"
fi

source ~/.bashrc

exit 0
