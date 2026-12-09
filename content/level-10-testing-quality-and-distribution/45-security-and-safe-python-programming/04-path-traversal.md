---
title: "Path Traversal"
type: python-concept
level: 10
topic: 45
tags: []
---

## 1. What is it?
**Path traversal is when user input like `../../secret` escapes the folder you meant to restrict access to.**

```python
from pathlib import Path
BASE = Path("/srv/uploads").resolve()

def safe_path(user_name):
    p = (BASE / user_name).resolve()
    if not p.is_relative_to(BASE):
        raise PermissionError("outside the upload folder")
    return p

print(safe_path("report.pdf"))
try:
    safe_path("../../etc/passwd")
except PermissionError as e:
    print("blocked:", e)
```

```text
/srv/uploads/report.pdf
blocked: outside the upload folder
```

---

## 2. Why does it exist?
Always resolve the final path and confirm it's still inside the allowed base folder. Don't just search for `..` in the text.

---

## 4. How does it work?
Beware symlinks, absolute paths (`/etc/passwd` overrides the base in `Path("/base") / "/etc/passwd"`), and encodings. Serve user files from a dedicated folder with minimal rights.
> 💡 **Tip:** `Path.is_relative_to` (3.9+) is the clean check.

---

## 8. Common mistakes
### Mistake 1: Filtering `..` with `replace`
`....//` tricks defeat simple filters.

---

## 10. Related concepts
- Safe File Handling
- File Permissions
- Input Sanitization

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
