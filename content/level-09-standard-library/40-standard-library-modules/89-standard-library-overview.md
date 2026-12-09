---
title: "Standard Library Overview"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**The standard library is the large set of modules that ships with Python, so you can do many jobs without installing anything.**

```python
import sys
print(len(sys.stdlib_module_names) > 100)
print(sorted(n for n in ("json", "math", "pathlib", "re", "csv") if n in sys.stdlib_module_names))
```

```text
True
['csv', 'json', 'math', 'pathlib', 're']
```

---

## 2. Why does it exist?
People call it "batteries included". Files, dates, JSON, networking, testing, compression and much more are one `import` away, and they're tested, documented and portable.

---

## 4. How does it work?
Groups: numbers and math, text, data formats, files and OS, dates, networking, concurrency, debugging and testing. `sys.stdlib_module_names` (3.10+) lists them all.
> 💡 **Tip:** check the standard library before reaching for a third-party package.

---

## 8. Common mistakes
### Mistake 1: Naming your file like a stdlib module
A file called `random.py` or `json.py` shadows the real one.

---

## 10. Related concepts
- Standard Library Discovery
- Python Official Library Documentation
- sys

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
