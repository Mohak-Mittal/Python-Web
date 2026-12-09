---
title: "Property-Based Testing Concepts"
type: python-concept
level: 10
topic: 42
tags: []
---

## 1. What is it?
**Property-based testing checks rules that must hold for many generated inputs, instead of a few hand-picked examples.**

```python
import random

def my_sort(xs): return sorted(xs)

random.seed(1)
for _ in range(200):
    xs = [random.randint(-50, 50) for _ in range(random.randint(0, 20))]
    out = my_sort(xs)
    assert len(out) == len(xs)                   # property 1: same length
    assert sorted(out) == out                    # property 2: ordered
    assert sorted(xs) == out                     # property 3: same items
print("200 random cases passed")
```

```text
200 random cases passed
```

---

## 2. Why does it exist?
Libraries such as **Hypothesis** generate inputs, hunt for failures, and shrink a failing case to the smallest example.

---

## 4. How does it work?
Good properties: round trips (`decode(encode(x)) == x`), idempotence (`f(f(x)) == f(x)`), invariants (length, ordering), and comparisons against a simpler slow version.
> 🧠 **Remember:** don't test examples; test rules.

---

## 8. Common mistakes
### Mistake 1: Properties that repeat the implementation
Test a different, simpler fact.

---

## 10. Related concepts
- Parametrized Testing Concepts
- Test Cases
- pytest

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
