---
title: "Weak References"
type: python-concept
level: 7
topic: 32
tags: []
---

## 1. What is it?
**A weak reference points to an object without keeping it alive.**

```python
import weakref
class Thing: ...
t = Thing()
r = weakref.ref(t)
print(r() is t)
del t
print(r())
```

```text
True
None
```

---

## 2. Why does it exist?
Use them for caches and back-pointers: the entry vanishes when the real owner is gone, so you don't cause leaks.

---

## 4. How does it work?
Calling the `ref` returns the object or `None` if it died. Not every type supports weak references: plain `int`, `str`, `list` and `dict` do not, but ordinary class instances do.
> 🧠 **Remember:** call the ref to get the object; check for `None`.

---

## 8. Common mistakes
### Mistake 1: Making a weak ref to a temporary
`weakref.ref(Thing())` dies immediately.

---

## 10. Related concepts
- weakref Module
- Circular References
- Memory Leaks

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
