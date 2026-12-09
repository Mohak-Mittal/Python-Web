---
title: "ast"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`ast` parses Python source into a tree of nodes you can read, analyse or transform.**

```python
import ast
tree = ast.parse("x = 1 + 2 * 3")
print(ast.dump(tree.body[0].value)[:40])
print([type(n).__name__ for n in ast.walk(tree)][:5])
print(ast.literal_eval("[1, 2, {'a': (3, 4)}]"))
```

```text
BinOp(left=Constant(value=1), op=Add(), 
['Module', 'Assign', 'Name', 'BinOp', 'Store']
[1, 2, {'a': (3, 4)}]
```

---

## 2. Why does it exist?
Linters, formatters and code generators are built on it. `ast.literal_eval` safely evaluates literals from text, unlike `eval`.

---

## 4. How does it work?
Subclass `ast.NodeVisitor` to inspect nodes or `NodeTransformer` to change them; `ast.unparse` (3.9+) turns a tree back into code. `compile(tree, ...)` runs it.
> 💡 **Tip:** use `literal_eval` instead of `eval` for config values.

---

## 8. Common mistakes
### Mistake 1: Using `eval` to parse data
Use `ast.literal_eval`.

---

## 10. Related concepts
- ast Module
- compile()
- inspect

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
