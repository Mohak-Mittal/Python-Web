---
title: "CPython Architecture"
type: python-concept
level: 7
topic: 33
tags: []
---

## 1. What is it?
**CPython is the reference Python implementation, written in C, made of a compiler front end, a bytecode evaluator, a memory manager and a runtime of built-in types.**

```python
import sys, platform
print(platform.python_implementation() in ("CPython", "Pyodide", "PyPy"))
print(sys.implementation.name)
```

```text
True
cpython
```

---

## 2. Why does it exist?
Seeing the pieces helps you reason about speed, memory and extension modules.

---

## 4. How does it work?
Main parts: the tokenizer and parser, the compiler (AST to bytecode), the eval loop, object model (`PyObject`), reference counting plus a cycle collector, the import system, and the C API for extensions. `sys.implementation` tells which implementation you are on.

---

## 8. Common mistakes
### Mistake 1: Saying "Python" when you mean CPython
The language is a spec; CPython is only one implementation.

---

## 10. Related concepts
- Python Virtual Machine
- Python Compiler
- CPython versus PyPy

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
