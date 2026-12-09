---
title: "eval()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`eval(expr)` evaluates a Python expression from a string and returns its value.**

```python
print(eval("2 + 3 * 4"))
x = 10
print(eval("x * 2"), eval("x * 2", {"x": 5}))
```

```text
14
20 10
```

---

## 2. Why does it exist?
It's handy in calculators and quick experiments, but dangerous with untrusted text: the string can run any code.

---

## 6. Parameters and return values
### Parameters and returns
- `expression`: a string (one expression) or code object.
- `globals`, `locals`: optional namespaces.
- Returns the value.
> ⚠️ **Watch out:** use `ast.literal_eval` to parse literals safely.

---

## 8. Common mistakes
### Mistake 1: `eval(input())`
It lets users run arbitrary code.

---

## 10. Related concepts
- exec()
- compile()
- ast Module

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
