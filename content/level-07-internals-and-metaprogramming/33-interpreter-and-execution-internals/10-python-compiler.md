---
title: "Python Compiler"
type: python-concept
level: 7
topic: 33
tags: []
---

## 1. What is it?
**The Python compiler is the stage that converts source code, via an AST and symbol tables, into bytecode code objects.**

```python
import ast
tree = ast.parse("y = 1 + 2")
code = compile(tree, "<ast>", "exec")
ns = {}
exec(code, ns)
print(ns["y"])
```

```text
3
```

---

## 2. Why does it exist?
It does the translation and also some optimizations, such as constant folding.

---

## 4. How does it work?
Stages: tokenize, parse to AST, build symbol tables, generate and optimize bytecode. Constant folding means `2 + 3` is computed at compile time.
```python
code = compile("x = 2 + 3", "<s>", "exec")
print(code.co_consts)
```

```text
(5, None)
```

---

## 8. Common mistakes
### Mistake 1: Assuming code is slow because it is "interpreted"
Much work is done once at compile time.

---

## 10. Related concepts
- Compilation
- AST
- Symbol Tables

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
