---
title: "ssl"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`ssl` wraps sockets in TLS encryption and verifies server certificates.**

```python
import socket, ssl

ctx = ssl.create_default_context()      # verifies certificates by default
with socket.create_connection(("example.com", 443)) as raw:
    with ctx.wrap_socket(raw, server_hostname="example.com") as tls:
        print(tls.version())             # e.g. TLSv1.3
```

---

## 2. Why does it exist?
It provides the "S" in HTTPS. Always use `create_default_context()`, which turns on certificate and hostname checks.

---

## 4. How does it work?
Disabling verification (`CERT_NONE`) makes connections open to impersonation. Higher-level libraries (`urllib`, `http.client`, `requests`) handle TLS for you.
> ⚠️ **Watch out:** never set `verify_mode = ssl.CERT_NONE` in production.

---

## 8. Common mistakes
### Mistake 1: Disabling certificate checks to "fix" errors
Install the right CA certificates instead.


---

## 10. Related concepts
- socket
- http
- Security and Safe Python Programming

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
