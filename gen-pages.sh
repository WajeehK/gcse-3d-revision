#!/usr/bin/env bash
# Regenerates the topic HTML pages from partials/ (shared top bar + stage chrome).
set -e
cd "$(dirname "$0")"
source partials/topbar.sh
for p in physics maths chemistry biology; do [ -f partials/$p.sh ] && source partials/$p.sh; done
echo "pages generated"
