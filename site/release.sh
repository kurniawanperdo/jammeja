#!/bin/bash
# release.sh <apk>: put an APK in place and rebuild the site and latest.json from it.
set -euo pipefail
root=$(cd "$(dirname "$0")/.." && pwd); apk=$1
bt=$(ls -d ~/Android/Sdk/build-tools/* | sort -V | tail -1)
info=$("$bt/aapt2" dump badging "$apk" | sed -n 1p)
id=$(sed -E "s/^package: name='([^']+)'.*/\1/;q" <<<"$info"); vc=$(sed -E "s/.*versionCode='([^']+)'.*/\1/" <<<"$info"); vn=$(sed -E "s/.*versionName='([^']+)'.*/\1/" <<<"$info")
cert=$("$bt/apksigner" verify --print-certs "$apk" | sed -nE 's/.*certificate SHA-256 digest: //p' | sed -n 1p)
[ "$id" = id.jammeja.app ] || { echo "wrong package $id"; exit 1; }
[ "$cert" = 296c6c71b9ccc02220eb76507acda22a8cd61450f482b37a2422001a41847bc8 ] || { echo "wrong signing key"; exit 1; }
# Counted, not "grep -q" or "head": those close the pipe early, which pipefail turns into a wrong answer.
clear=$("$bt/aapt2" dump xmltree --file AndroidManifest.xml "$apk" | grep -ci 'usesCleartextTraffic.*true' || true)
local=$(unzip -p "$apk" 'classes*.dex' | strings -a | grep -c '127\.0\.0\.1' || true)
[ "$clear" = 0 ] && [ "$local" = 0 ] || { echo "test build, not for release"; exit 1; }
mkdir -p "$root/release"; cp "$apk" "$root/release/JamMeja.apk"
CFG=$root/site/config.json VC=$vc VN=$vn SIZE=$(stat -c %s "$apk") SHA=$(sha256sum "$apk" | cut -d' ' -f1) node -e '
const fs=require("fs"),e=process.env,c=JSON.parse(fs.readFileSync(e.CFG));Object.assign(c,{version:e.VN,versionCode:+e.VC,size:+e.SIZE,mb:(e.SIZE/1e6).toFixed(1),sha256:e.SHA});fs.writeFileSync(e.CFG,JSON.stringify(c,null,2)+"\n")'
node "$root/site/build.mjs"; echo "ready: $vn ($vc)"
