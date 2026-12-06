"""Recover publicly served static assets; never execute the remote code."""
import hashlib, json, re, urllib.request, urllib.parse
from html.parser import HTMLParser
from pathlib import Path, PurePosixPath
from collections import deque
from datetime import datetime, timezone

ORIGIN="https://nazar-urdu-picture-studio.mshathvri.chatgpt.site"
ROOT=Path("recovery/urdu-picture-matching")
ROOT.mkdir(parents=True,exist_ok=True)
class SafeRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,req,fp,code,msg,headers,newurl):
        if urllib.parse.urlsplit(newurl).netloc!=urllib.parse.urlsplit(ORIGIN).netloc or not newurl.startswith("https://"):
            raise ValueError("Cross-origin redirect refused")
        return super().redirect_request(req,fp,code,msg,headers,newurl)
opener=urllib.request.build_opener(SafeRedirect())
class Links(HTMLParser):
    def __init__(self):
        super().__init__(); self.links=[]; self.title=""; self.in_title=False
    def handle_starttag(self, tag, attrs):
        a=dict(attrs)
        if tag=="title": self.in_title=True
        if tag in ("script","img","source","audio","video","track","embed"):
            self.links.extend(a[k] for k in ("src","poster") if a.get(k))
        if tag=="link" and set(a.get("rel","").split()) & {"stylesheet","icon","modulepreload","preload","manifest"} and a.get("href"):
            self.links.append(a["href"])
        if tag in ("img","source") and a.get("srcset") and not a["srcset"].startswith("data:"):
            self.links.extend(s.strip().split()[0] for s in a["srcset"].split(",") if s.strip())
    def handle_endtag(self,tag):
        if tag=="title": self.in_title=False
    def handle_data(self,data):
        if self.in_title:self.title+=data

queue=deque([ORIGIN+"/"]); visited=set(); paths=set(); records=[]; failures=[]; total=0
while queue and len(visited)<200:
    url=queue.popleft()
    if url in visited:continue
    visited.add(url)
    u=urllib.parse.urlsplit(url)
    if u.scheme!="https" or u.netloc!=urllib.parse.urlsplit(ORIGIN).netloc:continue
    decoded=urllib.parse.unquote(u.path)
    if "\\" in decoded or any(p in ("..",".git") for p in decoded.split("/")):continue
    if any(x in decoded.lower() for x in ("/api/","/auth/","/admin/")):continue
    rel=decoded.lstrip("/") or "index.html"
    if rel.endswith("/"):rel+="index.html"
    if u.query:rel+=".query-"+hashlib.sha256(u.query.encode()).hexdigest()[:12]
    if rel in paths:continue
    try:
        request=urllib.request.Request(url,headers={"User-Agent":"StudioSnugSourceRecovery/1.0"})
        with opener.open(request,timeout=15) as r:
            body=r.read(15*1024*1024+1); mime=r.headers.get_content_type()
        if len(body)>15*1024*1024 or total+len(body)>80*1024*1024:raise ValueError("Size limit")
        destination=ROOT/"public"/rel
        destination.parent.mkdir(parents=True,exist_ok=True); destination.write_bytes(body)
        paths.add(rel);total+=len(body)
        records.append({"url":url,"path":rel,"bytes":len(body),"mime":mime,"sha256":hashlib.sha256(body).hexdigest()})
        print(f"Captured {rel}: {len(body)} bytes ({mime})",flush=True)
        links=[]
        if mime=="text/html":
            p=Links();p.feed(body.decode("utf-8",errors="replace"));links+=p.links
            print("Document title:",p.title.strip(),flush=True)
        if mime in ("text/html","text/css","text/javascript","application/javascript","application/x-javascript") or rel.endswith((".js",".mjs",".css")):
            source=body.decode("utf-8",errors="replace")
            links+=re.findall(r"""url\(\s*['"]?([^'")\s]+)""",source)
            links+=re.findall(r"""(?:\bfrom\s*|\bimport\s*\(\s*|\bimport\s+|@import\s*)['"]([^'"]+)['"]""",source)
            links+=re.findall(r"""['"]((?:/|\./|\.\./)[^'"\s<>]+?\.(?:js|mjs|css|json|png|jpg|jpeg|webp|svg|woff2?|mp3|ogg|wav|wasm))(?:['"])""",source,re.I)
        for link in links:
            if link.startswith(("data:","blob:","#")):continue
            target=urllib.parse.urljoin(url,link)
            target=urllib.parse.urldefrag(target)[0]
            if urllib.parse.urlsplit(target).netloc==u.netloc and target not in visited:queue.append(target)
    except Exception as e:
        failures.append({"url":url,"error":str(e)});print(f"Capture failed: {url}: {e}",flush=True)
manifest={"source":ORIGIN,"capture_time":datetime.now(timezone.utc).isoformat(),"records":records,"failures":failures,"unprocessed":len(queue),"note":"Public frontend snapshot only. No authentication, browser storage, private data or server code collected. Assets with queries require review before self-hosting."}
(ROOT/"manifest.json").write_text(json.dumps(manifest,indent=2)+"\n")
if not (ROOT/"public/index.html").is_file():raise SystemExit("No public entry point recovered")
print(f"Snapshot: {len(records)} files; {total} bytes; {len(failures)} failures; {len(queue)} remaining")
