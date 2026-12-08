#!/bin/sh
# Serve the app locally so Chrome can install or update it.
cd -- "$(dirname -- "$0")" || exit 1

printf '%s\n' 'Serving Markdown Viewer at http://localhost:8080/' \
    'Open that URL in Chrome. Press Ctrl+C when done.'
exec python3 -m http.server --bind 127.0.0.1 8080
