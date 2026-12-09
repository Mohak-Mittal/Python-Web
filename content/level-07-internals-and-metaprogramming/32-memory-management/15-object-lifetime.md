---
title: "Object Lifetime"
type: python-concept
level: 7
topic: 32
tags: []
---

## 1. What is it?
**An object's lifetime runs from creation until the last reference disappears and it is freed.**

```python
import weakref
class T: ...
t = T()
w = weakref.ref(t)
alive = w() is not None
t = None
print(alive, w() is None)
```

```text
True True
```

---

## 2. Why does it exist?
Understanding lifetime explains surprises: a closure keeps variables alive, a list keeps its items alive, a traceback keeps frames alive.

---

## 4. How does it work?
Things that extend life: global names, containers, closures, bound methods, exception tracebacks, caches. Dropping all of them lets the object die.
> ⚠️ **Watch out:** a stored exception keeps its traceback and all frames alive.

---

## 8. Common mistakes
### Mistake 1: Holding exceptions in long-lived lists
Store a string or `repr` instead.

---

## 10. Related concepts
- Reference Counting
- Object Deallocation
- Weak References

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
