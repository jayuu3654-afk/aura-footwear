#!/usr/bin/env bash
set -euo pipefail

SRC_DIR="/home/jayu/Pictures/lysa"
OUT_DIR="/home/jayu/.gemini/antigravity/scratch/shoe-store/public/media"

process_clip() {
  local name="$1"
  local input="$2"
  local fps="$3"
  local target_dir="$OUT_DIR/$name"

  echo "=== Processing $name ($input) ==="
  mkdir -p "$target_dir/frames"
  rm -f "$target_dir/frames/"*.webp "$target_dir/poster.webp" "$target_dir/loop.mp4"

  # Clean exact-16:9 crop removes the bottom-right sparkle completely with zero smudge
  local vf_frames="crop=1600:900:100:0,fps=${fps},scale=1280:720:flags=lanczos"
  local vf_poster="crop=1600:900:100:0,scale=1280:720:flags=lanczos"
  local vf_video="crop=1600:900:100:0,scale=1280:720:flags=lanczos"

  # Extract scroll-scrub WebP frame sequence
  ffmpeg -y -hide_banner -loglevel error -i "$input" \
    -vf "$vf_frames" \
    -c:v libwebp -quality 76 -compression_level 4 \
    "$target_dir/frames/frame_%04d.webp"

  # Extract crisp poster (2.5s in for best angle)
  ffmpeg -y -hide_banner -loglevel error -ss 00:00:02.500 -i "$input" \
    -frames:v 1 -vf "$vf_poster" \
    -c:v libwebp -quality 82 \
    "$target_dir/poster.webp"

  # Extract compressed mobile/reduced-motion MP4 loop
  ffmpeg -y -hide_banner -loglevel error -i "$input" \
    -vf "$vf_video" \
    -an -c:v libx264 -preset fast -crf 24 -pix_fmt yuv420p -movflags +faststart \
    "$target_dir/loop.mp4"

  local count
  count=$(ls -1 "$target_dir/frames/"*.webp | wc -l)
  echo "Done: $name -> $count frames"
}

process_clip "hero-obsidian" "$SRC_DIR/893787646_1797679537265102.mp4" 12
process_clip "edition-pearl" "$SRC_DIR/1063323590_1797679602873701.mp4" 12
process_clip "story-macro"   "$SRC_DIR/403018417_1797679674514793.mp4" 10

# Extract curated product gallery stills
mkdir -p "$OUT_DIR/stills"
for spec in \
  "obsidian-rear:$SRC_DIR/893787646_1797679537265102.mp4:00:00:00.200" \
  "obsidian-profile:$SRC_DIR/893787646_1797679537265102.mp4:00:00:03.200" \
  "obsidian-side:$SRC_DIR/893787646_1797679537265102.mp4:00:00:04.500" \
  "obsidian-front:$SRC_DIR/893787646_1797679537265102.mp4:00:00:06.500" \
  "pearl-side:$SRC_DIR/1063323590_1797679602873701.mp4:00:00:00.300" \
  "pearl-rear:$SRC_DIR/1063323590_1797679602873701.mp4:00:00:02.200" \
  "pearl-hero:$SRC_DIR/1063323590_1797679602873701.mp4:00:00:04.200" \
  "macro-toe:$SRC_DIR/403018417_1797679674514793.mp4:00:00:01.000" \
  "macro-mid:$SRC_DIR/403018417_1797679674514793.mp4:00:00:04.500" \
  "macro-heel:$SRC_DIR/403018417_1797679674514793.mp4:00:00:08.000"
do
  IFS=':' read -r out_name src ts_h ts_m ts_s <<< "$spec"
  ts="${ts_h}:${ts_m}:${ts_s}"
  ffmpeg -y -hide_banner -loglevel error -ss "$ts" -i "$src" \
    -frames:v 1 -vf "crop=1600:900:100:0,scale=1280:720:flags=lanczos" \
    -c:v libwebp -quality 84 \
    "$OUT_DIR/stills/${out_name}.webp"
done

echo "=== ALL MEDIA READY ==="
du -sh "$OUT_DIR"/*
