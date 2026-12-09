---
title: "eval()"
type: python-function
level: 7
topic: 34
tags: []
---

## 1. What is it?
**`eval(expression, globals, locals)` evaluates a single Python expression and returns its value.**

```python
print(eval("2 ** 10"))
x = 5
print(eval("x * 2"))
print(eval("a + b", {"a": 1, "b": 2}))
```

```text
1024
10
3
```

---

## 2. Why does it exist?
Good for tiny calculators and quick experiments, but dangerous with untrusted text.

---

## 6. Parameters and return values
Takes a string or code object (from `compile(..., "eval")`), optional globals and locals. Returns the expression's value; statements raise `SyntaxError`.

---

## 4. How does it work?
Pass an explicit dict to limit names. This is not a sandbox: expressions can still reach dangerous objects.
```python
try:
    eval("x = 1")
except SyntaxError:
    print("statements not allowed")
import ast
print(ast.literal_eval("(1, 'two', None)"))
```

```text
statements not allowed
(1, 'two', None)
```

---

## 8. Common mistakes
### Mistake 1: `eval(input())` on user input
It lets users run any code. Use `ast.literal_eval` or a real parser.

---

## 10. Related concepts
- exec()
- compile()
- Dynamic Code Execution

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
