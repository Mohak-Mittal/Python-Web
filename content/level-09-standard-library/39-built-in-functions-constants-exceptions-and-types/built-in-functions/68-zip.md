---
title: "zip()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`zip(*iterables)` pairs up items from several iterables, stopping at the shortest.**

```python
names, ages = ["Ada", "Bob"], [36, 41]
print(list(zip(names, ages)))
print(dict(zip(names, ages)))
print(list(zip([1, 2, 3], "ab")))
x, y = zip(*[(1, "a"), (2, "b")])
print(x, y)
```

```text
[('Ada', 36), ('Bob', 41)]
{'Ada': 36, 'Bob': 41}
[(1, 'a'), (2, 'b')]
(1, 2) ('a', 'b')
```

---

## 2. Why does it exist?
Use it to loop over two lists together, build dicts, or transpose rows and columns (`zip(*matrix)`).

---

## 6. Parameters and return values
### Parameters and returns
- `*iterables`; `strict=True` (3.10+) raises if lengths differ.
- Returns a lazy iterator of tuples.
> 💡 **Tip:** use `itertools.zip_longest` to pad the shorter input.

---

## 8. Common mistakes
### Mistake 1: Silent truncation
Lengths that differ drop items; use `strict=True`.

---

## 10. Related concepts
- enumerate()
- map()
- dict()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
