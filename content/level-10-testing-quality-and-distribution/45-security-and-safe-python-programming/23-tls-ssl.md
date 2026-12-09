---
title: "TLS/SSL"
type: python-concept
level: 10
topic: 45
tags: []
---

## 1. What is it?
**TLS encrypts network traffic and proves the server's identity with certificates; always keep verification on.**

```python
import ssl
ctx = ssl.create_default_context()
print(ctx.verify_mode == ssl.CERT_REQUIRED, ctx.check_hostname)
print(ctx.minimum_version >= ssl.TLSVersion.TLSv1_2)
```

```text
True True
True
```
```python
import urllib.request
urllib.request.urlopen("https://example.com", timeout=10)   # verifies by default
```

---

## 2. Why does it exist?
`create_default_context()` enables certificate and hostname checks, and sane protocol versions. High-level libraries (`requests`, `httpx`, `urllib`) use it automatically.

---

## 4. How does it work?
Never set `verify=False` or `CERT_NONE` in production: it lets anyone impersonate the server. If a private certificate authority is used, point to its certificate file with `cafile=` instead.
> ⚠️ **Watch out:** `verify=False` removes the protection and prints a warning for a reason.

---

## 8. Common mistakes
### Mistake 1: `verify=False` to silence errors
Fix the certificate chain instead.

---

## 10. Related concepts
- ssl
- Cryptographic Concepts
- Secure Configuration

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
