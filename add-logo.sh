#!/bin/bash
DOMAIN="https://don489763-droid.github.io/Eiygent"
LOGO="$DOMAIN/logo.jpg"
for f in *.html; do
  cp "$f" "$f.bak"
  python3 - "$f" "$LOGO" "$DOMAIN" << 'PY'
import sys, re
f, LOGO, DOMAIN = sys.argv[1], sys.argv[2], sys.argv[3]
html = open(f, encoding='utf-8', errors='ignore').read()
tags = f'''<!-- Open Graph / Social Preview -->
<meta property="og:type" content="website" />
<meta property="og:title" content="Eiygent" />
<meta property="og:description" content="Balance. Light. Eiygent." />
<meta property="og:url" content="{DOMAIN}/" />
<meta property="og:image" content="{LOGO}" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Eiygent" />
<meta name="twitter:description" content="Balance. Light. Eiygent." />
<meta name="twitter:image" content="{LOGO}" />
<link rel="icon" type="image/jpeg" href="/Eiygent/logo.jpg" />
'''
html = re.sub(r'<!-- Open Graph.*?-->\n?', '', html, flags=re.S)
html = re.sub(r'<meta property="og:[^>]+>\n?', '', html)
html = re.sub(r'<meta name="twitter:[^>]+>\n?', '', html)
html = html.replace('<head>', '<head>\n' + tags, 1) if '<head>' in html else tags + html
open(f, 'w', encoding='utf-8').write(html)
print(f"Updated: {f}")
PY
done
echo "--- CHECK ---"
grep "og:image" index.html
