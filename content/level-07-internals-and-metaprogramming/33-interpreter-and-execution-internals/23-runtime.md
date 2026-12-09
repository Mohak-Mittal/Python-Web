---
title: "Runtime"
type: python-concept
level: 7
topic: 33
tags: []
---

## 1. What is it?
**The runtime is everything that exists while your program runs: the interpreter, memory manager, built-in types, loaded modules and active threads.**

```python
import sys
print(sys.version_info[:2] >= (3, 8))
print(len(sys.modules) > 10)
print(type(sys.path).__name__)
```

```text
True
True
list
```

---

## 2. Why does it exist?
"Runtime" contrasts with "compile time": things like type checks, name lookups and attribute access happen then.

---

## 4. How does it work?
`sys` is your window into it: `sys.modules`, `sys.path`, `sys.getrefcount`, `sys.version_info`. Python is dynamically typed, so most errors (`AttributeError`, `NameError`) show only at run time.

---

## 8. Common mistakes
### Mistake 1: Expecting type errors before running
Python only checks types when code executes; use mypy for static checks.

---

## 10. Related concepts
- Interpreter Startup
- Interpreter Shutdown
- CPython Architecture

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
