#!/usr/bin/env bash
# publish_branch.sh DIR BRANCH MESSAGE: replace BRANCH with the contents of DIR (one commit), with a README credit.
set -euo pipefail
dir="$1"; branch="$2"; msg="$3"
cat > "$dir/README.md" <<'MD'
# Canada halal: certifier lists and businesses' own websites
Made by `.github/workflows/canada-halal.yml` (data-pipeline/canada_halal.py). Facts only, each with the page it was
read from and the date. Certifier lists: read from each certifier's own public site (robots.txt respected); the
certifier stays the authority, and every place links back to its page. Websites: one short quote from the business's
own site. Candidate places from Overture Maps (© Overture Maps Foundation; Meta, Microsoft, Foursquare and others,
CDLA-Permissive-2.0, Apache-2.0 and other open licences per record). Map points © OpenStreetMap contributors (ODbL),
via Photon (komoot) and Nominatim. Nothing here is shown in Adhanest until a reviewed import.
MD
cd "$dir"
rm -rf .git
git init -q -b "$branch"
git config user.name "adhan-home-data"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
git add -A
git commit -q -m "$msg"
git push -q -f "https://x-access-token:${GITHUB_TOKEN}@github.com/${GITHUB_REPOSITORY}.git" "$branch"
