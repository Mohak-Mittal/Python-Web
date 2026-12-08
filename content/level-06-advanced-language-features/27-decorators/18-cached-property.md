---
title: "@cached_property"
type: python-concept
level: 6
topic: 27
tags: []
---

## 1. What is it?
**`functools.cached_property` computes an attribute once on first access and then stores the result on the instance.**

```python
from functools import cached_property

class Report:
    @cached_property
    def data(self):
        print("computing")
        return [1, 2, 3]

r = Report()
print(r.data)
print(r.data)
```

```text
computing
[1, 2, 3]
[1, 2, 3]
```

---

## 2. Why does it exist?
It saves repeated expensive work for values that never change, while staying as tidy as a property.

---

## 4. How does it work?
The value is stored in the instance `__dict__`, so deleting the attribute (`del r.data`) clears the cache. It needs a writable `__dict__`, so it won't work with `__slots__` classes.
> ⚠️ **Watch out:** the cache never refreshes on its own if the underlying data changes.

---

## 8. Common mistakes
### Mistake 1: Using it where the value should update
A plain `@property` recomputes each time.

---

## 10. Related concepts
- `@property`
- `@lru_cache`
- Descriptors

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
