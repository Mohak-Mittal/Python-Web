---
title: "ast Module"
type: python-concept
level: 7
topic: 33
tags: []
---

## 1. What is it?
**The `ast` module parses source into trees, lets you walk or transform them, and can compile them back to runnable code.**

```python
import ast

class Names(ast.NodeVisitor):
    def __init__(self): self.found = []
    def visit_Name(self, node):
        self.found.append(node.id)

v = Names()
v.visit(ast.parse("total = price * qty"))
print(v.found)
```

```text
['total', 'price', 'qty']
```

---

## 2. Why does it exist?
It powers linters and codemods, and `ast.literal_eval` is the safe way to read Python literals.

---

## 4. How does it work?
Main tools: `ast.parse`, `ast.dump`, `ast.walk`, `NodeVisitor`, `NodeTransformer`, `ast.unparse` (3.9+), `ast.literal_eval`.
```python
import ast
print(ast.literal_eval("[1, 2, {'a': 3}]"))
print(ast.unparse(ast.parse("x=1+2")))
```

```text
[1, 2, {'a': 3}]
x = 1 + 2
```
> 💡 **Tip:** After transforming, call `ast.fix_missing_locations` before compiling.

---

## 8. Common mistakes
### Mistake 1: Using `eval` where `literal_eval` is enough
`eval` executes anything.

---

## 10. Related concepts
- AST
- Parsing
- compile()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
