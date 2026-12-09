---
title: "ctypes"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`ctypes` calls functions in C libraries (DLLs, `.so` files) directly from Python, with no compiling.**

```python
import ctypes, ctypes.util
libc_name = ctypes.util.find_library("c")
print(libc_name is None or isinstance(libc_name, str))
class Point(ctypes.Structure):
    _fields_ = [("x", ctypes.c_int), ("y", ctypes.c_int)]
p = Point(3, 4)
print(p.x + p.y, ctypes.sizeof(Point), ctypes.sizeof(ctypes.c_double))
```

```text
True
7 8 8
```

---

## 2. Why does it exist?
Use it to call system libraries or small C helpers. Set `argtypes` and `restype` so Python converts values correctly.

---

## 4. How does it work?
Wrong types or pointers can crash the interpreter (segmentation fault). For larger projects consider `cffi`, Cython or C extensions.
> ⚠️ **Watch out:** mistakes in `ctypes` crash Python instead of raising an exception.

---

## 8. Common mistakes
### Mistake 1: Skipping `argtypes` and `restype`
Values may be passed or returned incorrectly.

---

## 10. Related concepts
- Python C API and Interpreter Extension
- mmap
- Security and Safe Python Programming

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
