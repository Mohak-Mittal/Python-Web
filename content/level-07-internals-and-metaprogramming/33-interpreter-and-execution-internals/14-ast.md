---
title: "AST"
type: python-concept
level: 7
topic: 33
tags: []
---

## 1. What is it?
**An AST (abstract syntax tree) is the tree of objects representing the grammatical structure of your code after parsing.**

```python
import ast
tree = ast.parse("a + b * 2", mode="eval")
print(ast.dump(tree.body))
```

```text
BinOp(left=Name(id='a', ctx=Load()), op=Add(), right=BinOp(left=Name(id='b', ctx=Load()), op=Mult(), right=Constant(value=2)))
```

---

## 2. Why does it exist?
Tools like linters, formatters and refactoring helpers read the AST because it is easier to analyze than raw text.

---

## 4. How does it work?
Each construct is a node: `BinOp`, `Name`, `Constant`, `Call` and so on. Python compiles the tree, not the text. Operator precedence is already encoded in the nesting.
```python
import ast
n = ast.parse("f(1, x)").body[0].value
print(type(n).__name__, len(n.args))
```

```text
Call 2
```

---

## 7. My practical examples
### Example 4: Practice
Parse `"1 + 2 * 3"` in eval mode and print the type name of the root operator's right child.

---

## 8. Common mistakes
### Mistake 1: Mixing up the AST with bytecode
The AST is a source-level tree; bytecode is linear.

---

## 10. Related concepts
- ast Module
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
