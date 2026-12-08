---
title: "reduce()"
type: python-function
level: 3
topic: 15
tags: [reduce]
---

## 1. What is it?

**`reduce()` combines all items of an iterable into one value by applying a two-argument function repeatedly.**

```python
from functools import reduce

print(reduce(lambda a, b: a + b, [1, 2, 3, 4]))
```

Output:

```text
10
```

---

## 2. Why does it exist?

Totals, products, maximums and many other summaries are "fold" operations: combine items one by one.

---

## 3. When should I use it?

Use it when no built-in does the job (`sum`, `max`, `min`, `any`, `all` cover many). A loop may be clearer.

---

## 4. How does it work?

### How it works

`reduce(f, [a, b, c, d])` = `f(f(f(a, b), c), d)`

```text
reduce(add, [1, 2, 3, 4])
  ((1 + 2) + 3) + 4  = 10
```

### Initial value

```python
reduce(lambda a, b: a + b, [], 0)       # 0 (empty list OK with initial)
reduce(lambda a, b: a * b, [1, 2, 3], 10)   # 60
```

Without an initial value an empty iterable raises `TypeError`.

### Examples

```python
from functools import reduce
from operator import mul

print(reduce(mul, range(1, 6)))                      # 120
print(reduce(lambda a, b: a if a > b else b, [3, 9, 4]))   # 9
print(reduce(lambda acc, w: acc + len(w), ["a", "bb"], 0))  # 3
```

### Not a built-in in Python 3

It lives in `functools`.

---

## 5. Syntax and rules

```text
functools.reduce(function, iterable[, initial])
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Product

```python
from functools import reduce
print(reduce(lambda a, b: a * b, [2, 3, 4]))
```

### Example 2: Flatten

```python
print(reduce(lambda a, b: a + b, 1], [2, 3], [4))
```

### Example 3: Merge dicts

```python
dicts = [{"a": 1}, {"b": 2}]
print(reduce(lambda a, b: {**a, **b}, dicts, {}))
```

### Example 4: Practice

Use `reduce` to find the longest word in a list.

---

## 8. Common mistakes

### Mistake 1: Forgetting the import.

### Mistake 2: No initial value for possibly empty lists.

### Mistake 3: Using `reduce` when `sum` or `max` exists.

---

## 9. Edge cases

### 1. Left fold.

### 2. Hard to read when the function is complex.

### 3. Quadratic behaviour when concatenating lists.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| functools.reduce() | Module note |
| map() / filter() | Partners |
| sum() / max() | Built-in folds |
| Higher-Order Functions | Concept |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `reduce` with an initial value.
- [ ] I know simpler built-ins.
