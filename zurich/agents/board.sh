#!/bin/sh
# lists agents' pictures not yet sent to the board
cd "$(dirname "$0")/shots"; touch ../.sent; for f in *.jpg; do s=$(sha1sum $f); grep -q "$s" ../.sent || { echo $f; echo "$s">>../.sent; }; done
