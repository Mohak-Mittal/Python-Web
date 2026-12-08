---
title: "collections.abc.Iterator"
type: python-concept
level: 6
topic: 25
tags: []
---

## 1. What is it?
**`collections.abc.Iterator` is the abstract base class for objects that have both `__iter__` and `__next__`.**

```python
from collections.abc import Iterator
print(isinstance(iter([1]), Iterator), isinstance([1], Iterator))
print(isinstance((x for x in ()), Iterator))
```

```text
True False
True
```

---

## 2. Why does it exist?
It cleanly separates "container you can loop over" from "cursor that is being walked".

---

## 4. How does it work?
Subclassing `Iterator` gives you `__iter__` for free; you only write `__next__`.

```python
from collections.abc import Iterator
class Up(Iterator):
    def __init__(self): self.n = 0
    def __next__(self):
        self.n += 1
        if self.n > 3: raise StopIteration
        return self.n
print(list(Up()))
```

```text
[1, 2, 3]
```

---

## 8. Common mistakes
### Mistake 1: Expecting a list to be an Iterator
Lists are iterables; `iter(lst)` is the iterator.

---

## 10. Related concepts
- `collections.abc.Iterable`
- Iterator Protocol
- Generator Objects

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
