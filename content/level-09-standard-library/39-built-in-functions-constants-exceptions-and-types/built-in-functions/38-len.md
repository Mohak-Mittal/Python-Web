---
title: "len()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`len(obj)` returns the number of items in a container.**

```python
print(len("hello"), len([1, 2, 3]), len({"a": 1}), len(range(10)))
class Bag:
    def __len__(self): return 42
print(len(Bag()))
```

```text
5 3 1 10
42
```

---

## 2. Why does it exist?
Works for any object that defines `__len__`. Generators and iterators have no length.

---

## 6. Parameters and return values
### Parameters and returns
- `obj`: sequence or collection.
- Returns an int; `TypeError` if the object has no length.
> 💡 **Tip:** for `str`, `len` counts code points, not bytes.

---

## 8. Common mistakes
### Mistake 1: `len(generator)`
Convert to a list first (or count while looping).

---

## 10. Related concepts
- sum()
- range()
- iter()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
