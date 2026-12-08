---
title: "Generator Expressions"
type: python-concept
level: 6
topic: 26
tags: []
---

## 1. What is it?
**A generator expression is a list-comprehension-style one-liner in parentheses that produces values lazily.**

```python
squares = (n * n for n in range(5))
print(next(squares), sum(squares))
```

```text
0 30
```

---

## 2. Why does it exist?
It keeps the brevity of a comprehension without building a whole list, ideal for feeding `sum`, `max`, `any` and friends.

---

## 4. How does it work?
```python
print(sum(n for n in range(1, 101) if n % 3 == 0))
print(any(w.startswith("p") for w in ["java", "python"]))
```

```text
1683
True
```
When a generator expression is the only argument, the extra parentheses can be dropped.
> 💡 **Tip:** use `[...]` if you need a list or to loop twice; use `(...)` for one pass over big data.

---

## 8. Common mistakes
### Mistake 1: Trying to index or `len()` it
Generators don't support either. Convert to a list first.

---

## 10. Related concepts
- List Comprehensions
- Lazy Generation
- Generator Memory Efficiency

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
