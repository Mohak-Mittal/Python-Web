---
title: "Lambda"
type: python-concept
level: 3
topic: 15
tags: [lambda]
---

## 1. What is it?

**Lambda creates a small anonymous function from a single expression, often used with `map`, `filter` and `sorted`.**

```python
double = lambda x: x * 2
print(list(map(lambda x: x + 1, [1, 2, 3])))
```

Output:

```text
[2, 3, 4]
```

---

## 2. Why does it exist?

In functional style you often pass tiny functions that do not deserve a name.

---

## 3. When should I use it?

Use lambdas for short, throw-away functions. Use `def` for anything longer, reused or needing a docstring.

---

## 4. How does it work?

```python
pairs = [(1, "b"), (2, "a")]
print(sorted(pairs, key=lambda p: p[1]))
print(list(filter(lambda n: n % 2 == 0, range(6))))
from functools import reduce
print(reduce(lambda a, b: a + b, [1, 2, 3, 4]))
```

### Rules

- One expression only.
- Returns its value automatically.
- Can use outer variables (closure).
- Appears as `<lambda>` in tracebacks.

### Conditional

```python
sign = lambda n: -1 if n < 0 else (1 if n > 0 else 0)
```

### Alternatives

`operator.itemgetter`, `operator.attrgetter`, `operator.add`:

```python
from operator import itemgetter
print(sorted(pairs, key=itemgetter(1)))
```

### PEP 8

Do not bind a lambda to a name; write `def`.

---

## 5. Syntax and rules

```text
lambda parameters: expression
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Sort

```python
words = ["pear", "fig", "banana"]
print(sorted(words, key=lambda w: len(w)))
```

### Example 2: Filter

```python
print([n for n in range(10) if (lambda x: x % 3 == 0)(n)])
```

### Example 3: Operator module

```python
from operator import mul
from functools import reduce
print(reduce(mul, range(1, 6)))
```

### Example 4: Practice

Sort a list of dictionaries by two keys using a lambda returning a tuple.

---

## 8. Common mistakes

### Mistake 1: Statements in lambdas.

### Mistake 2: Complicated lambdas.

### Mistake 3: Late binding in loops.

---

## 9. Edge cases

### 1. Lambdas can capture variables late.

### 2. `operator` functions are faster.

### 3. Tracebacks show `<lambda>`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Lambda Functions (Level 03 Functions) | Full details |
| map() / filter() | Typical partners |
| operator module | Named alternatives |
| Late Binding | Trap |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use lambdas with HOFs.
- [ ] I know the `operator` module.
