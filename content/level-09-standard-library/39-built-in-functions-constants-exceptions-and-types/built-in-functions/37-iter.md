---
title: "iter()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`iter(obj)` returns an iterator for an iterable; `iter(func, sentinel)` calls `func` until it returns the sentinel.**

```python
it = iter([10, 20])
print(next(it), next(it))
data = iter([3, 2, 1, 0, 5])
print(list(iter(lambda: next(data), 0)))
```

```text
10 20
[3, 2, 1]
```

---

## 2. Why does it exist?
It is what a `for` loop does behind the scenes. The two-argument form turns "call until done" loops into iterators.

---

## 6. Parameters and return values
### Parameters and returns
- `iter(iterable)` or `iter(callable, sentinel)`.
- Returns an iterator.
> 🧠 **Remember:** `for x in y` calls `iter(y)` once.

---

## 8. Common mistakes
### Mistake 1: Reusing an exhausted iterator
Create a new one.

---

## 10. Related concepts
- next()
- enumerate()
- reversed()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
