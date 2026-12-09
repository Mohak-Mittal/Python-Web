---
title: "list()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`list(iterable)` builds a new list from the items of any iterable.**

```python
print(list("abc"), list(range(3)), list({"a": 1, "b": 2}))
a = [1, 2]
b = list(a)
b.append(3)
print(a, b)
```

```text
['a', 'b', 'c'] [0, 1, 2] ['a', 'b']
[1, 2] [1, 2, 3]
```

---

## 2. Why does it exist?
Use it to materialise iterators and generators, or to make a shallow copy.

---

## 6. Parameters and return values
### Parameters and returns
- `iterable`: optional.
- Returns a new `list`.
> ⚠️ **Watch out:** `list("12")` is `["1", "2"]`, not `[12]`.

---

## 8. Common mistakes
### Mistake 1: Expecting a deep copy
Nested lists are shared.

---

## 10. Related concepts
- tuple()
- set()
- sorted()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
