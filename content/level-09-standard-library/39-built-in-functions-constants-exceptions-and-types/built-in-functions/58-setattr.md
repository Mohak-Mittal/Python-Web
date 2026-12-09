---
title: "setattr()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`setattr(obj, name, value)` sets an attribute using its name as a string.**

```python
class P: pass
p = P()
setattr(p, "x", 10)
for key, val in {"y": 2, "z": 3}.items():
    setattr(p, key, val)
print(p.x, p.y, p.z, vars(p))
```

```text
10 2 3 {'x': 10, 'y': 2, 'z': 3}
```

---

## 2. Why does it exist?
It is `obj.name = value` when `name` is only known at runtime: filling objects from dicts, config or database rows.

---

## 6. Parameters and return values
### Parameters and returns
- `obj`, `name` (str), `value`.
- Returns `None`.
> 💡 **Tip:** `setattr(obj, "a b", 1)` works too, but you can only read it with `getattr`.

---

## 8. Common mistakes
### Mistake 1: Using it where a plain assignment works
`p.x = 1` is clearer when the name is fixed.

---

## 10. Related concepts
- getattr()
- delattr()
- hasattr()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
