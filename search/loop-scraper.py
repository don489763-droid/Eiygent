import os, re, json, time, urllib.request
from urllib.parse import urljoin, urlparse

DATA_FILE = "super-data.py"
headers = {"User-Agent": "Mozilla/5.0"}

def get_all_urls_from_file():
    # Pull ANY url found in super-data.py - no start url
    if not os.path.exists(DATA_FILE):
        return []
    with open(DATA_FILE, errors="ignore") as f:
        txt = f.read()
    urls = re.findall(r'https?://[^\s"\'},]+', txt)
    # clean trailing junk
    clean = []
    for u in urls:
        u = u.rstrip("/").split("#")[0]
        if u not in clean:
            clean.append(u)
    return clean

def load():
    visited = {}
    queue = []
    if os.path.exists(DATA_FILE):
        try:
            with open(DATA_FILE) as f:
                txt = f.read()
                data = json.loads(txt.split("=", 1)[1].strip())
                visited = data.get("visited", {})
                queue = data.get("queue", [])
        except:
            pass
    # If queue is empty, use ANY url from super-data.py as seed
    if not queue:
        all_urls = get_all_urls_from_file()
        for u in all_urls:
            if u not in visited and u not in queue:
                queue.append(u)
    # If still empty, use visited keys to find new links
    if not queue and visited:
        queue = list(visited.keys())[:5]
    return visited, queue

def save(visited, queue):
    data = {"visited": visited, "queue": queue}
    with open(DATA_FILE, "w") as f:
        f.write("DATA = " + json.dumps(data, indent=2))

def get_links(html, base):
    links = []
    domain = urlparse(base).netloc
    for href in re.findall(r'href=[\"\']([^\"\']+)[\"\']', html):
        full = urljoin(base, href)
        if urlparse(full).netloc == domain:
            full = full.split("#")[0].rstrip("/")
            if full not in links:
                links.append(full)
    return links

visited, queue = load()
print(f"Starting - visited: {len(visited)} | queue: {len(queue)}")
if queue:
    print(f"First URL from super-data.py: {queue[0]}")
else:
    print("No URLs found in super-data.py - add some to super-data.py first")
    exit()

while queue:
    url = queue.pop(0)
    if url in visited:
        continue
    print(f"Scraping: {url}")
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req, timeout=15) as r:
            html = r.read().decode("utf-8", errors="ignore")
        title = re.search(r"<title>(.*?)</title>", html, re.S | re.I)
        title = title.group(1).strip() if title else url
        text = re.sub(r"<[^>]+>", " ", html)
        text = re.sub(r"\s+", " ", text)[:2000]
        visited[url] = {"title": title, "text": text}
        print(f" -> OK: {title[:80]}")
        for link in get_links(html, url):
            if link not in visited and link not in queue:
                queue.append(link)
    except Exception as e:
        print(f" -> FAIL: {e}")
        visited[url] = {"error": str(e)}
    save(visited, queue)
    print(f"Saved - visited: {len(visited)} | queue: {len(queue)}")
    time.sleep(1)

print("DONE - No unscraped links left.")
