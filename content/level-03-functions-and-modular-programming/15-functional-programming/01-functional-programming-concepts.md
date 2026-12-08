---
title: "Functional Programming Concepts"
type: python-concept
level: 3
topic: 15
tags: [functional-programming-concept]
---

## 1. What is it?

**Functional programming is a style where programs are built from functions that take inputs and return outputs, avoiding changing shared data.**

```python
nums = [1, 2, 3, 4]
result = sum(n * n for n in nums if n % 2 == 0)
print(result)
```

Output:

```text
20
```

---

## 2. Why does it exist?

Programs built from small, predictable functions are easier to test, reuse and reason about.

---

## 3. When should I use it?

Use functional ideas for data transformation, pipelines and code that should be easy to test. Python mixes functional, object-oriented and procedural styles.

---

## 4. How does it work?

### Main ideas

| Idea | Meaning |
|---|---|
| Pure functions | Same input gives same output, no side effects |
| Immutability | Do not change data; create new data |
| First-class functions | Functions are values |
| Higher-order functions | Functions that use functions |
| Declarative style | Say *what*, not *how* |

### Imperative vs functional

```python
# imperative
total = 0
for n in [1, 2, 3, 4]:
    if n % 2 == 0:
        total += n * n

# functional style
total = sum(n * n for n in [1, 2, 3, 4] if n % 2 == 0)
```

### Python's tools

`map`, `filter`, `functools.reduce`, `partial`, comprehensions, generator expressions, `itertools`, `lambda`, closures.

### Not purely functional

Python allows mutation, loops and classes. Use functional ideas where they help.

---

## 5. Syntax and rules

```text
pure functions + immutable data + composition
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Pipeline

```python
words = ["apple", "fig", "banana"]
print(sorted(map(str.upper, filter(lambda w: len(w) > 3, words))))
```

### Example 2: Same with comprehension

```python
print(sorted(w.upper() for w in words if len(w) > 3))
```

### Example 3: Compose

```python
from functools import reduce
print(reduce(lambda a, b: a * b, range(1, 6)))
```

### Example 4: Practice

Rewrite a loop that builds a list of squares of odd numbers in a functional style.

---

## 8. Common mistakes

### Mistake 1: Forcing functional style everywhere.

### Mistake 2: Unreadable one-liners.

### Mistake 3: Hidden side effects in lambdas.

---

## 9. Edge cases

### 1. Python has no tail-call optimisation.

### 2. Comprehensions are often clearer than `map`/`filter`.

### 3. Lazy iterators save memory.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Pure Functions | Core idea |
| Immutability | Safe data |
| Higher-Order Functions | Tools |
| Lazy Evaluation | Efficiency |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can describe functional programming.
- [ ] I can rewrite loops functionally.
