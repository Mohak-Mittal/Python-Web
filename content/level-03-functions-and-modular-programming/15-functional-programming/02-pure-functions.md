---
title: "Pure Functions"
type: python-concept
level: 3
topic: 15
tags: [pure-functions]
---

## 1. What is it?

**A pure function always returns the same output for the same input and has no side effects.**

```python
def add(a, b):
    return a + b

print(add(2, 3), add(2, 3))
```

---

## 2. Why does it exist?

Pure functions are easy to test (no setup), safe to run in any order or in parallel, and easy to cache.

---

## 3. When should I use it?

Use pure functions for calculations, transformations and validation. Isolate impure code (I/O, randomness) at the edges.

---

## 4. How does it work?

### Two rules

1. **Deterministic:** depends only on its arguments.
2. **No side effects:** does not change anything outside (no printing, files, globals, mutating arguments).

```python
def total(prices, tax):          # pure
    return sum(prices) * (1 + tax)
```

### Impure versions

```python
import random
def roll():                      # depends on randomness
    return random.randint(1, 6)

count = 0
def inc():                       # changes global state
    global count
    count += 1

def add_item(lst, x):            # mutates its argument
    lst.append(x)
```

### Make it pure

```python
def add_item(lst, x):
    return lst + [x]             # returns a new list

def roll(rng):                   # pass the random generator in
    return rng.randint(1, 6)
```

### Benefits

Caching (`lru_cache`), testing, parallelism, reasoning.

---

## 5. Syntax and rules

```text
output = f(inputs)      # nothing else read or changed
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Pure

```python
def discount(price, pct):
    return price * (1 - pct / 100)
print(discount(200, 10))
```

### Example 2: Cache a pure function

```python
from functools import lru_cache
@lru_cache(maxsize=None)
def square(n):
    return n * n
print(square(12), square(12))
```

### Example 3: Pure update

```python
def with_score(d, name, score):
    return {**d, name: score}
print(with_score({"A": 1}, "B", 2))
```

### Example 4: Practice

Make an impure function pure by passing everything it needs as arguments.

---

## 8. Common mistakes

### Mistake 1: Reading globals or time inside a function.

### Mistake 2: Mutating arguments.

### Mistake 3: Printing inside calculations.

---

## 9. Edge cases

### 1. Reading constants is fine.

### 2. Exceptions are a side effect in strict theory.

### 3. Pure functions can be memoised safely.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Impure Functions | The opposite |
| Side Effects | What to avoid |
| Referential Transparency | Replace call by value |
| Immutability | Helps purity |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write pure functions.
- [ ] I can refactor impure functions.
