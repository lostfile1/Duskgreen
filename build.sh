#!/bin/bash
# Builds the downloads for every system: ./build.sh 0.4.0 [folder]
# The client in web/dist has to be built already (it is kept in the repository).
set -euo pipefail
V=${1:?which version?}; V=${V#v}
OUT=$(mkdir -p "${2:-release}" && cd "${2:-release}" && pwd)
W=$(mktemp -d)
for t in linux/amd64 linux/arm64 windows/amd64 darwin/arm64 darwin/amd64; do
  o=${t%/*} a=${t#*/}
  n=duskgreen-$o-$a x=
  [ "$o" = windows ] && x=.exe
  mkdir "$W/$n"
  CGO_ENABLED=0 GOOS=$o GOARCH=$a go build -trimpath -ldflags "-s -w -X main.version=$V" -o "$W/$n/duskgreen$x" .
  cp -R README.md LICENSE docs "$W/$n"
  if [ "$o" = linux ]; then cp install.sh "$W/$n"; fi
  if [ "$o" = windows ]; then
    (cd "$W" && python3 -m zipfile -c "$OUT/$n.zip" "$n")
  else
    tar czf "$OUT/$n.tar.gz" -C "$W" "$n"
  fi
done
cd "$OUT" && sha256sum duskgreen-*.tar.gz duskgreen-*.zip > SHA256SUMS && cat SHA256SUMS
