---
title: "Generator Expressions"
type: python-concept
level: 3
topic: 16
tags: [generator-expressions]
---

## 1. What is it?

**A generator expression is like a list comprehension, but with round brackets. It produces items lazily, one at a time.**

```python
squares = (n * n for n in range(5))
print(next(squares), next(squares))
print(list(squares))
```

Output:

```text
0 1
[4, 9, 16]
```

---

## 2. Why does it exist?

It saves memory and can work with huge or infinite data, because items are made only when needed.

---

## 3. When should I use it?

Use it when you only loop once, or pass it to functions like `sum`, `max`, `any`, `all`, `join`.

---

## 4. How does it work?

```python
print(sum(n * n for n in range(1_000_000)))        # no list built
print(any(w.startswith("a") for w in ["bob", "ann"]))
print(", ".join(str(n) for n in range(5)))
```

When it is the only argument, you can omit the extra brackets.

### One use only

```python
g = (n for n in range(3))
print(list(g))       # [0, 1, 2]
print(list(g))       # []   (used up)
```

### Compare memory

```python
import sys
print(sys.getsizeof([n for n in range(10000)]))
print(sys.getsizeof((n for n in range(10000))))     # small, constant
```

### No len or indexing

```python
# len(g)  g[0]            # TypeError
```

### Late binding

Outer variables are read when items are produced, not when the expression is created.

---

## 5. Syntax and rules

```text
(expression for item in iterable if condition)
sum(expression for item in iterable)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Sum

```python
print(sum(n for n in range(10) if n % 2))
```

### Example 2: First match

```python
print(next(n for n in range(1, 100) if n % 7 == 0 and n % 5 == 0))
```

### Example 3: Chain

```python
nums = (n for n in range(10))
evens = (n for n in nums if n % 2 == 0)
print(list(evens))
```

### Example 4: Practice

Use a generator expression to find the longest line of a text without building a list.

---

## 8. Common mistakes

### Mistake 1: Using a generator twice.

### Mistake 2: Expecting `len()` or indexing.

### Mistake 3: Using `[ ]` when memory matters.

---

## 9. Edge cases

### 1. Exceptions occur during consumption.

### 2. Late binding of outer names.

### 3. Generator expressions are implemented as generators.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Lazy Evaluation | Concept |
| Generators (Level 06) | `yield` |
| List Comprehensions | Eager version |
| itertools | Tools for iterators |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write and use generator expressions.
- [ ] I know the one-pass rule.
