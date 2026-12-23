#!/bin/sh
# يبني برنامج ويندوز: sh desktop/build.sh
cd "$(dirname "$0")" && rm -rf ui && mkdir ui && cp -r ../docs/pos ../docs/base.css ../docs/demo.js ../docs/print.js ../docs/fonts ../docs/icons ../docs/core.js ../docs/config.js ui/ && npm i && npx electron-builder --win dir --x64 -p never && M=$(find ~/.cache/electron-builder -path "*linux/makensis" | head -1) && NSISDIR="$(dirname "$(dirname "$M")")" "$M" -INPUTCHARSET UTF8 setup.nsi
