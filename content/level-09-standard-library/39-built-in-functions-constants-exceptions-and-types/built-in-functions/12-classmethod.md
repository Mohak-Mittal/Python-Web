---
title: "classmethod()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`classmethod` turns a method into one that receives the class (`cls`) instead of an instance.**

```python
class Date:
    def __init__(self, y, m): self.y, self.m = y, m
    @classmethod
    def from_string(cls, s):
        y, m = s.split("-")
        return cls(int(y), int(m))

d = Date.from_string("2026-12")
print(d.y, d.m, type(d).__name__)
```

```text
2026 12 Date
```

---

## 2. Why does it exist?
It is the standard way to write alternative constructors. Because it gets `cls`, subclasses build subclass instances.

---

## 6. Parameters and return values
### Parameters and returns
- Used as `@classmethod`; the first argument is the class.
- Works when called on the class or an instance.
> 💡 **Tip:** use it for `from_*` factory methods.

---

## 8. Common mistakes
### Mistake 1: Hardcoding the class name inside
Use `cls(...)` so subclasses work.

---

## 10. Related concepts
- staticmethod()
- property()
- super()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
