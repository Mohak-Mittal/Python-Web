---
title: "Python Execution"
type: python-concept
level: 7
topic: 33
tags: []
---

## 1. What is it?
**Python execution is the journey from source text to running code: compile to bytecode, then let a virtual machine run it instruction by instruction.**

```python
src = "x = 2 + 3\nprint('x is', x)"
code = compile(src, "<demo>", "exec")
print(type(code).__name__)
exec(code)
```

```text
code
x is 5
```

---

## 2. Why does it exist?
Knowing the pipeline explains why syntax errors appear before any line runs, why `.pyc` files exist, and why Python is "interpreted" yet compiled.

---

## 4. How does it work?
CPython does: tokenize, parse into an AST, build symbol tables, compile to a code object, then the eval loop runs the bytecode. A script is compiled whole first, so a typo on the last line stops everything at startup.
> 🧠 **Remember:** Python always compiles to bytecode first; it just does it quietly.

---

## 8. Common mistakes
### Mistake 1: Thinking Python reads and runs one line at a time
A syntax error anywhere in the file prevents *any* line from running.

---

## 10. Related concepts
- Compilation
- Bytecode
- Python Virtual Machine

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
