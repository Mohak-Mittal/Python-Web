---
title: "Referential Transparency"
type: python-concept
level: 3
topic: 15
tags: [referential-transparency]
---

## 1. What is it?

**Referential transparency means an expression can be replaced by its value without changing the program's behaviour.**

```python
def square(x):
    return x * x

a = square(5) + square(5)
b = 25 + 25
print(a == b)
```

---

## 2. Why does it exist?

It lets you reason about code like algebra, refactor safely and cache results.

---

## 3. When should I use it?

Aim for it in calculation functions. It holds exactly when functions are pure.

---

## 4. How does it work?

### Referentially transparent

```python
len("abc")               # always 3; can be replaced by 3
```

### Not transparent

```python
import random
random.random()          # cannot be replaced by a fixed value

def next_id():
    global n
    n += 1
    return n            # value changes with each call
```

### Why it matters

- **Refactoring:** extract or inline an expression freely.
- **Caching:** safe to memoise.
- **Parallelism:** order does not matter.

```python
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)
```

### Test

If `f(x)` can be swapped for its result everywhere, `f` is transparent.

---

## 5. Syntax and rules

```text
expression  ==  its value (in every context)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Safe replacement

```python
def double(x): return x * 2
print(double(3) + double(3) == 6 + 6)
```

### Example 2: Not transparent

```python
import random
random.seed(1)
a = random.random()
b = random.random()
print(a == b)
```

### Example 3: Memoise

```python
from functools import lru_cache
@lru_cache(None)
def sq(n): return n * n
print(sq(9), sq.cache_info().hits >= 0)
```

### Example 4: Practice

Find which of five functions you wrote are referentially transparent.

---

## 8. Common mistakes

### Mistake 1: Caching impure functions.

### Mistake 2: Hidden inputs (globals, time).

### Mistake 3: Assuming all expressions are transparent.

---

## 9. Edge cases

### 1. Mutation breaks it.

### 2. Printing breaks it.

### 3. Memoisation assumes it.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Pure Functions | Equivalent idea |
| Side Effects | What breaks it |
| lru_cache | Caching |
| Immutability | Helps |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can test for referential transparency.
- [ ] I know why it enables caching.
