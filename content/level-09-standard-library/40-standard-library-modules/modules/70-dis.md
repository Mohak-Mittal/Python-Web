---
title: "dis"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`dis` shows the bytecode instructions Python generates for a function.**

```python
import dis
def add(a, b):
    return a + b
ops = [i.opname for i in dis.get_instructions(add)]
print("BINARY_OP" in ops or "BINARY_ADD" in ops, "RETURN_VALUE" in ops)
```

```text
True True
```
```python
dis.dis(add)   # prints the full listing
```

---

## 2. Why does it exist?
It helps you understand what Python really does, and why one form is faster than another. Output differs between Python versions.

---

## 4. How does it work?
Common ops: `LOAD_FAST`, `LOAD_CONST`, `BINARY_OP`, `CALL`, `RETURN_VALUE`. `dis.dis(code, adaptive=True)` shows specialised instructions in 3.11+.
> ⚠️ **Watch out:** bytecode is a CPython implementation detail.

---

## 8. Common mistakes
### Mistake 1: Relying on bytecode details in real code
They change from release to release.

---

## 10. Related concepts
- Bytecode
- inspect
- ast

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
