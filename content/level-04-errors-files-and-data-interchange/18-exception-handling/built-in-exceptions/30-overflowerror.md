---
title: "OverflowError"
type: python-concept
level: 4
topic: 18
tags: [overflowerror]
---

## 1. What is it?

**`OverflowError` is raised when a numeric result is too large to be represented, mostly in floating-point or C-level conversions.**

```python
import math
try:
    math.exp(1000)
except OverflowError as e:
    print(e)
```

Output:

```text
math range error
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `OverflowError` covers this case.

---

## 3. When should I use it?

You will meet it when `math.exp(1000)`.. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`OverflowError` inherits from `ArithmeticError`.

```python
print(OverflowError.__mro__)
```

### Common causes

- `math.exp(1000)`.
- Converting a huge `int` to `float`.
- `2.0 ** 10000`.

### How to handle it

Catch it and use a different representation (such as `decimal` or logarithms), or limit inputs.

```python
try:
    float(10**400)
except OverflowError:
    print('too big for float')
```

---

## 5. Syntax and rules

```text
class OverflowError(ArithmeticError)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Trigger it

```python
import math
try:
    math.exp(1000)
except OverflowError as e:
    print(e)
```

### Example 2: Catch it

```python
try:
    import math
    try:
        math.exp(1000)
    except OverflowError as e:
        print(e)
except OverflowError as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(OverflowError, ArithmeticError))
```

### Example 4: Practice

Write a function that raises `OverflowError` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Believing Python `int` can overflow (it cannot).

### Mistake 2: Ignoring huge exponents.

### Mistake 3: Mixing `int` and `float` without care.

---

## 9. Edge cases

### 1. Python integers have unlimited size.

### 2. `float` overflow in simple arithmetic gives `inf` (`1e308 * 10`), not an error.

### 3. `math` functions raise `OverflowError` where C would overflow.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| ArithmeticError | Parent |
| decimal | Larger precision |
| int / float | Numeric types |
| math module | Where it appears |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `OverflowError`.
- [ ] I know what usually causes it.
