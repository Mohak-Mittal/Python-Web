---
title: "Input Sanitization"
type: python-concept
level: 10
topic: 45
tags: []
---

## 1. What is it?
**Sanitization cleans or escapes data so it's safe in a particular place, such as HTML, SQL or a file name.**

```python
import html, os, re
user = "<script>alert(1)</script> & co"
print(html.escape(user))

def safe_filename(name):
    name = os.path.basename(name)
    return re.sub(r"[^A-Za-z0-9._-]", "_", name)[:100] or "file"
print(safe_filename("../../etc/passwd"), safe_filename("my report (final).pdf"))
```

```text
&lt;script&gt;alert(1)&lt;/script&gt; &amp; co
passwd my_report__final_.pdf
```

---

## 2. Why does it exist?
The right method depends on where the data goes: escape for HTML, use parameters for SQL, a list for shell commands, `basename` for file names. One universal "clean" function doesn't exist.

---

## 4. How does it work?
Prefer rejecting bad input to "fixing" it, and escape at the moment of output (context-aware).
> ⚠️ **Watch out:** escaping for HTML doesn't protect SQL, and vice versa.

---

## 8. Common mistakes
### Mistake 1: A global "sanitize everything" step
Context-specific handling is what works.

---

## 10. Related concepts
- Input Validation
- Path Traversal
- SQL Injection

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
