---
title: "Compilation"
type: python-concept
level: 7
topic: 33
tags: []
---

## 1. What is it?
**Compilation in Python turns source code into bytecode stored in a code object, done automatically before execution.**

```python
code = compile("print('hi')", "<s>", "exec")
print(code.co_names)
print(type(code.co_code))
```

```text
('print',)
<class 'bytes'>
```

---

## 2. Why does it exist?
Compiling once lets the interpreter run a compact, fast-to-dispatch form instead of re-parsing text on every step.

---

## 4. How does it work?
Imported modules are compiled once and cached as `.pyc` files in `__pycache__`; the main script is compiled in memory each run. Compile errors (`SyntaxError`) occur at this stage, not at run time.
```python
try:
    compile("def (:", "<bad>", "exec")
except SyntaxError as e:
    print("SyntaxError at compile time:", e.msg)
```

```text
SyntaxError at compile time: invalid syntax
```

---

## 8. Common mistakes
### Mistake 1: Expecting a compiled binary
Bytecode is not machine code; it still needs the Python VM.

---

## 10. Related concepts
- Bytecode
- Python Compiler
- compile()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
