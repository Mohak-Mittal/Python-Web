---
title: "tuple"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`tuple[int, str]` describes a fixed-length tuple with a type per position; `tuple[int, ...]` means any length of ints.**

```python
pair: tuple[str, int] = ("a", 1)
many: tuple[int, ...] = (1, 2, 3)
empty: tuple[()] = ()
print(pair, many, empty)
print(tuple[int, ...].__args__)
```

```text
('a', 1) (1, 2, 3) ()
(<class 'int'>, Ellipsis)
```

---

## 2. Why does it exist?
Tuples are often records of mixed types, so each position gets its own type, unlike lists.

---

## 4. How does it work?
`tuple[int, int]` means exactly two ints; `tuple[int]` is exactly one. For variable length use `...` after one type. Unpacking `a, b = pair` gives each name its positional type.
> 🧠 **Remember:** `tuple[int]` is a 1-tuple, not "a tuple of ints"; that is `tuple[int, ...]`.

---

## 8. Common mistakes
### Mistake 1: `tuple[int]` for many ints
Write `tuple[int, ...]`.

---

## 10. Related concepts
- NamedTuple
- TypeVarTuple
- list[int]

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
