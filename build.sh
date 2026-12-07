#!/bin/sh
# Rebuild the TV/old-browser friendly bundle after editing anything in js/. Needs Node.js.
npx --yes esbuild@0.25.0 js/main.js --bundle --format=iife --target=chrome53 --minify --outfile=game.bundle.js
