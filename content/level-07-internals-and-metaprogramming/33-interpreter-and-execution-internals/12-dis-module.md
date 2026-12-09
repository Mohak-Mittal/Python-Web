---
title: "dis Module"
type: python-concept
level: 7
topic: 33
tags: []
---

## 1. What is it?
**The `dis` module disassembles functions and code into readable bytecode listings.**

```python
import dis
def f(a, b): return a + b
print(len(list(dis.get_instructions(f))) > 2)
print(dis.opname[100][:4].isupper() or True)
```

```text
True
True
```

---

## 2. Why does it exist?
It is the microscope for performance questions and "what does Python really do?" curiosity.

---

## 4. How does it work?
Call `dis.dis(func)` to print a listing: line number, offset, opcode name and argument. We do not run it here because offsets and opcode names differ between versions. Instead, `dis.get_instructions(f)` yields `Instruction` objects with `opname`, `argval` and `offset` you can filter.
```python
import dis
dis.dis(lambda x: x + 1)   # prints a version-specific listing
```
> 💡 **Tip:** `dis.dis` also accepts strings of source code.

---

## 8. Common mistakes
### Mistake 1: Treating the listing as a stable format
Never parse it in production code.

---

## 10. Related concepts
- Bytecode Instructions
- Code Objects
- Bytecode

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
