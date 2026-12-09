---
title: "Symbol Tables"
type: python-concept
level: 7
topic: 33
tags: []
---

## 1. What is it?
**A symbol table records, for each scope, which names are local, global, free (from an enclosing function) or parameters.**

```python
def outer():
    x = 1
    def inner():
        return x
    return inner
c = outer.__code__
print(c.co_cellvars)
print(outer().__code__.co_freevars)
```

```text
('x',)
('x',)
```

---

## 2. Why does it exist?
The compiler needs it to choose the right instruction for each name (fast local, global or closure cell).

---

## 4. How does it work?
Name classification is decided at compile time: assigning anywhere in a function makes the name local throughout it. That is why this fails:
```python
x = 1
def f():
    print(x)
    x = 2
try:
    f()
except UnboundLocalError as e:
    print(type(e).__name__)
```

```text
UnboundLocalError
```

---

## 8. Common mistakes
### Mistake 1: Expecting names to be resolved at call time
Locality is fixed when the function is compiled.

---

## 10. Related concepts
- symtable Module
- Parsing
- Python Compiler

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
