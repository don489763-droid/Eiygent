import os, re, json, time, urllib.request
from urllib.parse import urljoin, urlparse
from html.parser import HTMLParser

DATA_FILE = "data.py"
headers = {"User-Agent": "Mozilla/5.0"}

class Parser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.headings = []
        self.paragraphs = []
        self.links = []
        self._tag = None
        self._buf = ""
    def handle_starttag(self, tag, attrs):
        if tag in ("h1","h2","h3","h4","h5","h6"):
            self._tag = tag
            self._buf = ""
        if tag == "p":
            self._tag = "p"
            self._buf = ""
        if tag == "a":
            for k,v in attrs:
                if k == "href" and v:
                    self.links.append(v)
    def handle_data(self, data):
        if self._tag:
            self._buf += data
    def handle_endtag(self, tag):
        if tag == self._tag or (self._tag == "p" and tag == "p"):
            txt = re.sub(r"\s+", " ", self._buf).strip()
            if txt:
                if self._tag == "p":
                    self.paragraphs.append(txt)
                else:
                    self.headings.append({"tag": self._tag, "text": txt})
            self._tag = None
            self._buf = ""

def load():
    if os.path.exists(DATA_FILE):
        try:
            with open(DATA_FILE, encoding="utf-8") as f:
                d = json.loads(f.read().split("=",1)[1].strip())
                return d.get("visited", {}), d.get("queue", [])
        except:
            pass
    return {}, []

def save(visited, queue):
    with open(DATA_FILE, "w", encoding="utf-8") as f:
        f.write("DATA = " + json.dumps({"visited": visited, "queue": queue}, indent=2, ensure_ascii=False))

# 1. ASK FOR LINK
start = input("Enter website link to scrape: ").strip()
if not start.startswith("http"):
    start = "https://" + start
start = start.rstrip("/")
domain = urlparse(start).netloc
print(f"Domain: {domain}")

visited, queue = load()

# Add start link if new
if start not in visited and start not in queue:
    queue.append(start)
    save(visited, queue)

print(f"Starting - visited: {len(visited)} | queue: {len(queue)}")

# 2. LOOP UNTIL ALL LINKS DONE
while True:
    # Reread data.py every round
    visited, queue = load()
    if not queue:
        break

    url = queue.pop(0)
    if url in visited:
        save(visited, queue)
        continue

    print(f"\n[{len(visited)+1}] Scraping: {url} | left in queue: {len(queue)}")
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, timeout=20) as r:
            html = r.read().decode("utf-8", errors="ignore")

        p = Parser()
        p.feed(html)

        title = re.search(r"<title>(.*?)</title>", html, re.S|re.I)
        title = re.sub(r"\s+", " ", title.group(1)).strip() if title else url

        # ALL links in this page - same domain only
        new_links = []
        for href in p.links:
            if not href or href.startswith(("#","mailto:","tel:","javascript:")):
                continue
            full = urljoin(url, href).split("#")[0].rstrip("/")
            if urlparse(full).netloc == domain and full.startswith("http"):
                if full not in visited and full not in queue and full not in new_links:
                    new_links.append(full)

        visited[url] = {
            "title": title,
            "headings": p.headings,
            "paragraphs": p.paragraphs,
            "links": new_links,
        }
        print(f" -> OK: {title[:80]} | headings: {len(p.headings)} | paragraphs: {len(p.paragraphs)} | new links: {len(new_links)}")

        for l in new_links:
            if l not in queue:
                queue.append(l)

    except Exception as e:
        print(f" -> FAIL: {e}")
        visited[url] = {"title": url, "headings": [], "paragraphs": [], "links": [], "error": str(e)}

    save(visited, queue)
    print(f"Saved to data.py - visited: {len(visited)} | queue: {len(queue)}")
    time.sleep(0.5)

print(f"\nDONE ✅ Total pages scraped: {len(visited)}")
