"""Check the commercial SEO contract over HTTP using GET requests only."""

import argparse
import json
import re
from datetime import datetime
from html.parser import HTMLParser
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urlsplit
from urllib.request import HTTPRedirectHandler, build_opener
from xml.etree import ElementTree

SITE = "https://www.integritysolutions.ec"
GOOGLE_FILE = "google5e128371297fad39.html"
REDIRECTS = {
    "/index.html": "/",
    "/contact.html": "/contacto",
    "/integrityreport.html": "/servicios/integrity-report",
    "/poligrafo.html": "/servicios/poligrafo",
    "/integritest.html": "/servicios/amitai-honestidad",
}


class StopRedirects(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def get(origin, path):
    try:
        response = build_opener(StopRedirects()).open(origin + path, timeout=20)
    except HTTPError as error:
        response = error
    with response:
        return response.code, response.headers, response.read()


class Page(HTMLParser):
    def __init__(self, body):
        super().__init__()
        self.tags = {}
        self.data = {}
        self.heading_count = 0
        self.structured_data = []
        self.active = None
        self.feed(body.decode())

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "meta":
            key = attrs.get("name") or attrs.get("property")
            self.tags.setdefault(key, []).append(attrs.get("content"))
        elif tag == "link" and attrs.get("rel") == "canonical":
            self.tags.setdefault("canonical", []).append(attrs.get("href"))
        elif tag == "h1":
            self.heading_count += 1
        elif tag == "title" or (tag == "script" and attrs.get("type") == "application/ld+json"):
            self.active = tag
            self.data[tag] = ""

    def handle_data(self, data):
        if self.active:
            self.data[self.active] += data

    def handle_endtag(self, tag):
        if tag == self.active:
            if tag == "script":
                self.structured_data.append(json.loads(self.data[tag]))
            self.active = None


def normalize_home_url(url):
    return SITE + "/" if url == SITE else url


def run_checks(origin, preview):
    request_origin = urlsplit(origin)
    for old, current in REDIRECTS.items():
        status, headers, _ = get(origin, old)
        location = urlsplit(headers.get("Location", ""))
        assert status in (301, 308) and location.path == current, (old, status, location)
        assert not location.scheme or location.scheme == request_origin.scheme, old
        assert not location.netloc or location.netloc == request_origin.netloc, old
        assert not location.query and not location.fragment, old
    print("Five permanent redirects with direct targets")

    titles = set()
    for path in REDIRECTS.values():
        status, headers, body = get(origin, path)
        assert status == 200, (path, status)
        has_noindex = "noindex" in ", ".join(headers.get_all("X-Robots-Tag", [])).lower()
        assert has_noindex == preview, (path, headers.get_all("X-Robots-Tag"))
        page = Page(body)
        assert page.heading_count == 1, path
        title = page.data["title"].strip()
        assert title and title not in titles, (path, title)
        if path == "/":
            assert not re.search(r"\bTalento H\b", title), title
        titles.add(title)
        canonical = SITE + path
        assert page.tags["canonical"] == page.tags["og:url"], path
        declared_canonical, = page.tags["canonical"]
        assert normalize_home_url(declared_canonical) == canonical, path
        assert page.tags["og:title"] == page.tags["twitter:title"] == [title], path
        description, = page.tags["description"]
        assert description.strip() and page.tags["og:description"] == [description], path
        assert page.tags["twitter:description"] == [description], path
        assert page.tags["og:image"] == page.tags["twitter:image"], path
        assert page.tags["google-site-verification"] == [GOOGLE_FILE.removeprefix("google").removesuffix(".html")], path
        assert "noindex" not in ",".join(page.tags.get("robots", [])).lower(), path

        graph = next(item["@graph"] for item in page.structured_data if "@graph" in item)
        organization = next(item for item in graph if item["@type"] == "Organization")
        for profile in organization.get("sameAs", []):
            domain = urlsplit(profile).hostname
            assert domain and domain != "wa.me" and not domain.endswith("whatsapp.com"), profile
            assert profile != "https://www.linkedin.com/company/integrity-solutions-ec/", profile
        offices = [item for item in graph if item["@type"] == "LocalBusiness"]
        assert len(offices) >= 2 and all(office["parentOrganization"]["@id"] == organization["@id"] for office in offices), path
        if path.startswith("/servicios/"):
            service = next(item for item in page.structured_data if item.get("@type") == "Service")
            breadcrumbs = next(item for item in page.structured_data if item.get("@type") == "BreadcrumbList")
            assert service["url"] == canonical and service["provider"]["@id"] == organization["@id"], path
            assert [item["position"] for item in breadcrumbs["itemListElement"]] == [1, 2, 3], path
            assert breadcrumbs["itemListElement"][-1]["item"] == canonical, path
        print(f"Commercial HTML, metadata, JSON-LD and indexing policy verified: {path}")

    status, _, body = get(origin, "/sitemap.xml")
    assert status == 200
    entries = ElementTree.fromstring(body).findall("{*}url")
    urls = [normalize_home_url(entry.findtext("{*}loc")) for entry in entries]
    assert len(urls) == len(set(urls)) and all(url and url.startswith(SITE + "/") for url in urls), urls
    commercial_urls = {SITE + path for path in REDIRECTS.values()}
    assert commercial_urls.issubset(urls), urls
    for url, entry in zip(urls, entries, strict=True):
        assert url in commercial_urls or urlsplit(url).path.startswith("/servicios/"), url
        last_modified = entry.findtext("{*}lastmod")
        assert not urlsplit(url).query and not urlsplit(url).fragment, url
        assert last_modified != "", url
        if last_modified:
            datetime.fromisoformat(last_modified.replace("Z", "+00:00"))

    status, _, body = get(origin, "/robots.txt")
    assert status == 200 and f"Sitemap: {SITE}/sitemap.xml" in body.decode()
    assert not re.search(rb"(?im)^disallow:\s*/\s*$", body)
    assert b"Disallow: /api/" in body and not re.search(rb"(?im)^disallow:\s*/studio", body)

    status, _, verification = get(origin, "/" + GOOGLE_FILE)
    original = Path(__file__).resolve().parents[1] / "public" / GOOGLE_FILE
    assert status == 200 and verification == original.read_bytes()

    for path in ("/studio", "/studio/structure"):
        status, headers, _ = get(origin, path)
        assert status == 200 and "noindex" in ", ".join(headers.get_all("X-Robots-Tag", [])).lower(), path
    status, _, body = get(origin, "/servicios/no-existe-seo")
    assert status == 404 and "canonical" not in Page(body).tags
    print("Sitemap, robots.txt, Google file, Studio and missing service verified")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("origin")
    parser.add_argument("--preview", action="store_true")
    args = parser.parse_args()
    run_checks(args.origin.rstrip("/"), args.preview)
