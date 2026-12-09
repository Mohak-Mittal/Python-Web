---
title: "compile()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`compile(source, filename, mode)` turns source text into a code object that `exec` or `eval` can run.**

```python
code = compile("x = 2 + 3\nprint(x * 2)", "<demo>", "exec")
exec(code)
print(eval(compile("6 * 7", "<demo>", "eval")))
```

```text
10
42
```

---

## 2. Why does it exist?
It checks syntax once and lets you run the result many times. Tools like template engines and REPLs use it.

---

## 6. Parameters and return values
### Parameters and returns
- `source`: string, bytes or AST.
- `filename`: label for error messages.
- `mode`: `"exec"`, `"eval"` or `"single"`.
- Returns a code object; raises `SyntaxError` on bad code.
> ⚠️ **Watch out:** never compile and run untrusted text.

---

## 8. Common mistakes
### Mistake 1: Wrong mode
Statements need `"exec"`; a single expression needs `"eval"`.

---

## 10. Related concepts
- eval()
- exec()
- AST

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
