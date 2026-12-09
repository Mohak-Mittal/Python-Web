---
title: "Code Injection"
type: python-concept
level: 10
topic: 45
tags: []
---

## 1. What is it?
**Code injection is when user text gets executed as code, usually through `eval`, `exec`, or building code from strings.**

```python
import ast, operator as op

def calc(expr):
    ops = {ast.Add: op.add, ast.Sub: op.sub, ast.Mult: op.mul, ast.Div: op.truediv}
    def ev(n):
        if isinstance(n, ast.Constant) and isinstance(n.value, (int, float)): return n.value
        if isinstance(n, ast.BinOp) and type(n.op) in ops: return ops[type(n.op)](ev(n.left), ev(n.right))
        raise ValueError("not allowed")
    return ev(ast.parse(expr, mode="eval").body)

print(calc("2 + 3 * 4"))
try:
    calc("__import__('os').getcwd()")
except ValueError as e:
    print("rejected:", e)
```

```text
14
rejected: not allowed
```

---

## 2. Why does it exist?
`eval(user_text)` gives the user the whole Python language. Instead parse only what you allow (a tiny evaluator like this, or `ast.literal_eval` for literals).

---

## 4. How does it work?
Other injection spots: `os.system`, templates built with `%` or f-strings, `getattr(obj, user_text)`, and dynamically imported modules.
> ⚠️ **Watch out:** "restricted" `eval` with an empty `__builtins__` can still be escaped.

---

## 8. Common mistakes
### Mistake 1: `eval(input())`
Never evaluate untrusted text.

---

## 10. Related concepts
- SQL Injection
- Command Injection
- Unsafe Deserialization

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
