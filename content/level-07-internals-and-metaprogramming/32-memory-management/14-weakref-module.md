---
title: "weakref Module"
type: python-concept
level: 7
topic: 32
tags: []
---

## 1. What is it?
**The `weakref` module provides weak references and containers that don't keep their contents alive.**

```python
import weakref
class Img:
    def __init__(self, n): self.n = n

cache = weakref.WeakValueDictionary()
a = Img(1)
cache["a"] = a
print(len(cache))
del a
print(len(cache))
```

```text
1
0
```

---

## 2. Why does it exist?
`WeakValueDictionary` and `WeakKeyDictionary` are drop-in caches that clean themselves. `weakref.finalize` runs a callback when an object dies.

---

## 4. How does it work?
Also available: `WeakSet`, `weakref.proxy`, and `weakref.finalize(obj, func, *args)`, which is more reliable than `__del__`.
> 💡 **Tip:** prefer `finalize` over `__del__` for cleanup.

---

## 8. Common mistakes
### Mistake 1: Weak-referencing a list or dict directly
They don't support it; wrap them in a small class.

---

## 10. Related concepts
- Weak References
- Memory Leaks
- Object Lifetime

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
