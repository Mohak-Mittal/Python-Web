---
title: "collections.abc.Iterable"
type: python-concept
level: 6
topic: 25
tags: []
---

## 1. What is it?
**`collections.abc.Iterable` is an abstract base class you can use with `isinstance` to ask "can this be looped over?"**

```python
from collections.abc import Iterable
print(isinstance([1], Iterable), isinstance("x", Iterable), isinstance(5, Iterable))
```

```text
True True False
```

---

## 2. Why does it exist?
Checking for `__iter__` by hand is clumsy. The ABC does it, and it works with your own classes without inheritance.

---

## 4. How does it work?
`Iterable` uses `__subclasshook__`, so any class defining `__iter__` counts.

```python
from collections.abc import Iterable
class Box:
    def __iter__(self): return iter([])
print(isinstance(Box(), Iterable))
```

```text
True
```
> ⚠️ **Watch out:** an object that only has the old `__getitem__` protocol is iterable but fails the `isinstance` check. `iter(obj)` is the definitive test.

---

## 8. Common mistakes
### Mistake 1: Treating strings as "not iterable" in type checks
Strings are iterable, so `isinstance(s, Iterable)` is `True`. Check for `str` first if you mean "a collection".

---

## 10. Related concepts
- `collections.abc.Iterator`
- Iterable Protocol
- Type hints: `Iterable[int]`

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
