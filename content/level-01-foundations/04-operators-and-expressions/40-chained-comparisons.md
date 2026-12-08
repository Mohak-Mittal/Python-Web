---
title: "Chained Comparisons"
type: python-concept
level: 1
topic: 4
tags: [chained-comparisons]
---

## 1. What is it?

**Chained comparisons let you write several comparisons in one expression, like in maths: `1 < x < 10`.**

```python
x = 5
print(1 < x < 10)         # True
```

It means `1 < x and x < 10`, but `x` is evaluated only once.

---

## 2. Why does it exist?

It matches how we write ranges in maths and is cleaner than repeating the variable.

---

## 3. When should I use it?

Use it for range checks and ordered comparisons.

---

## 4. How does it work?

### Range checks

```python
age = 25
print(18 <= age < 65)       # True
```

### Many links

```python
a, b, c, d = 1, 2, 3, 4
print(a < b < c < d)        # True
print(a < b > c)            # False (b > c is False)
```

### Mixed operators

```python
x = 3
print(1 < x == 3 < 10)      # True
```

Each neighbouring pair is checked; all must be true.

### Equality chain

```python
a = b = 5
print(a == b == 5)          # True
```

### Evaluated once

```python
def get():
    print("called")
    return 5

print(1 < get() < 10)       # prints "called" once
```

### Short-circuit

If the first comparison is false, the rest are not evaluated.

### Clarity

Avoid confusing chains such as `a < b != c`. Prefer clear code.

---

## 5. Syntax and rules

```text
a < b < c
a <= b < c
a == b == c
```

Any comparison operators can be chained, including `in`, `is`.

---

## 6. Parameters and return values

Returns `bool`.

---

## 7. My practical examples

### Example 1: Valid month

```python
month = 7
print(1 <= month <= 12)
```

### Example 2: Grade bands

```python
marks = 82
if 90 <= marks <= 100:
    print("A")
elif 75 <= marks < 90:
    print("B")
else:
    print("C")
```

### Example 3: All equal

```python
a, b, c = 4, 4, 4
print(a == b == c)
```

### Example 4: Practice

Check that three sides can form a triangle in one chained-comparison style, such as `abs(a - b) < c < a + b`.

---

## 8. Common mistakes

### Mistake 1: Writing `1 < x and < 10`

Invalid. Use `1 < x < 10`.

### Mistake 2: Thinking `a < b > c` compares `a` and `c`

It does not.

### Mistake 3: Overusing complex chains

Hard to read.

---

## 9. Edge cases

### 1. `x == y in z` is a chain

Means `x == y and y in z`.

### 2. Does not mean grouping

`1 < 2 < 3` is not `(1 < 2) < 3`.

### 3. `False == False in [False]` is `True`

A famous puzzle.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Comparison Operators | Building blocks |
| Short-Circuit Evaluation | Stops early |
| Logical Operators | Equivalent `and` form |
| Range checks | Main use |
| Operator Precedence | All comparisons share one level |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write range checks with chaining.
- [ ] I understand it equals `and` of pairs.
- [ ] I avoid confusing chains.
