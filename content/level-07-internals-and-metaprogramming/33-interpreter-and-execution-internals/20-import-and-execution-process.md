---
title: "Import and Execution Process"
type: python-concept
level: 7
topic: 33
tags: []
---

## 1. What is it?
**Importing a module finds it, compiles it if needed, creates a module object and executes its code once, caching the result in `sys.modules`.**

```python
import sys, types
src = "print('running module body')\nvalue = 42"
m = types.ModuleType("demo_mod")
exec(src, m.__dict__)
sys.modules["demo_mod"] = m
import demo_mod
print(demo_mod.value)
import demo_mod
print("second import silent")
```

```text
running module body
42
second import silent
```

---

## 2. Why does it exist?
It explains why top-level code in a module runs only once and why circular imports can see half-built modules.

---

## 4. How does it work?
Steps: check `sys.modules`; ask finders on `sys.meta_path` for a spec; load (use cached `.pyc` when valid); run the module body in the new module's namespace. `if __name__ == "__main__":` works because the main script gets that name instead of its real one.

---

## 8. Common mistakes
### Mistake 1: Putting heavy work at module top level
It runs on every first import, slowing startup.

---

## 10. Related concepts
- Interpreter Startup
- Runtime
- Python Execution

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
