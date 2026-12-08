---
title: "Lazy Evaluation"
type: python-concept
level: 3
topic: 15
tags: [lazy-evaluation]
---

## 1. What is it?

**Lazy evaluation means values are computed only when they are needed. Iterators and generators in Python are lazy.**

```python
squares = (n * n for n in range(10**9))     # nothing computed yet
print(next(squares), next(squares))
```

Output:

```text
0 1
```

---

## 2. Why does it exist?

It saves memory and time: you never build huge lists, and you can work with infinite sequences.

---

## 3. When should I use it?

Use lazy iteration for large data, streams, pipelines and "first match" searches.

---

## 4. How does it work?

### Lazy tools

```python
r = range(10**12)            # no list created
m = map(abs, [-1, -2])       # lazy
f = filter(None, [0, 1])     # lazy
g = (x for x in range(5))    # generator expression
```

### Generators

```python
def naturals():
    n = 0
    while True:
        yield n
        n += 1

from itertools import islice
print(list(islice(naturals(), 5)))      # [0, 1, 2, 3, 4]
```

### Stop early

```python
import itertools
data = (n for n in itertools.count(1) if n % 7 == 0)
print(next(data))                       # 7 (no extra work)
```

### One-time use

```python
g = (n for n in range(3))
print(list(g), list(g))      # [0, 1, 2] []
```

### Eager vs lazy

| Eager | Lazy |
|---|---|
| `[x for x in ...]` builds the list | `(x for x in ...)` builds on demand |
| `list(map(...))` | `map(...)` |

### Short-circuit

`any()` and `all()` stop at the first decisive item.

---

## 5. Syntax and rules

```text
(expr for x in it)      yield      map / filter / zip / range
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Big range

```python
print(sum(n for n in range(1_000_000)))
```

### Example 2: First match

```python
print(next(n for n in range(100) if n * n > 50))
```

### Example 3: Pipeline

```python
nums = (n for n in range(20))
evens = (n for n in nums if n % 2 == 0)
squares = (n * n for n in evens)
print(list(squares))
```

### Example 4: Practice

Read a large file line by line lazily and print the first line containing a word.

---

## 8. Common mistakes

### Mistake 1: Using a generator twice.

### Mistake 2: Converting to a list unnecessarily.

### Mistake 3: Expecting `len()` of a generator.

---

## 9. Edge cases

### 1. Exceptions are raised when items are consumed.

### 2. Late binding of outer variables in generator expressions.

### 3. Lazy objects hold references to their sources.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Generator Expressions | Lazy comprehensions |
| Generators | Level 06 |
| itertools | Lazy tools |
| map() / filter() | Lazy iterators |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can build lazy pipelines.
- [ ] I know the one-pass rule.
