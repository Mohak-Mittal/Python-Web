---
title: "Dynamic Code Execution"
type: python-concept
level: 7
topic: 34
tags: []
---

## 1. What is it?
**Dynamic code execution means building Python source or code objects at run time and running them with `exec()`, `eval()` or `compile()`.**

```python
expr = "3 * (4 + 5)"
print(eval(expr))
ns = {}
exec("def sq(n): return n * n", ns)
print(ns["sq"](7))
```

```text
27
49
```

---

## 2. Why does it exist?
It suits calculators, plugin systems and code generators. It is also the riskiest feature in the language.

---

## 4. How does it work?
`eval` evaluates one expression and returns a value; `exec` runs statements and returns `None`. Pass a dict as the namespace to keep the code isolated from your globals. The dict is not a security sandbox.
> ⚠️ **Watch out:** Never run code from untrusted input; use `ast.literal_eval` for data.

---

## 8. Common mistakes
### Mistake 1: Using `eval` to parse user data
Use `json.loads` or `ast.literal_eval` instead.

---

## 10. Related concepts
- exec()
- eval()
- compile()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
