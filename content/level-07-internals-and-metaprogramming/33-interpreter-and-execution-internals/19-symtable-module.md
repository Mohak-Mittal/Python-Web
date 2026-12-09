---
title: "symtable Module"
type: python-concept
level: 7
topic: 33
tags: []
---

## 1. What is it?
**The `symtable` module lets you inspect the compiler's symbol tables, showing how each name in each scope is classified.**

```python
import symtable
src = "def f(a):\n    b = a\n    return b + g\n"
top = symtable.symtable(src, "<s>", "exec")
f = top.get_children()[0]
print(f.get_name(), sorted(f.get_identifiers()))
print(f.lookup("a").is_parameter(), f.lookup("g").is_global())
```

```text
f ['a', 'b', 'g']
True True
```

---

## 2. Why does it exist?
It reveals scope decisions without running code, useful for teaching and analysis tools.

---

## 4. How does it work?
Each `SymbolTable` has `get_children()`, `get_symbols()` and `lookup(name)`. A `Symbol` answers `is_local()`, `is_global()`, `is_free()`, `is_parameter()` and similar.

---

## 8. Common mistakes
### Mistake 1: Expecting runtime values
It only knows names and scopes, not what they hold.

---

## 10. Related concepts
- Symbol Tables
- AST
- Python Compiler

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
