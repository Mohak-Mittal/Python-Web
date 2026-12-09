---
title: "Variable Inspection"
type: python-concept
level: 10
topic: 41
tags: []
---

## 1. What is it?
**Variable inspection means looking at the current values of names, to confirm what your code really holds.**

```python
def f(a, b):
    c = a + b
    return locals()
snapshot = f(2, 3)
print(snapshot)
print(repr("5"), repr(5), type("5").__name__)
```

```text
{'a': 2, 'b': 3, 'c': 5}
'5' 5 str
```

---

## 2. Why does it exist?
Many bugs are "this isn't what I thought": a string where you expected a number, `None` where a list should be, the wrong list length.

---

## 4. How does it work?
In `pdb`: `p x`, `pp x`, `type(x)`, `!dir(x)`, `whatis x`, `args` (arguments of the current function). Always check the type as well as the value.
> 💡 **Tip:** `repr()` shows invisible differences such as trailing spaces.

---

## 8. Common mistakes
### Mistake 1: Judging by the printed text
`print("5")` and `print(5)` look identical; `repr` doesn't.

---

## 10. Related concepts
- Stack Inspection
- pdb
- inspect

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
