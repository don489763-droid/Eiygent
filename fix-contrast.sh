#!/bin/bash
for f in *.html; do
  cp "$f" "$f.bak"
  python3 - "$f" << 'PY'
import sys, re
f = sys.argv[1]
html = open(f, encoding='utf-8', errors='ignore').read()
html = re.sub(r'<!-- CONTRAST-FIX -->.*?</style>\n?', '', html, flags=re.S)
fix = '''<!-- CONTRAST-FIX -->
<style>
/* Fix invisible white-on-light-grey text */
body, main, section, article, div, p, span, li, td, small {
  color: #111111 !important;
}
/* Cards / search results that were light grey with white text */
.card, .result, .search-result, article, .post, .item {
  background-color: #ffffff !important;
  color: #111111 !important;
}
.card p, .card span, .card li, .card div,
.result p, .result span, .result div,
article p, article span, article li, article div {
  color: #222222 !important;
  text-shadow: none !important;
  opacity: 1 !important;
}
/* Keep links visible */
a { color: #6a1b9a !important; }
a p, a span, a div { color: #222222 !important; }
</style>
'''
html = html.replace('<head>', '<head>\n' + fix, 1) if '<head>' in html else fix + html
open(f, 'w', encoding='utf-8').write(html)
print(f"Fixed: {f}")
PY
done
echo "DONE"
