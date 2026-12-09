---
title: "Assignment Expressions"
type: python-concept
level: 7
topic: 30
tags: []
---

## 1. What is it?
**An assignment expression (`name := value`, the walrus operator) assigns a value to a name inside a larger expression.**

```python
data = [3, 8, 12, 5]
if (n := len(data)) > 3:
    print(f"long list: {n} items")
print([y for x in data if (y := x * 2) > 10])
```

```text
long list: 4 items
[16, 24]
```

---

## 2. Why does it exist?
It saves you from computing something twice or from a separate line just to name it. Handy in `if`, `while` and comprehension filters.

---

## 4. How does it work?
Available since Python 3.8. Wrap it in parentheses when it is not the whole statement. In a comprehension the target leaks into the enclosing scope.
> 💡 **Tip:** `while (chunk := f.read(10)):` is the classic loop-and-test pattern.

---

## 7. My practical examples
### Example 4: Practice
Rewrite a loop that calls `len(s)` twice into one using `:=`.

---

## 8. Common mistakes
### Mistake 1: Using it as a bare statement
`x := 5` alone is a SyntaxError; write `(x := 5)` or just `x = 5`.

---

## 10. Related concepts
- Structural Pattern Matching
- Advanced Unpacking

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
