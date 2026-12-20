#!/bin/bash
set -euo pipefail

usage() {
  cat <<'TEXT'
Usage: bash scripts/prepare-video.sh
       bash scripts/prepare-video.sh SOURCE {videos|motion} SLUG [START_SECONDS]

Run without arguments to add a clip interactively and optionally deploy it.

Example: bash scripts/prepare-video.sh "$HOME/Movies/Brand Film.mov" videos brand-film 2
Use a lowercase slug with letters, numbers, and hyphens.
TEXT
}

fail() {
  printf '%s\n' "$*" >&2
  exit 1
}

if [[ ${1:-} == --help || ${1:-} == -h ]]; then
  usage
  exit 0
fi

if (( $# == 0 )); then
  command -v node >/dev/null || fail "Install Node.js 24 before using the interactive workflow."
  exec node "$(dirname -- "${BASH_SOURCE[0]}")/publish-video.mjs"
fi

if (( $# < 3 || $# > 4 )); then
  usage >&2
  exit 1
fi

for tool in ffmpeg ffprobe; do
  command -v "$tool" >/dev/null || fail "Install FFmpeg first with brew install ffmpeg."
done

source_file=$1
slug=$3
preview_start=${4:-}
[[ -f "$source_file" ]] || fail "Source video does not exist: $source_file"
[[ "$slug" =~ ^[a-z0-9]+(-[a-z0-9]+)*$ ]] || fail "Use a slug such as brand-film."

case "$2" in
  videos) folder=video-edits; gallery=Videos ;;
  motion) folder=motion-graphics; gallery=Motion ;;
  *) fail "Choose videos or motion." ;;
esac

if [[ -n "$preview_start" && ! "$preview_start" =~ ^[0-9]+([.][0-9]+)?$ ]]; then
  fail "Start time must be a non-negative number of seconds, such as 2 or 2.5."
fi

project_root=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd)
output_dir="$project_root/public/media/$folder"
mkdir -p "$output_dir"
stage="$output_dir/.$slug.import"
mkdir "$stage" 2>/dev/null || fail "An import is already running or was interrupted for '$slug'."

cleanup() {
  rm -f "$stage/$slug.mp4" "$stage/$slug.jpg" "$stage/$slug-preview.mp4"
  rmdir "$stage"
}
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

for asset in "$slug.mp4" "$slug.jpg" "$slug-preview.mp4"; do
  if [[ -e "$output_dir/$asset" || -L "$output_dir/$asset" ]]; then
    fail "Already exists: public/media/$folder/$asset. Choose a new slug."
  fi
done

full="$stage/$slug.mp4"
printf 'Encoding the web video…\n'
ffmpeg -nostdin -hide_banner -loglevel error -i "$source_file" \
  -map 0:V:0 -map '0:a:0?' \
  -vf "scale='min(iw,1280)':'min(ih,1280)':force_original_aspect_ratio=decrease:force_divisible_by=2:reset_sar=1,fps='min(source_fps,30)'" \
  -c:v libx264 -preset veryfast -crf 23 -maxrate 2200k -bufsize 4400k -pix_fmt yuv420p \
  -c:a aac -b:a 112k -movflags +faststart "$full"

if (( $(wc -c < "$full") >= 104857600 )); then
  fail "The web video reached 100 MiB. Trim it or export a smaller version before adding it to GitHub."
fi

duration=$(ffprobe -v error -show_entries format=duration -of default=nw=1:nk=1 "$full")
if [[ -z "$preview_start" ]]; then
  preview_start=$(awk -v duration="$duration" 'BEGIN { print (duration >= 2 ? 1 : 0) }')
fi
awk -v start="$preview_start" -v duration="$duration" 'BEGIN { exit !(start < duration) }' ||
  fail "Preview start must be before the end of the web video ($duration seconds)."

preview_scale="scale='min(iw,576)':'min(ih,576)':force_original_aspect_ratio=decrease:force_divisible_by=2:reset_sar=1"
printf 'Creating the poster and muted preview…\n'
ffmpeg -nostdin -hide_banner -loglevel error -ss "$preview_start" -i "$full" \
  -map 0:v:0 -frames:v 1 -vf "$preview_scale" -q:v 3 "$stage/$slug.jpg"

ffmpeg -nostdin -hide_banner -loglevel error -ss "$preview_start" -i "$full" -t 4 \
  -map 0:v:0 -an -vf "$preview_scale,fps='min(source_fps,16)'" \
  -c:v libx264 -preset veryfast -crf 27 -pix_fmt yuv420p -movflags +faststart "$stage/$slug-preview.mp4"

for asset in "$slug.mp4" "$slug.jpg" "$slug-preview.mp4"; do
  [[ -s "$stage/$asset" ]] || fail "No usable $asset was created. Try an earlier preview start."
done

dimensions=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0:s=x "$full")
for asset in "$slug.mp4" "$slug.jpg" "$slug-preview.mp4"; do
  mv "$stage/$asset" "$output_dir/$asset"
  printf 'Created public/media/%s/%s\n' "$folder" "$asset"
done

cat <<TEXT

Add an entry to WORK_GALLERIES.$gallery in src/data.ts with a unique id, title, tag, and these fields:

  src: "/media/$folder/$slug.jpg",
  video: "/media/$folder/$slug.mp4",
  preview: "/media/$folder/$slug-preview.mp4",
  aspectRatio: "${dimensions%x*} / ${dimensions#*x}",
TEXT
