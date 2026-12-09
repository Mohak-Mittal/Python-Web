---
title: "random"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`random` generates pseudo-random numbers and makes random choices.**

```python
import random
random.seed(42)
print(random.randint(1, 6), random.random() < 1, random.choice("abc"))
xs = [1, 2, 3, 4]
random.shuffle(xs)
print(len(random.sample(xs, 2)), sorted(xs))
rng = random.Random(7)
print(rng.randint(1, 100) == random.Random(7).randint(1, 100))
```

```text
6 True c
2 [1, 2, 3, 4]
True
```

---

## 2. Why does it exist?
Fine for games, simulations and shuffling. Setting a seed makes results repeatable, which is great for tests.

---

## 4. How does it work?
`randint(a, b)` includes both ends, `randrange` excludes the end, `choices` samples with replacement, `sample` without.
> ⚠️ **Watch out:** it is not secure; use `secrets` for passwords and tokens.

---

## 8. Common mistakes
### Mistake 1: Using `random` for security
Predictable output is a vulnerability.

---

## 10. Related concepts
- secrets
- statistics
- itertools

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
