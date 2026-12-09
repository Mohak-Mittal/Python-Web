---
title: "codecs"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`codecs` converts between text and bytes using named encodings and offers incremental and file-based codecs.**

```python
import codecs
print(codecs.encode("héllo", "utf-8"), codecs.decode(b"h\xc3\xa9", "utf-8"))
print(codecs.encode("hello", "rot13"), codecs.lookup("utf-8").name)
print(b"\xff".decode("utf-8", errors="replace"), "é".encode("ascii", errors="ignore"))
```

```text
b'h\xc3\xa9llo' hé
uryyb utf-8
� b''
```

---

## 2. Why does it exist?
Most of the time `str.encode()` and `bytes.decode()` are enough. `codecs.open` reads and writes encoded text; `errors=` decides what to do with bad bytes.

---

## 4. How does it work?
Error handlers: `strict` (default, raises), `ignore`, `replace`, `backslashreplace`, `xmlcharrefreplace`. Always specify `encoding="utf-8"` for files.
> 💡 **Tip:** `open(path, encoding="utf-8")` replaces `codecs.open` in modern code.

---

## 8. Common mistakes
### Mistake 1: Relying on the platform default encoding
Always give an explicit encoding.

---

## 10. Related concepts
- bytes()
- unicodedata
- open()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
