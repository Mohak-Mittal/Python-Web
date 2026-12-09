---
title: "next()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`next(iterator, default)` returns the next item from an iterator.**

```python
it = iter("ab")
print(next(it), next(it), next(it, "done"))
```

```text
a b done
```

---

## 2. Why does it exist?
Use it to take one item from a generator, or the first match: `next((x for x in xs if x > 3), None)`.

---

## 6. Parameters and return values
### Parameters and returns
- `iterator`: an iterator (not just any iterable).
- `default`: returned instead of raising `StopIteration`.
- Returns the item.
> 💡 **Tip:** `next(iter(d))` gets the first key of a dict.

---

## 8. Common mistakes
### Mistake 1: `next([1, 2, 3])`
A list isn't an iterator: `TypeError`; use `iter()` first.

---

## 10. Related concepts
- iter()
- enumerate()
- filter()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
