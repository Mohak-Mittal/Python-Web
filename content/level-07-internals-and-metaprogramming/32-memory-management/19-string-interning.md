---
title: "String Interning"
type: python-concept
level: 7
topic: 32
tags: []
---

## 1. What is it?
**String interning makes equal strings share one object, usually for short identifier-like strings.**

```python
import sys
x = "".join(["py", "thon"])
y = "python"
print(x == y)
print(sys.intern(x) is sys.intern(y))
```

```text
True
True
```

---

## 2. Why does it exist?
Dictionary keys and attribute names are interned, so lookups are quick pointer comparisons.

---

## 4. How does it work?
Compile-time constants that look like identifiers are interned; strings built at runtime usually are not. Use `sys.intern` when you have millions of repeated strings (for example tags in parsed data).
> 💡 **Tip:** intern only after measuring a memory problem.

---

## 8. Common mistakes
### Mistake 1: Relying on `is` between runtime strings
Their identity is unpredictable.

---

## 10. Related concepts
- Interning
- Integer Caching
- Memory-Efficient Data Structures

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
