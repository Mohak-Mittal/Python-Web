---
title: "ZeroDivisionError"
type: python-concept
level: 4
topic: 18
tags: [zerodivisionerror]
---

## 1. What is it?

**`ZeroDivisionError` is raised when you divide or take a modulo by zero (`/`, `//`, `%`, `divmod`, `pow(0, -1)`).**

```python
try:
    print(10 / 0)
except ZeroDivisionError as e:
    print(e)
```

Output:

```text
division by zero
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `ZeroDivisionError` covers this case.

---

## 3. When should I use it?

You will meet it when `x / 0`, `x // 0`, `x % 0`.. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`ZeroDivisionError` inherits from `ArithmeticError`.

```python
print(ZeroDivisionError.__mro__)
```

### Common causes

- `x / 0`, `x // 0`, `x % 0`.
- `0 ** -1` or `pow(0, -1)`.
- Averages of empty lists (`sum(l) / len(l)`).

### How to handle it

Check the divisor first or catch the error and return a default.

```python
def safe_div(a, b):
    return a / b if b != 0 else None
```

---

## 5. Syntax and rules

```text
class ZeroDivisionError(ArithmeticError)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Trigger it

```python
try:
    print(10 / 0)
except ZeroDivisionError as e:
    print(e)
```

### Example 2: Catch it

```python
try:
    try:
        print(10 / 0)
    except ZeroDivisionError as e:
        print(e)
except ZeroDivisionError as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(ZeroDivisionError, ArithmeticError))
```

### Example 4: Practice

Write a function that raises `ZeroDivisionError` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Dividing before checking for zero.

### Mistake 2: Float division by `0.0` also raises (unlike some languages).

### Mistake 3: Averages of empty collections.

---

## 9. Edge cases

### 1. `0.0 / 0.0` raises `ZeroDivisionError` in Python (no NaN).

### 2. `float('inf')` and `float('nan')` do not raise.

### 3. `numpy` returns `inf`/`nan` with a warning instead.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| ArithmeticError | Parent |
| if checks | Prevent it |
| statistics.mean | Raises `StatisticsError` for empty data |
| Floating-point | Level 01 |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `ZeroDivisionError`.
- [ ] I know what usually causes it.
