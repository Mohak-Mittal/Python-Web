---
title: "Bytecode Instructions"
type: python-concept
level: 7
topic: 33
tags: []
---

## 1. What is it?
**A bytecode instruction is one small operation, an opcode with an optional argument, such as loading a variable or adding two values.**

```python
import dis
def f(x): return x + 1
for i in dis.get_instructions(f):
    if i.opname == "LOAD_FAST":
        print(i.opname, i.argval)
```

```text
LOAD_FAST x
```

---

## 2. Why does it exist?
These are the PVM's vocabulary. Reading them shows exactly what Python does for a line of code.

---

## 4. How does it work?
Common families: `LOAD_*` (push values), `STORE_*` (pop into names), `BINARY_OP`, `COMPARE_OP`, `POP_JUMP_IF_*` (branches), `CALL`, `RETURN_VALUE`. The exact set changes between versions, so treat names as informative, not stable API.

---

## 8. Common mistakes
### Mistake 1: Memorizing opcodes
They change every release; learn the ideas (stack machine) instead.

---

## 10. Related concepts
- Bytecode
- dis Module
- Python Virtual Machine

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
