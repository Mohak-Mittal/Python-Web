---
title: "Subtraction Operator (-)"
type: python-operator
level: 1
topic: 4
tags: [subtraction-operator]
---

## 1. What is it?

**The `-` operator subtracts one number from another, or changes the sign of a number.**

```python
print(10 - 3)    # 7
print(-5)        # -5
```

It is the only arithmetic operator that has both a binary and a unary form (plus `+`).

---

## 2. Why does it exist?

Finding differences (age, change, distance, time left) is a core calculation.

---

## 3. When should I use it?

Use it for differences, reversing a sign, and set difference (`{1,2,3} - {2}`).

---

## 4. How does it work?

### Numbers

```python
print(10 - 4)         # 6
print(5 - 7)          # -2
print(2.5 - 1)        # 1.5
```

### Unary minus

```python
x = 8
print(-x)             # -8
print(-(-x))          # 8
```

### Sets

```python
print({1, 2, 3} - {2})     # {1, 3}
```

### Dates

```python
from datetime import date

print(date(2025, 12, 25) - date(2025, 12, 1))
```

Output:

```text
24 days, 0:00:00
```

### Not for text or lists

```python
"abc" - "a"       # TypeError
```

---

## 5. Syntax and rules

```text
a - b
-a
```

---

## 6. Parameters and return values

Returns a new value. For dates it returns a `timedelta`.

---

## 7. My practical examples

### Example 1: Change due

```python
paid = 500
price = 372
print(paid - price)
```

### Example 2: Age

```python
print(2026 - 2004)
```

### Example 3: Difference between lists using sets

```python
a = [1, 2, 3, 4]
b = [2, 4]
print(list(set(a) - set(b)))
```

### Example 4: Practice

Compute how many days remain until your next birthday using `datetime`.

---

## 8. Common mistakes

### Mistake 1: Using it on strings or lists

Not supported. Use `.replace()` or comprehensions.

### Mistake 2: Mixing up `a - b` and `b - a`

The order matters.

### Mistake 3: Float precision

`1.1 - 1.0` is `0.10000000000000009`.

---

## 9. Edge cases

### 1. `-2 ** 2` is `-4`

Power binds tighter than unary minus.

### 2. `--5` is `5`

Two unary minuses cancel.

### 3. Negative zero

`-0.0` exists for floats.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Arithmetic Operators | The group |
| Unary Operators | `-x` |
| set difference | `a - b` |
| timedelta | Result of date subtraction |
| __sub__ | Special method |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use binary and unary minus.
- [ ] I can subtract sets and dates.
- [ ] I know the `-2 ** 2` precedence rule.
