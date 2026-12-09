---
title: "Advanced Unpacking"
type: python-concept
level: 7
topic: 30
tags: []
---

## 1. What is it?
**Advanced unpacking spreads iterables into targets or literals with `*` and `**`, including nested structures.**

```python
a, (b, c), d = 1, (2, 3), 4
print(a, b, c, d)
print([*range(3), *"ab"])
print({**{"x": 1}, **{"y": 2}})
(x, y), z = "hi", "!"
print(x, y, z)
```

```text
1 2 3 4
[0, 1, 2, 'a', 'b']
{'x': 1, 'y': 2}
h i !
```

---

## 2. Why does it exist?
It lets you merge, split and swap data in one line, with no indexing.

---

## 4. How does it work?
Unpacking works with any iterable and nests to any depth. The number of targets must match unless one is starred. `*` in calls expands positional args, `**` expands keyword args.
> 💡 **Tip:** `a, b = b, a` swaps without a temp variable.

---

## 8. Common mistakes
### Mistake 1: Wrong count of targets
`a, b = [1, 2, 3]` raises `ValueError: too many values to unpack`.

---

## 10. Related concepts
- Starred Assignment Targets
- Structural Pattern Matching

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
