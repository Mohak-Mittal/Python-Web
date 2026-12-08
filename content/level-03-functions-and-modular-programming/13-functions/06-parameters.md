---
title: "Parameters"
type: python-concept
level: 3
topic: 13
tags: [parameters]
---

## 1. What is it?

**Parameters are the names listed in a function's definition. They receive the values passed in a call.**

```python
def greet(name, greeting):      # name and greeting are parameters
    return greeting + ", " + name

print(greet("Asha", "Hello"))
```

---

## 2. Why does it exist?

Parameters make a function flexible: the same code works for different inputs.

---

## 3. When should I use it?

Add a parameter for every piece of data the function needs from outside.

---

## 4. How does it work?

### Kinds of parameters

| Kind | Example |
|---|---|
| Positional or keyword | `def f(a, b)` |
| With default | `def f(a, b=10)` |
| Positional-only | `def f(a, /)` |
| Keyword-only | `def f(*, a)` |
| Variable positional | `def f(*args)` |
| Variable keyword | `def f(**kwargs)` |

### Parameters are local variables

```python
def change(x):
    x = x + 1          # rebinding the local name only
    return x

n = 5
print(change(n), n)    # 6 5
```

### Parameter vs argument

- **Parameter:** the name in the `def` line.
- **Argument:** the value in the call.

### Count

```python
def f(a, b, c): ...
print(f.__code__.co_argcount)      # 3
```

---

## 5. Syntax and rules

```text
def f(a, b=1, *args, c, d=2, **kwargs):
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Two parameters

```python
def rect_area(w, h):
    return w * h
print(rect_area(3, 4))
```

### Example 2: Default parameter

```python
def power(x, n=2):
    return x ** n
print(power(5), power(2, 3))
```

### Example 3: Inspect

```python
import inspect
print(list(inspect.signature(power).parameters))
```

### Example 4: Practice

Write a function with four parameters of different kinds and call it in several ways.

---

## 8. Common mistakes

### Mistake 1: Mixing up parameter and argument.

### Mistake 2: Modifying a mutable parameter by accident.

### Mistake 3: Too many parameters

Group data in an object.

---

## 9. Edge cases

### 1. Parameter names are local.

### 2. Defaults are shared between calls.

### 3. Parameter order is checked by Python.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Arguments | Values passed |
| Default Arguments | Optional parameters |
| Parameter Ordering | Required order |
| *args / **kwargs | Flexible parameters |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can name and order parameters.
- [ ] I know parameters are local variables.
