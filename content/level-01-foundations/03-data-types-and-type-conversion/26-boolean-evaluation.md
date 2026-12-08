---
title: "Boolean Evaluation"
type: python-concept
level: 1
topic: 3
tags: [boolean-evaluation]
---

## 1. What is it?

**Boolean evaluation is the process Python follows to turn any value into `True` or `False` when a condition needs it.**

It happens in:

- `if`, `elif`, `while`
- `and`, `or`, `not`
- `bool(x)`
- Conditional expressions (`a if cond else b`)
- Comprehension filters

```python
if "text":
    print("evaluated as True")
```

---

## 2. Why does it exist?

Python lets any object take part in conditions. The rules must be clear so that everyone gets the same result.

---

## 3. When should I use it?

Understand boolean evaluation when:

- Writing conditions with `and` / `or`.
- Building your own classes that should behave like containers.
- Debugging surprising `if` results.

---

## 4. How does it work?

### The decision steps

```text
Is the value True/False?     -> use it
Is it None?                   -> False
Does the class define __bool__? -> use that result
Does the class define __len__?  -> False when 0, else True
Otherwise                       -> True
```

### `and` and `or` return values, not just booleans

```python
print(0 or "default")        # default
print("a" and "b")           # b
print("" and "b")            # '' (the first falsy value)
print([] or None)            # None
```

Rules:

- `x or y` → `x` if `x` is truthy, otherwise `y`.
- `x and y` → `x` if `x` is falsy, otherwise `y`.

### `not` always gives a real bool

```python
print(not [])       # True
print(not "hi")     # False
```

### Chained example

```python
name = ""
age = 0
label = name or str(age) or "unknown"
print(label)
```

Output:

```text
0
```

`name` is falsy, `str(age)` is `"0"` which is truthy (a non-empty string), so it is chosen.

### Custom truth value

```python
class Temperature:
    def __init__(self, degrees):
        self.degrees = degrees

    def __bool__(self):
        return self.degrees != 0

print(bool(Temperature(0)))
print(bool(Temperature(20)))
```

---

## 5. Syntax and rules

```python
bool(x)
x and y
x or y
not x
a if condition else b
```

Rules:

1. `and` / `or` return one of their operands.
2. `not` returns `True` or `False`.
3. Evaluation stops as soon as the result is known (short-circuit).

---

## 6. Parameters and return values

`bool(x)` → `True` or `False`.

---

## 7. My practical examples

### Example 1: Default values

```python
config = {}
port = config.get("port") or 8080
print(port)
```

### Example 2: Pick the first available

```python
a, b, c = "", None, "found"
print(a or b or c)
```

Output:

```text
found
```

### Example 3: Guard before using

```python
user = None
name = user and user.get("name")
print(name)
```

Output:

```text
None
```

### Example 4: Practice

Predict then check: `bool(0.0)`, `0 or 5`, `3 and 0`, `"" or []`, `not None`.

---

## 8. Common mistakes

### Mistake 1: Expecting `or` to return `True`

`0 or 5` returns `5`.

### Mistake 2: Overusing `or` for defaults

A legitimate `0` or `""` will be replaced.

### Mistake 3: Forgetting short-circuit

In `x and f()`, `f()` does not run when `x` is falsy.

---

## 9. Edge cases

### 1. Comparison chaining

`1 < x < 5` is two comparisons joined by `and`.

### 2. `any()` and `all()` follow the same rules

`all([])` is `True` and `any([])` is `False`.

### 3. `__bool__` must return a bool

Returning `1` raises `TypeError`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Truthy Values | Evaluate to True |
| Falsy Values | Evaluate to False |
| Short-Circuit Evaluation | Stops early |
| Logical Operators | and, or, not |
| __bool__ / __len__ | Hooks for custom classes |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain the evaluation steps.
- [ ] I can predict `and` / `or` results.
- [ ] I can write `__bool__` or `__len__` for my class.
