---
title: "slice()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`slice(start, stop, step)` creates a reusable slice object, the same thing `xs[a:b:c]` builds.**

```python
first_three = slice(3)
every_other = slice(None, None, 2)
xs = list(range(10))
print(xs[first_three], xs[every_other], "abcdef"[slice(1, 5)])
print(first_three.indices(10))
```

```text
[0, 1, 2] [0, 2, 4, 6, 8] bcde
(0, 3, 1)
```

---

## 2. Why does it exist?
Name your slices (`NAME = slice(0, 10)`) to make fixed-width parsing readable, or accept them in `__getitem__`.

---

## 6. Parameters and return values
### Parameters and returns
- `slice(stop)` or `slice(start, stop, step)`; `None` means "default".
- Returns a `slice` object.
> 💡 **Tip:** `slice.indices(len)` gives concrete bounds.

---

## 8. Common mistakes
### Mistake 1: Treating `slice(2)` as "start at 2"
One argument means `stop`.

---

## 10. Related concepts
- range()
- list()
- reversed()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
