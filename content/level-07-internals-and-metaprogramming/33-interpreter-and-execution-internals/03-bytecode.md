---
title: "Bytecode"
type: python-concept
level: 7
topic: 33
tags: []
---

## 1. What is it?
**Bytecode is the compact, low-level instruction sequence CPython produces from your source and executes on its virtual machine.**

```python
def add(a, b):
    return a + b
print(type(add.__code__.co_code).__name__)
print(len(add.__code__.co_code) > 0)
```

```text
bytes
True
```

---

## 2. Why does it exist?
It is the middle layer between readable source and the CPU, and it is what `.pyc` files store.

---

## 4. How does it work?
Bytecode is stored in `code.co_code` as raw bytes. It is an implementation detail of CPython and changes between versions (3.11 and 3.12 differ), so never depend on it for portability. Use the `dis` module to read it.
> ⚠️ **Watch out:** `.pyc` files are tied to a Python version; the version is part of their name.

---

## 8. Common mistakes
### Mistake 1: Shipping `.pyc` as portable
A `.pyc` made for 3.11 will not load in 3.12.

---

## 10. Related concepts
- Bytecode Instructions
- dis Module
- Code Objects

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
