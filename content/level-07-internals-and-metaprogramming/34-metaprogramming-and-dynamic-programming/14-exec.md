---
title: "exec()"
type: python-function
level: 7
topic: 34
tags: []
---

## 1. What is it?
**`exec(code, globals, locals)` executes Python statements from a string or code object and always returns `None`.**

```python
ns = {}
exec("a = 5\nb = a * 2", ns)
print(ns["a"], ns["b"])
exec("def hi(): return 'hi'", ns)
print(ns["hi"]())
```

```text
5 10
hi
```

---

## 2. Why does it exist?
Use it for code generation (like `namedtuple` did) or running user-written scripts in a tool you fully control.

---

## 6. Parameters and return values
Parameters: source (str, bytes or code object), optional `globals` dict, optional `locals` mapping. Returns `None`; results are read from the namespace.

---

## 4. How does it work?
Without a namespace it runs in the current one. Supplying your own dict keeps names contained, and Python adds `__builtins__` to it.
```python
ns = {}
exec("x = 1", ns)
print("x" in ns, "__builtins__" in ns)
```

```text
True True
```
> ⚠️ **Watch out:** `exec` can do anything your program can; an empty `__builtins__` does not make it safe.

---

## 8. Common mistakes
### Mistake 1: Expecting a return value
`exec("1 + 2")` gives `None`; use `eval` for expressions.

---

## 10. Related concepts
- eval()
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
