---
title: "Code Objects"
type: python-concept
level: 7
topic: 33
tags: []
---

## 1. What is it?
**A code object is an immutable object holding a compiled chunk of code: bytecode plus constants, names and metadata.**

```python
def greet(name):
    msg = "hi " + name
    return msg

c = greet.__code__
print(c.co_name, c.co_argcount)
print(c.co_varnames)
print(c.co_consts)
```

```text
greet 1
('name', 'msg')
(None, 'hi ')
```

---

## 2. Why does it exist?
Every function, module and class body compiles to one. A function object wraps a code object plus its globals and defaults.

---

## 4. How does it work?
Useful attributes: `co_name`, `co_varnames` (locals), `co_names` (globals/attributes used), `co_consts`, `co_filename`, `co_firstlineno`. Code objects are read-only, but `code.replace(...)` makes a modified copy.
```python
def f(): return 1
g = f.__code__.replace(co_name="renamed")
print(g.co_name)
```

```text
renamed
```

---

## 8. Common mistakes
### Mistake 1: Trying to assign to `co_*` attributes
They are read-only; use `.replace()`.

---

## 10. Related concepts
- Bytecode
- Frames
- compile()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
