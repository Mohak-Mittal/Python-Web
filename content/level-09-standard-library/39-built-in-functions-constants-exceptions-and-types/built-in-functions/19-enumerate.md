---
title: "enumerate()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`enumerate(iterable, start=0)` yields `(index, item)` pairs.**

```python
for i, ch in enumerate("abc", start=1):
    print(i, ch)
print(list(enumerate(["x", "y"])))
```

```text
1 a
2 b
3 c
[(0, 'x'), (1, 'y')]
```

---

## 2. Why does it exist?
Use it instead of `range(len(seq))` when you need both position and value.

---

## 6. Parameters and return values
### Parameters and returns
- `iterable`: anything iterable.
- `start`: first index (default 0).
- Returns a lazy iterator of tuples.
> 💡 **Tip:** `dict(enumerate(items))` builds an index map.

---

## 8. Common mistakes
### Mistake 1: `for i in range(len(xs)): xs[i]`
Use `enumerate`.

---

## 10. Related concepts
- zip()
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
