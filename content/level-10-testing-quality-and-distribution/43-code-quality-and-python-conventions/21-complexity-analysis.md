---
title: "Complexity Analysis"
type: python-concept
level: 10
topic: 43
tags: []
---

## 1. What is it?
**Complexity analysis measures how tangled code is, for example with cyclomatic complexity: the number of independent paths through a function.**

```python
import ast
src = '''
def f(x):
    if x > 0:
        for i in range(x):
            if i % 2 == 0 and i > 2:
                print(i)
    elif x < 0:
        return -1
    return 0
'''
tree = ast.parse(src)
branches = sum(isinstance(n, (ast.If, ast.For, ast.While, ast.BoolOp, ast.ExceptHandler)) for n in ast.walk(tree))
print("approx complexity:", 1 + branches)
```

```text
approx complexity: 6
```

---

## 2. Why does it exist?
Each `if`, loop, `and`/`or` and `except` adds a path, and each path needs a test. A common rule: keep function complexity below about 10.

---

## 4. How does it work?
Tools: `radon cc`, `flake8 --max-complexity 10`, `ruff` rule C901, `mccabe`. High complexity marks candidates for splitting.
> 💡 **Tip:** early returns often cut complexity.

---

## 8. Common mistakes
### Mistake 1: Ignoring one 200-line function
That's where bugs hide.

---

## 10. Related concepts
- Static Analysis
- Refactoring
- Code Maintainability

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
