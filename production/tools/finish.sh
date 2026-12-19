#!/usr/bin/env bash
# Final mux for every episode: video + mix + ryansingh.co watermark (Ryan, 19 Dec).
# Usage (from production/epNN): ../tools/finish.sh build/frames.mp4 build/mix.wav build/epNN.mp4
# Layers burned into the pixels (re-encoded, never -c:v copy):
#   1. faint diagonal ryansingh.co pattern over the whole frame, characters included
#   2. a readable ryansingh.co badge that jumps between 4 spots every 3 s and drifts
#   3. copyright/comment metadata (platforms may strip this; layers 1-2 can't be stripped)
set -euo pipefail
IN_V=$1; IN_A=$2; OUT=$3
HERE=$(cd "$(dirname "$0")" && pwd)
WM=$(mktemp -d)
python3 "$HERE/make_watermark.py" "$WM" >/dev/null
# badge spots: gaps between the top props and the cast's heads (y 1010), and between the desk and captions (y 1556); avoids IG's right-hand buttons low down
X='if(lt(mod(t,12),3),44,if(lt(mod(t,12),6),W-w-44,if(lt(mod(t,12),9),(W-w)/2,44)))+14*sin(t*0.9)'
Y='if(lt(mod(t,12),6),1010,1556)+6*cos(t*0.7)'
ffmpeg -loglevel error -y -i "$IN_V" -i "$IN_A" -loop 1 -i "$WM/wm-tile.png" -loop 1 -i "$WM/wm-badge.png" \
  -filter_complex "[0:v][2:v]overlay=0:0:shortest=1[a];[a][3:v]overlay=x='$X':y='$Y':shortest=1,format=yuv420p[v]" \
  -map "[v]" -map 1:a -c:v libx264 -preset slow -crf 18 -r 24 -pix_fmt yuv420p \
  -c:a aac -b:a 192k -af "volume=8dB,acompressor=threshold=-16dB:ratio=3:attack=5:release=80:makeup=2.0,alimiter=limit=0.75:attack=1:release=50:level=false,aresample=192000,alimiter=limit=0.8:attack=0.5:release=30:level=false,aresample=48000" \
  -metadata title="Ryan Breaks Prod · ryansingh.co" -metadata artist="Ryan Singh" \
  -metadata copyright="© Ryan Singh · ryansingh.co" -metadata comment="ryansingh.co" \
  -shortest -movflags +faststart "$OUT"
rm -rf "$WM"
echo "finished: $OUT"
