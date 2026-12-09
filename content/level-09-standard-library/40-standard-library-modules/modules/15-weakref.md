---
title: "weakref"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`weakref` holds references to objects without keeping them alive.**

```python
import weakref
class Thing: ...
t = Thing()
r = weakref.ref(t)
cache = weakref.WeakValueDictionary({"k": t})
print(r() is t, len(cache))
del t
print(r(), len(cache))
```

```text
True 1
None 0
```

---

## 2. Why does it exist?
Used for caches and back-pointers so memory is freed when the real owner goes away.

---

## 4. How does it work?
Classes: `ref`, `proxy`, `WeakValueDictionary`, `WeakKeyDictionary`, `WeakSet`, `finalize`. Plain `list`, `dict`, `int` and `str` can't be weakly referenced.
> 💡 **Tip:** `weakref.finalize` is the reliable replacement for `__del__`.

---

## 8. Common mistakes
### Mistake 1: Weak-referencing a temporary object
It dies at once.

---

## 10. Related concepts
- Weak References
- weakref Module
- Memory Leaks

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
