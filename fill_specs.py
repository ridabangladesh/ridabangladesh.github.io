"""Fill product descriptions in products.json with specs from techlandbd.com.
Put this file next to products.json, then run:  python fill_specs.py
Test on 20 products first:                      python fill_specs.py 20
Writes products_updated.json and report.csv (products.json is not changed)."""
import csv, gzip, json, re, sys, time, urllib.request
from html.parser import HTMLParser

SITE = "https://www.techlandbd.com"
GENERIC = set("computer case laptop monitor keyboard mouse headphone headsets cable charger product cpu cooler casing fan ssd hard disk printers webcam camera smart watch mobile phone speakers bluetooth router network switch ram battery adapter power supply graphics card motherboard television".split())
VARIANT = set("pro max plus lite mini ultra se ti digital argb v2 v3 ii iii super wifi d4 d5 wireless bt anc".split())

def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    data = urllib.request.urlopen(req, timeout=30).read()
    if data[:2] == b"\x1f\x8b":
        data = gzip.decompress(data)
    return data.decode("utf-8", "ignore")

def sitemap_urls():
    try:
        todo = re.findall(r"(?im)^sitemap:\s*(\S+)", get(SITE + "/robots.txt"))
    except Exception:
        todo = []
    todo, seen, pages = todo or [SITE + "/sitemap.xml"], set(), set()
    while todo:
        url = todo.pop()
        if url in seen:
            continue
        seen.add(url)
        try:
            xml = get(url)
        except Exception as e:
            print("Sitemap failed:", url, e)
            continue
        for loc in re.findall(r"<loc>\s*(?:<!\[CDATA\[)?(.*?)(?:\]\]>)?\s*</loc>", xml):
            loc = loc.replace("&amp;", "&")
            todo.append(loc) if ".xml" in loc else pages.add(loc)
    return pages

def words(text):
    return re.findall(r"[a-z0-9]+", text.lower())

def match(product, index):
    m = re.search(r"Model:\s*([^;]+)", product.get("specs", ""))
    model = [w for w in words(m.group(1) if m else product["name"]) if w not in GENERIC]
    brand = words(product.get("brand", ""))
    if not model:
        return None, "no model name"
    found = []
    for url, slug in index:
        joined = "".join(slug)
        if not all(w in slug or (len(w) > 3 and w in joined) for w in model):
            continue
        if brand and "".join(brand) not in joined:
            continue
        extra = set(slug) - set(model) - set(brand) - GENERIC
        if extra & VARIANT:
            continue
        found.append((len(extra), url))
    found.sort()
    if not found:
        return None, "not found"
    if len(found) > 1 and found[0][0] == found[1][0]:
        return None, "several matches: " + " ".join(u for _, u in found[:3])
    return found[0][1], "ok"

class Tables(HTMLParser):
    def __init__(self):
        super().__init__()
        self.rows, self.row, self.cell = [], None, None
    def handle_starttag(self, tag, attrs):
        if tag == "tr": self.row = []
        elif tag in ("td", "th") and self.row is not None: self.cell = []
        elif tag == "br" and self.cell is not None: self.cell.append(", ")
    def handle_data(self, data):
        if self.cell is not None: self.cell.append(data)
    def handle_endtag(self, tag):
        if tag in ("td", "th") and self.cell is not None:
            self.row.append(" ".join("".join(self.cell).split()).strip(" ,"))
            self.cell = None
        elif tag == "tr" and self.row is not None:
            self.rows.append(self.row)
            self.row = None

def specs_from(html):
    p = Tables(); p.feed(html)
    out = {}
    for r in p.rows:
        if len(r) == 2 and all(r) and len(r[0]) < 60 and len(r[1]) < 300 and "price" not in r[0].lower():
            out.setdefault(r[0].rstrip(":"), r[1])
    return out

def main():
    items = json.load(open("products.json", encoding="utf-8-sig"))
    limit = int(sys.argv[1]) if len(sys.argv) > 1 else len(items)
    print("Reading TechLand product list...")
    index = [(u, words(u.rstrip("/").split("/")[-1])) for u in sitemap_urls()]
    print(len(index), "pages found")
    if not index:
        sys.exit("No pages found. The site may be blocking the script.")
    report = []
    for n, item in enumerate(items[:limit], 1):
        url, status = match(item, index)
        if url:
            try:
                specs = specs_from(get(url))
                if specs:
                    item["description"] = "\n".join(f"{k}: {v}" for k, v in specs.items())
                else:
                    status = "no spec table"
            except Exception as e:
                status = f"error: {e}"
            time.sleep(1)  # be gentle with the site
        report.append([item["name"], status, url or ""])
        print(n, status[:20], item["name"])
        if n % 25 == 0 or n == limit:
            json.dump(items, open("products_updated.json", "w", encoding="utf-8"), ensure_ascii=False, indent=2)
            with open("report.csv", "w", newline="", encoding="utf-8-sig") as f:
                csv.writer(f).writerows([["name", "status", "source (check)"]] + report)
    print("Done:", sum(r[1] == "ok" for r in report), "of", len(report), "filled")

if __name__ == "__main__":
    main()
