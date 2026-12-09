---
title: "__slots__"
type: python-concept
level: 7
topic: 32
tags: []
---

## 1. What is it?
**`__slots__` gives a class a fixed set of attributes stored compactly, with no per-instance `__dict__`.**

```python
class P:
    __slots__ = ("x", "y")
    def __init__(self, x, y): self.x, self.y = x, y

p = P(1, 2)
print(hasattr(p, "__dict__"))
try:
    p.z = 3
except AttributeError as e:
    print(type(e).__name__)
```

```text
False
AttributeError
```

---

## 2. Why does it exist?
It cuts memory when you create many small instances and blocks accidental new attributes. Attribute access is slightly faster too.

---

## 4. How does it work?
Subclasses need their own `__slots__` to stay dict-free. Slots and default values don't mix at class level; set defaults in `__init__`. Weak references need `"__weakref__"` in the slots. Since 3.10, `@dataclass(slots=True)` does it for you.
> 🎯 **Real world:** millions of points, nodes or records.

---

## 8. Common mistakes
### Mistake 1: Forgetting a slot name
Assigning an unlisted attribute raises `AttributeError`.

---

## 10. Related concepts
- Memory-Efficient Data Structures
- Object Allocation
- Memory Profiling

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
