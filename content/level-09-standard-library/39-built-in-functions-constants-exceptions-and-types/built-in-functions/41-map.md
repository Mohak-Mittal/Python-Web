---
title: "map()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`map(func, *iterables)` applies a function to every item and yields the results lazily.**

```python
print(list(map(str.upper, ["a", "b"])))
print(list(map(lambda a, b: a + b, [1, 2, 3], [10, 20, 30])))
```

```text
['A', 'B']
[11, 22, 33]
```

---

## 2. Why does it exist?
With several iterables it passes one item from each at a time and stops at the shortest. A comprehension is often more readable.

---

## 6. Parameters and return values
### Parameters and returns
- `func`: callable.
- `*iterables`: one or more iterables.
- Returns a lazy `map` iterator.
> 💡 **Tip:** `map(int, input().split())` is a classic one-liner.

---

## 8. Common mistakes
### Mistake 1: Consuming it twice
It's a one-shot iterator.

---

## 10. Related concepts
- filter()
- zip()
- sum()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
