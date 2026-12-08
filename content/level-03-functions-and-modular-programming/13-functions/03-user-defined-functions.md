---
title: "User-Defined Functions"
type: python-concept
level: 3
topic: 13
tags: [user-defined-functions]
---

## 1. What is it?

**A user-defined function is a function you write yourself with `def`.**

```python
def bmi(weight_kg, height_m):
    return weight_kg / height_m ** 2

print(round(bmi(70, 1.75), 1))
```

Output:

```text
22.9
```

---

## 2. Why does it exist?

Your own program has its own rules and tasks. User-defined functions let you name and reuse them.

---

## 3. When should I use it?

Write one whenever a task repeats, a piece of code is long, or you want to test a piece of logic by itself.

---

## 4. How does it work?

Good functions:

1. Do **one** job.
2. Have a clear name (a verb): `calculate_tax`, `is_valid`.
3. Take what they need as parameters (not hidden global variables).
4. Return a result instead of printing it, when the result is useful.
5. Have a docstring.

```python
def is_even(n):
    """Return True if n is even."""
    return n % 2 == 0

def total_price(prices, tax=0.18):
    """Return the sum of prices with tax."""
    return sum(prices) * (1 + tax)

print(is_even(10), total_price([100, 200]))
```

### Print vs return

```python
def show(x):
    print(x * 2)         # shows it, returns None

def double(x):
    return x * 2         # gives the value back

y = double(4) + 1        # 9: only `return` can be used in calculations
```

---

## 5. Syntax and rules

```text
def name(param1, param2=default):
    """Docstring."""
    ...
    return result
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Percentage

```python
def percent(part, whole):
    return part / whole * 100

print(percent(45, 60))
```

### Example 2: Boolean helper

```python
def is_adult(age):
    return age >= 18

print(is_adult(20))
```

### Example 3: Several steps

```python
def stats(nums):
    return min(nums), max(nums), sum(nums) / len(nums)

print(stats([4, 8, 6]))
```

### Example 4: Practice

Write `is_prime(n)` and use it to list the primes below 30.

---

## 8. Common mistakes

### Mistake 1: Printing instead of returning

You cannot reuse the result.

### Mistake 2: Functions that do too much.

### Mistake 3: Changing global variables inside a function.

---

## 9. Edge cases

### 1. Functions can be defined inside other functions.

### 2. A function can return several values as a tuple.

### 3. A missing `return` gives `None`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Function Definition | Syntax |
| return Statement | Results |
| Docstrings | Documentation |
| Pure Functions | Clean design |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write clear user-defined functions.
- [ ] I return values instead of printing them.
