---
title: "html"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**The `html` module escapes and unescapes HTML text; `html.parser` reads HTML.**

```python
import html
from html.parser import HTMLParser
print(html.escape("<a href='x'>Tom & Jerry</a>"))
print(html.unescape("&lt;b&gt; &amp; &copy;"))
class Links(HTMLParser):
    def __init__(self): super().__init__(); self.urls = []
    def handle_starttag(self, tag, attrs):
        if tag == "a": self.urls += [v for k, v in attrs if k == "href"]
p = Links(); p.feed('<a href="/x">X</a><a href="/y">Y</a>')
print(p.urls)
```

```text
&lt;a href=&#x27;x&#x27;&gt;Tom &amp; Jerry&lt;/a&gt;
<b> & ©
['/x', '/y']
```

---

## 2. Why does it exist?
Always `html.escape` user text before putting it in a page; that prevents cross-site scripting (XSS).

---

## 4. How does it work?
`HTMLParser` is event-driven and tolerant of messy HTML. For complex scraping, `BeautifulSoup` is friendlier.
> ⚠️ **Watch out:** escape output, not input.

---

## 8. Common mistakes
### Mistake 1: Putting raw user text in HTML
Use `html.escape`.

---

## 10. Related concepts
- xml
- urllib
- Security and Safe Python Programming

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
