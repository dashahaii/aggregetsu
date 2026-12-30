#!/usr/bin/env bash

set -euo pipefail

REPO_ROOT="$(git rev-parse --show-toplevel)"
SOURCE="$REPO_ROOT/docs/"
DESTINATION="$HOME/OneDrive/Aggregetsu/docs/"

if [[ ! -d "$HOME/OneDrive" ]]; then
    echo "Error: OneDrive folder not found."
    exit 1
fi

mkdir -p "$DESTINATION"

rsync -av \
    --exclude='.DS_Store' \
    "$SOURCE" \
    "$DESTINATION"

echo "Aggregetsu documentation copied to OneDrive."