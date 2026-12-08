---
title: "Positional Arguments"
type: python-concept
level: 3
topic: 13
tags: [positional-arguments]
---

## 1. What is it?

**Positional arguments are matched to parameters by their position (order) in the call.**

```python
def divide(a, b):
    return a / b

print(divide(10, 4))       # a=10, b=4
print(divide(4, 10))       # a=4, b=10
```

Output:

```text
2.5
0.4
```

---

## 2. Why does it exist?

It is the simplest way to pass data and keeps short calls short.

---

## 3. When should I use it?

Use positional arguments for functions with few, obvious parameters (`max(a, b)`, `pow(x, 2)`).

---

## 4. How does it work?

The first argument goes to the first parameter, the second to the second, and so on.

```python
def full_name(first, last):
    return first + " " + last

print(full_name("Asha", "Rao"))       # Asha Rao
print(full_name("Rao", "Asha"))       # Rao Asha (wrong order, no error!)
```

### Rules

- Positional arguments must come **before** keyword arguments in a call.
- You cannot skip a positional argument.
- Extra ones cause `TypeError`, unless `*args` collects them.

```python
def total(*numbers):
    return sum(numbers)

print(total(1, 2, 3, 4))
```

### Positional-only parameters

```python
def half(x, /):
    return x / 2

half(8)            # ok
# half(x=8)        # TypeError
```

---

## 5. Syntax and rules

```text
f(value1, value2, value3)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Order matters

```python
def sub(a, b):
    return a - b
print(sub(10, 3), sub(3, 10))
```

### Example 2: Unpack a list

```python
point = [3, 4]
def dist(x, y):
    return (x * x + y * y) ** 0.5
print(dist(*point))
```

### Example 3: Too many

```python
try:
    sub(1, 2, 3)
except TypeError as e:
    print(e)
```

### Example 4: Practice

Write `volume(l, w, h)` and call it with arguments in the correct order.

---

## 8. Common mistakes

### Mistake 1: Wrong order of arguments

No error but wrong result.

### Mistake 2: Too few or too many arguments.

### Mistake 3: Putting a positional after a keyword

`SyntaxError`.

---

## 9. Edge cases

### 1. `/` marks positional-only parameters.

### 2. `*args` collects extra positional arguments.

### 3. Unpacking with `*` supplies positional arguments.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Keyword Arguments | By name |
| Positional-Only Parameters | The `/` marker |
| *args | Extra positionals |
| Parameter Ordering | Rules |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can call functions positionally.
- [ ] I know the ordering rule.
