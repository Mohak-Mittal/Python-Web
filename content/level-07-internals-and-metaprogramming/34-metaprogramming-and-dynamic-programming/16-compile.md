---
title: "compile()"
type: python-function
level: 7
topic: 34
tags: []
---

## 1. What is it?
**`compile(source, filename, mode)` converts source text or an AST into a code object that `exec()` or `eval()` can run repeatedly.**

```python
code = compile("n * 2", "<expr>", "eval")
for n in (1, 2, 3):
    print(eval(code, {"n": n}))
```

```text
2
4
6
```

---

## 2. Why does it exist?
In metaprogramming it avoids re-parsing the same string, and it lets you attach a filename so tracebacks look sensible.

---

## 4. How does it work?
Modes are `"exec"`, `"eval"` and `"single"`. You can compile an AST you modified with `ast` tools, which is how some test frameworks rewrite assertions.
```python
import ast
tree = ast.parse("answer = 6 * 7")
ns = {}
exec(compile(tree, "<ast>", "exec"), ns)
print(ns["answer"])
```

```text
42
```

---

## 8. Common mistakes
### Mistake 1: Reusing a mode for the wrong kind of source
`"eval"` mode accepts only one expression.

---

## 10. Related concepts
- eval()
- exec()
- types Module

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
