#!/bin/zsh
base=$1
label=$2
shift 2
export CHROME_PATH='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
routes=( / /fonoaudiologa-ninos-chillan /ads/voz-disfonia-online )
names=( home pilar voz )
profiles=( "$@" )
if (( ${#profiles} == 0 )); then profiles=( mobile desktop ); fi
for profile in "${profiles[@]}"; do
  preset=()
  if [[ "$profile" == desktop ]]; then preset=( --preset=desktop ); fi
  for i in 1 2 3; do
    prefix=".perf-a11y/$label-$profile-${names[$i]}"
    TZ=America/Argentina/Buenos_Aires date '+%FT%T%z' > "$prefix.time"
    .perf-a11y/node_modules/.bin/lighthouse "$base${routes[$i]}" "${preset[@]}" --output=json --output-path="$prefix.json" --chrome-flags='--headless --no-first-run' --only-categories=performance,accessibility,best-practices,seo --quiet > "$prefix.log" 2>&1
    printf '%s %s\n' "$prefix" "$?"
  done
done
