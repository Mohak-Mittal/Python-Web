---
title: "any()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`any(iterable)` returns `True` if at least one item is truthy.**

```python
print(any([0, 0, 1]), any([0, "", None]), any([]))
print(any(c.isdigit() for c in "abc1"))
```

```text
True False False
True
```

---

## 2. Why does it exist?
Great for "is there at least one…?" tests. It short-circuits at the first truthy item.

---

## 6. Parameters and return values
### Parameters and returns
- `iterable`: any iterable.
- Returns `bool`.
> 💡 **Tip:** pass a generator expression, not a list, to avoid building it first.

---

## 8. Common mistakes
### Mistake 1: `any(x == 1 or 2 for x in xs)`
`or 2` is always truthy; write `x in (1, 2)`.

---

## 10. Related concepts
- all()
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
