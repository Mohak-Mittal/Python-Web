---
title: "CPython versus PyPy"
type: python-concept
level: 7
topic: 33
tags: []
---

## 1. What is it?
**CPython is the standard interpreter written in C; PyPy is an alternative implementation with a just-in-time compiler that often runs pure-Python code faster.**

```python
import sys
print(sys.implementation.name)
print(hasattr(sys, "pypy_version_info"))
```

```text
cpython
False
```

---

## 2. Why does it exist?
Choose PyPy for long-running pure-Python programs; choose CPython for maximum library compatibility, especially C extensions.

---

## 4. How does it work?
PyPy's JIT traces hot loops and compiles them to machine code, giving big speedups on tight loops but slower startup and weaker support for C-API packages. Both follow the same language spec, though lag behind in the newest version. Others include Jython and MicroPython.
> 💡 **Tip:** Detect the implementation with `sys.implementation.name` or `platform.python_implementation()`.

---

## 8. Common mistakes
### Mistake 1: Assuming PyPy always wins
Short scripts or C-extension-heavy code can be slower.

---

## 10. Related concepts
- CPython Architecture
- Python Virtual Machine
- Free-Threaded Python

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
