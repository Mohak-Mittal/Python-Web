---
title: "Default Arguments"
type: python-concept
level: 3
topic: 13
tags: [default-arguments]
---

## 1. What is it?

**A default argument gives a parameter a value to use when the caller does not provide one.**

```python
def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"

print(greet("Asha"))
print(greet("Ravi", "Namaste"))
```

Output:

```text
Hello, Asha!
Namaste, Ravi!
```

---

## 2. Why does it exist?

Many parameters are optional. Defaults keep common calls short.

---

## 3. When should I use it?

Use defaults for settings that usually have the same value. Required inputs should not have defaults.

---

## 4. How does it work?

### Rules

- Parameters with defaults must come **after** those without (except keyword-only).
- Defaults are evaluated **once**, when `def` runs, not at each call.

### The mutable default trap

```python
def add(item, bucket=[]):
    bucket.append(item)
    return bucket

print(add(1))       # [1]
print(add(2))       # [1, 2]   (same list reused!)
```

### The fix: use `None`

```python
def add(item, bucket=None):
    if bucket is None:
        bucket = []
    bucket.append(item)
    return bucket
```

### Another trap: time

```python
import time
def stamp(t=time.time()):   # evaluated once at definition!
    return t
```

Use `t=None` then `t = time.time()` inside.

### See defaults

```python
print(add.__defaults__)
```

---

## 5. Syntax and rules

```text
def f(required, optional=default_value):
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Discount

```python
def price(amount, discount=0.0):
    return amount * (1 - discount)
print(price(100), price(100, 0.1))
```

### Example 2: Safe list default

```python
def collect(x, lst=None):
    lst = [] if lst is None else lst
    lst.append(x)
    return lst
print(collect(1), collect(2))
```

### Example 3: Inspect

```python
print(price.__defaults__)
```

### Example 4: Practice

Show the mutable-default bug, then fix it.

---

## 8. Common mistakes

### Mistake 1: Mutable defaults (`[]`, `{}`)

Shared between calls.

### Mistake 2: Non-default after default

`SyntaxError`.

### Mistake 3: Expecting the default to be re-evaluated each call.

---

## 9. Edge cases

### 1. Defaults are stored in `__defaults__`.

### 2. Immutable defaults (numbers, strings, `None`, tuples) are safe.

### 3. Defaults can refer to earlier names at definition time only.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Parameter Ordering | Where defaults go |
| Mutable Data Types | The trap |
| Required Arguments | No default |
| Function Objects | Where defaults live |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write defaults safely.
- [ ] I know the mutable default trap.
