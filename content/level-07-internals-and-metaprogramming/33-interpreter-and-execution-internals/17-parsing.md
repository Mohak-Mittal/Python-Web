---
title: "Parsing"
type: python-concept
level: 7
topic: 33
tags: []
---

## 1. What is it?
**Parsing is the step that organizes tokens into a syntax tree according to Python's grammar.**

```python
import ast
for s in ["x = (1,", "if True print(1)"]:
    try:
        ast.parse(s)
    except SyntaxError as e:
        print("error:", e.msg)
```

```text
error: '(' was never closed
error: invalid syntax
```

---

## 2. Why does it exist?
It is where syntax errors are detected, and where `a + b * c` gets its precedence right.

---

## 4. How does it work?
Since 3.9 CPython uses a PEG parser, which made features like parenthesized `with` items (3.10) and `match` statements possible. Its error messages have improved a lot too.
> 🐍 **Fun fact:** The older LL(1) parser was replaced by the PEG parser in 3.9, after being kept as an option in 3.9.

---

## 8. Common mistakes
### Mistake 1: Reading the error line literally
The reported line is where parsing failed, which may be after the real typo.

---

## 10. Related concepts
- Tokenization
- AST
- Symbol Tables

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
