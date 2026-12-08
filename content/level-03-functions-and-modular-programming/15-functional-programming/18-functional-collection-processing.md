---
title: "Functional Collection Processing"
type: python-concept
level: 3
topic: 15
tags: [functional-collection-processi]
---

## 1. What is it?

**Functional collection processing means transforming and summarising collections with `map`, `filter`, `reduce`, comprehensions and similar tools instead of manual loops.**

```python
orders = [("pen", 10, 2), ("book", 250, 1), ("bag", 600, 1)]
total = sum(price * qty for _, price, qty in orders if price > 50)
print(total)
```

Output:

```text
850
```

---

## 2. Why does it exist?

Pipelines read as a description of the result, with no temporary variables and loop counters.

---

## 3. When should I use it?

Use it for data cleaning, reports and aggregation, as long as the result stays readable.

---

## 4. How does it work?

### The pipeline pattern

```text
source -> filter -> transform -> aggregate
```

```python
words = ["apple", "fig", "Banana", "kiwi", "avocado"]

result = sorted(
    {w.lower() for w in words if len(w) > 3},
    key=len,
)
print(result)
```

### Grouping

```python
from itertools import groupby

people = [("A", 20), ("B", 20), ("C", 30)]
for age, grp in groupby(sorted(people, key=lambda p: p[1]), key=lambda p: p[1]):
    print(age, [n for n, _ in grp])
```

### Counting

```python
from collections import Counter
print(Counter("mississippi").most_common(2))
```

### Useful helpers

`sum`, `min`, `max`, `any`, `all`, `sorted`, `zip`, `enumerate`, `itertools.chain`, `itertools.islice`, `functools.reduce`.

### Readability rule

If a pipeline needs more than 3–4 steps or complex lambdas, name the steps with small functions or use loops.

---

## 5. Syntax and rules

```text
sum(f(x) for x in data if cond(x))
sorted(set(...), key=...)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Average of passing marks

```python
marks = [35, 60, 80, 45, 90]
passed = [m for m in marks if m >= 40]
print(sum(passed) / len(passed))
```

### Example 2: Word lengths

```python
print(dict(zip(["a", "bb"], map(len, ["a", "bb"]))))
```

### Example 3: Flatten and unique

```python
nested = 1, 2], [2, 3
print(sorted({x for row in nested for x in row}))
```

### Example 4: Practice

From a list of `(name, score)` tuples, print the names of the top three scorers.

---

## 8. Common mistakes

### Mistake 1: Long unreadable chains.

### Mistake 2: Lambdas with side effects.

### Mistake 3: Building intermediate lists unnecessarily.

---

## 9. Edge cases

### 1. Generator pipelines are memory-efficient.

### 2. `groupby` needs sorted input.

### 3. Comprehensions are usually clearer than `map`/`filter`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| map() / filter() / reduce() | Building blocks |
| List Comprehensions | Alternative |
| Lazy Evaluation | Efficiency |
| itertools / collections | Helpers |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can process collections functionally.
- [ ] I keep pipelines readable.
