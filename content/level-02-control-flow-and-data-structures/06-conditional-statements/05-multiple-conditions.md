---
title: "Multiple Conditions"
type: python-concept
level: 2
topic: 6
tags: [multiple-conditions]
---

## 1. What is it?

**Multiple conditions mean combining several tests in one `if` using `and`, `or` and `not`.**

```python
age = 30
income = 50000
if age >= 21 and income >= 30000:
    print("Loan approved")
```

Output:

```text
Loan approved
```

---

## 2. Why does it exist?

Real rules depend on several facts at once. Combining tests keeps related logic together in one line.

---

## 3. When should I use it?

Use `and` when all tests must pass, `or` when any one is enough, and `not` to reverse a test.

---

## 4. How does it work?

### Meaning

| Operator | True when |
|---|---|
| `a and b` | both are true |
| `a or b` | at least one is true |
| `not a` | `a` is false |

### Precedence

`not` first, then `and`, then `or`. Use brackets for clarity:

```python
if (day == "Sat" or day == "Sun") and not is_holiday:
    print("Weekend, normal day")
```

### Short-circuit

Python stops as soon as the answer is known:

```python
if items and items[0] == "pen":
    print("First is pen")
```

If `items` is empty the second test never runs, avoiding an error.

### Easier alternatives

```python
if day in ("Sat", "Sun"):      # instead of several ==
    ...
if 18 <= age < 60:             # chained comparison
    ...
```

---

## 5. Syntax and rules

```text
if (a and b) or c:
if not (a or b):
if 1 <= x <= 10:
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Leap year

```python
year = 2024
if (year % 4 == 0 and year % 100 != 0) or year % 400 == 0:
    print("Leap year")
```

### Example 2: Valid password

```python
pw = "abc12345"
if len(pw) >= 8 and any(c.isdigit() for c in pw):
    print("Strong enough")
```

### Example 3: Membership

```python
colour = "red"
if colour in ("red", "green", "blue"):
    print("Primary colour")
```

### Example 4: Practice

Check if a number is divisible by 3 or 5 but not by both.

---

## 8. Common mistakes

### Mistake 1: `x == 1 or 2`

Always true. Write `x == 1 or x == 2` or `x in (1, 2)`.

### Mistake 2: Forgetting brackets

`and` binds tighter than `or`.

### Mistake 3: Very long conditions

Store parts in well-named variables.

---

## 9. Edge cases

### 1. `and`/`or` return operands

Not always `True`/`False`.

### 2. Chained comparisons

`1 < x < 10` is allowed.

### 3. `all()` and `any()`

Good for many conditions.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Logical Operators | and, or, not |
| Short-Circuit Evaluation | Early stop |
| Chained Comparisons | Range checks |
| Membership (in) | Replace many `or` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can combine conditions with brackets.
- [ ] I can use `in`, `any()` and `all()`.
