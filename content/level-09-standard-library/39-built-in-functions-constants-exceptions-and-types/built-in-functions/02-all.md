---
title: "all()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`all(iterable)` returns `True` if every item is truthy (or the iterable is empty).**

```python
print(all([1, 2, 3]), all([1, 0, 3]), all([]))
print(all(n > 0 for n in (1, 2, 3)))
```

```text
True False True
True
```

---

## 2. Why does it exist?
Perfect for "does every item pass?" checks with a generator expression. It stops at the first falsy item.

---

## 6. Parameters and return values
### Parameters and returns
- `iterable`: any iterable.
- Returns `bool`.
> 🧠 **Remember:** `all([])` is `True`: nothing fails.

---

## 8. Common mistakes
### Mistake 1: Forgetting the empty case
Guard with `if items and all(...)`.

---

## 10. Related concepts
- any()
- filter()
- bool()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
