---
title: "Type Inference"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**Type inference is a checker working out types from your code, so you don't have to annotate everything.**

```python
x = 3            # inferred int
names = ["a"]    # inferred list[str]
total = x * 2.5  # inferred float
print(type(x).__name__, type(names).__name__, type(total).__name__)
```

```text
int list float
```

---

## 2. Why does it exist?
Annotate function signatures and let local variables be inferred. This gives safety with less noise.

---

## 4. How does it work?
Empty containers need help: `items = []` has no known element type, so write `items: list[int] = []`. Tools like `reveal_type(x)` show what the checker inferred.
> 💡 **Tip:** annotate public APIs; trust inference inside function bodies.

---

## 8. Common mistakes
### Mistake 1: Leaving empty containers unannotated
The checker may infer `list[Any]` or complain.

---

## 10. Related concepts
- Static Type Checking
- Variable Annotations
- Any

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
