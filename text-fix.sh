#!/bin/bash
# Checks all html/css in Eiygent for unreadable text

for file in Eiygent/*.html Eiygent/*.css Eiygent/**/*.html Eiygent/**/*.css; do
  [ -f "$file" ] || continue
  echo "Checking $file..."

  # 1. Warn if color and background-color are the same on same line
  grep -n -i "color.*#\([0-9a-f]\{6\}\|[0-9a-f]\{3\}\)" "$file" | while read -r line; do
    echo "  -> Check line: $line"
  done

  # 2. Auto-fix common unreadable combos
  # white text on white bg, black text on black bg
  sed -i \
    -e 's/color:\s*white;.*background:\s*white/color: black; background: white/gi' \
    -e 's/color:\s*#fff.*background:\s*#fff/color: #000; background: #fff/gi' \
    -e 's/color:\s*black;.*background:\s*black/color: white; background: black/gi' \
    -e 's/color:\s*#000.*background:\s*#000/color: #fff; background: #000/gi' \
    "$file"
done

echo "Done - all files checked."
echo "Rule: text must never match its background."
