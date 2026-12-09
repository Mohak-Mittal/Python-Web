---
title: "http"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**The `http` package has HTTP status codes plus a basic client (`http.client`) and a simple server (`http.server`).**

```python
from http import HTTPStatus
print(HTTPStatus.OK.value, HTTPStatus.NOT_FOUND.phrase, HTTPStatus(500).name)
print(HTTPStatus.CREATED.description)
```

```text
200 Not Found INTERNAL_SERVER_ERROR
Document created, URL follows
```

---

## 2. Why does it exist?
`HTTPStatus` replaces magic numbers. `python -m http.server 8000` serves the current folder, handy for the web demos in this very course.

---

## 4. How does it work?
```python
from http.server import HTTPServer, SimpleHTTPRequestHandler
HTTPServer(("", 8000), SimpleHTTPRequestHandler).serve_forever()
```
`http.server` is for development, not production.
> ⚠️ **Watch out:** it has no security hardening; don't expose it to the internet.

---

## 8. Common mistakes
### Mistake 1: Using `http.server` in production
Use a real web server or framework.

---

## 10. Related concepts
- urllib
- socket
- Networking and Communication

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
