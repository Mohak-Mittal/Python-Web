---
title: "compile()"
type: python-function
level: 7
topic: 33
tags: []
---

## 1. What is it?
**`compile(source, filename, mode)` turns source text or an AST into a code object you can pass to `exec()` or `eval()`.**

```python
c1 = compile("1 + 2", "<e>", "eval")
print(eval(c1))
c2 = compile("a = 5", "<e>", "exec")
ns = {}
exec(c2, ns)
print(ns["a"])
```

```text
3
5
```

---

## 2. Why does it exist?
Compile once, run many times, which beats repeated `eval` of the same string.

---

## 5. Syntax and rules
`compile(source, filename, mode, flags=0, dont_inherit=False, optimize=-1)`; `mode` is `"exec"` (statements), `"eval"` (one expression) or `"single"` (interactive).

---

## 6. Parameters and return values
Returns a code object; raises `SyntaxError` for bad source and `ValueError` for null bytes.

---

## 4. How does it work?
The source may be a string, bytes or an `ast.AST` object. `filename` only labels tracebacks.
```python
try:
    compile("1 +", "demo.py", "eval")
except SyntaxError as e:
    print(e.filename, e.lineno)
```

```text
demo.py 1
```
> ⚠️ **Watch out:** compiled code runs with full power; never compile untrusted text.

---

## 8. Common mistakes
### Mistake 1: Using `"eval"` mode for statements
`compile("x = 1", "", "eval")` raises `SyntaxError`.

---

## 10. Related concepts
- AST
- exec()
- Code Objects

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
