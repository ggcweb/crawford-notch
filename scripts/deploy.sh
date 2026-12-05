#!/usr/bin/env bash
# Deploy the static export (out/) to SiteGround: crawfordnotchcamping.com
# SSH key "kai-deploy" (~/.ssh/id_ed25519) is registered in this site's Site Tools > Devs > SSH Keys Manager.
set -euo pipefail
cd "$(dirname "$0")/.."

HOST="${CN_SSH_HOST:-ssh.crawfordnotchcamping.com}"
PORT="${CN_SSH_PORT:-18765}"
USER_="${CN_SSH_USER:-u57-omdspvhjwyki}"
KEY="${CN_SSH_KEY:-$HOME/.ssh/id_ed25519}"
DOCROOT="www/crawfordnotchcamping.com/public_html/"
SSH="ssh -i $KEY -o IdentitiesOnly=yes -p $PORT"

[ -f out/index.html ] || { echo "out/ missing: run npm run build first" >&2; exit 1; }

# Snapshot the live docroot before overwriting it
$SSH "$USER_@$HOST" "mkdir -p ~/tmp && tar czf ~/tmp/public_html-\$(date +%Y%m%d-%H%M%S).tgz -C www/crawfordnotchcamping.com public_html"

rsync -az --delete --exclude='.well-known' -e "$SSH" out/ "$USER_@$HOST:$DOCROOT"

$SSH "$USER_@$HOST" "site-tools-client domain-all update id=1 flush_cache=1" >/dev/null && echo "Uploaded and cache flushed."
echo "Then: npm run indexnow"
