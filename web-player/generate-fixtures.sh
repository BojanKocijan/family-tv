#!/bin/sh
set -eu
cd "$(dirname "$0")"
mkdir -p media/hls
ffmpeg -hide_banner -loglevel error -f lavfi -i 'testsrc2=size=320x180:rate=12:duration=8' -c:v libx264 -preset fast -crf 33 -pix_fmt yuv420p -movflags +faststart -an -y media/demo.mp4
ffmpeg -hide_banner -loglevel error -f lavfi -i 'testsrc2=size=320x180:rate=12:duration=8' -c:v libvpx-vp9 -b:v 0 -crf 38 -an -y media/demo.webm
ffmpeg -hide_banner -loglevel error -f lavfi -i 'testsrc2=size=320x180:rate=12:duration=8' -c:v libx264 -preset fast -crf 33 -g 24 -keyint_min 24 -sc_threshold 0 -pix_fmt yuv420p -an -hls_time 2 -hls_playlist_type vod -hls_segment_filename 'media/hls/part-%02d.ts' -y media/hls/index.m3u8
