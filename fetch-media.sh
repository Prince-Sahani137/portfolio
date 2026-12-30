#!/usr/bin/env bash
# Run once, while the old site is still online.
cd "$(dirname "$0")" && mkdir -p assets/site/friends assets/site/gallery
for f in friends/lazy.jpg friends/rizz.jpg friends/dakar.jpeg friends/tsunfy.png friends/larry.jpeg gallery/1.jpg gallery/2.jpg gallery/3.jpg gallery/4.jpg gallery/5.jpg gallery/6.jpg gallery/7.jpg gallery/8.jpg gallery/9.jpg gallery/10.jpg gallery/11.jpg gallery/12.jpg gallery/13.jpg gallery/14.jpg gallery/15.jpg gallery/16.jpg gallery/17.jpg gallery/18.jpg gallery/19.jpg gallery/20.jpg gallery/21.jpg gallery/22.jpg; do
  curl -fsSL "https://princesahani.site/$f" -o "assets/site/$f" || echo "failed: $f"
done
