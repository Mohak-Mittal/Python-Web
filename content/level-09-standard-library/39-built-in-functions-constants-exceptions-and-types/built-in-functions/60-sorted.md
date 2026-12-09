---
title: "sorted()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`sorted(iterable, key=None, reverse=False)` returns a new sorted list and leaves the input alone.**

```python
words = ["pear", "fig", "apple"]
print(sorted(words), sorted(words, key=len), sorted(words, reverse=True))
print(sorted({"b": 1, "a": 2}), words)
```

```text
['apple', 'fig', 'pear'] ['fig', 'pear', 'apple'] ['pear', 'fig', 'apple']
['a', 'b'] ['pear', 'fig', 'apple']
```

---

## 2. Why does it exist?
Works on any iterable. The sort is stable: equal items keep their original order, so you can sort by several keys in steps.

---

## 6. Parameters and return values
### Parameters and returns
- `iterable`, `key=` (function), `reverse=`.
- Returns a new `list`.
> 💡 **Tip:** `sorted(rows, key=lambda r: (r.city, -r.age))` sorts by two fields.

---

## 8. Common mistakes
### Mistake 1: Using `list.sort()` and expecting a return value
`.sort()` returns `None`.

---

## 10. Related concepts
- reversed()
- min()
- max()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
