---
title: "urllib"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`urllib` fetches URLs and takes them apart: `urllib.request`, `urllib.parse`, `urllib.error`.**

```python
from urllib.parse import urlparse, parse_qs, urlencode, quote, urljoin
u = urlparse("https://example.com:8080/a/b?x=1&y=2#top")
print(u.scheme, u.hostname, u.port, u.path, parse_qs(u.query))
print(urlencode({"q": "a b", "n": 1}), quote("a/b c"), urljoin("https://x.org/a/", "b"))
```

```text
https example.com 8080 /a/b {'x': ['1'], 'y': ['2']}
q=a+b&n=1 a/b%20c https://x.org/a/b
```

---

## 2. Why does it exist?
`urllib.parse` is perfect for building and splitting URLs safely. `urllib.request.urlopen(url)` downloads content (needs network).

---

## 4. How does it work?
Catch `urllib.error.HTTPError` and `URLError`. For anything beyond simple GETs, `requests` or `httpx` are friendlier.
```python
from urllib.request import urlopen
with urlopen("https://example.com", timeout=10) as r:
    print(r.status, r.read()[:50])
```
> 💡 **Tip:** always set a `timeout`.

---

## 8. Common mistakes
### Mistake 1: Building query strings by hand
Use `urlencode` so special characters are escaped.

---

## 10. Related concepts
- http
- socket
- json

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
