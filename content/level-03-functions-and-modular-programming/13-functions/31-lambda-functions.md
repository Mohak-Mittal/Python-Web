---
title: "Lambda Functions"
type: python-concept
level: 3
topic: 13
tags: [lambda-functions]
---

## 1. What is it?

**A lambda is a small anonymous function written as a single expression: `lambda parameters: expression`.**

```python
square = lambda x: x * x
print(square(6))
print((lambda a, b: a + b)(2, 3))
```

Output:

```text
36
5
```

---

## 2. Why does it exist?

For very short functions used once (a sort key, a callback) a full `def` is too heavy.

---

## 3. When should I use it?

Use lambdas for tiny functions passed to `sorted`, `map`, `filter`, `max`, buttons and callbacks. Use `def` for anything longer or reused.

---

## 4. How does it work?

```python
nums = [3, -1, -7, 2]
print(sorted(nums, key=lambda n: abs(n)))        # [-1, 2, 3, -7]
print(list(map(lambda n: n * 2, nums)))
print(list(filter(lambda n: n > 0, nums)))
```

### Limits

- Only **one expression** (no statements, no assignments).
- The result is returned automatically.
- No annotations or docstrings.

### Conditional inside

```python
sign = lambda x: "neg" if x < 0 else "pos"
```

### Default arguments fix loop trap

```python
fs = [lambda i=i: i * 2 for i in range(3)]
print([f() for f in fs])          # [0, 2, 4]
```

### Style

PEP 8: do not assign a lambda to a name; use `def` instead.

```python
def square(x): return x * x       # preferred
```

---

## 5. Syntax and rules

```text
lambda params: expression
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Sort by second item

```python
pairs = [(1, "b"), (2, "a")]
print(sorted(pairs, key=lambda p: p[1]))
```

### Example 2: Max by length

```python
print(max(["a", "ccc", "bb"], key=lambda s: len(s)))
```

### Example 3: Callback table

```python
ops = {"add": lambda a, b: a + b}
print(ops["add"](1, 2))
```

### Example 4: Practice

Sort a list of dictionaries by a key using a lambda.

---

## 8. Common mistakes

### Mistake 1: Trying to use statements inside a lambda.

### Mistake 2: Complex lambdas

Use `def`.

### Mistake 3: Late binding in loops.

---

## 9. Edge cases

### 1. Lambdas appear as `<lambda>` in tracebacks.

### 2. They can capture outer variables.

### 3. They are normal function objects.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Functions as Arguments | Where lambdas shine |
| Late Binding | Loop trap |
| map() / filter() | Common use |
| Function Objects | Same type as `def` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write short lambdas.
- [ ] I know their limits.
