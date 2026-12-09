---
title: "Python Virtual Machine"
type: python-concept
level: 7
topic: 33
tags: []
---

## 1. What is it?
**The Python virtual machine (PVM) is the loop inside CPython that reads bytecode instructions one by one and carries them out.**

```python
import dis
def f(a): return a * 2
ops = [i.opname for i in dis.get_instructions(f)]
print("LOAD_FAST" in ops)
print("RESUME" in ops)
```

```text
True
True
```

---

## 2. Why does it exist?
It is the actual "interpreter": a stack machine that pushes values, applies operations and pops results.

---

## 4. How does it work?
The core is a big loop (the "eval loop") in C that fetches an instruction, dispatches on its opcode and updates the frame's value stack. Since 3.11 it also has a specializing adaptive interpreter that rewrites hot instructions into faster variants.
> 🧠 **Remember:** The PVM is software; bytecode is its machine language.

---

## 8. Common mistakes
### Mistake 1: Confusing the PVM with the OS
It is a normal program that runs inside a process.

---

## 10. Related concepts
- Bytecode Instructions
- CPython Architecture
- Call Stack

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
