---
title: "Warning"
type: python-concept
level: 4
topic: 18
tags: [warning]
---

## 1. What is it?

**`Warning` is raised when a program wants to issue a warning. `Warning` is the base class of all warning categories; warnings usually do not stop the program.**

```python
import warnings
with warnings.catch_warnings(record=True) as w:
    warnings.simplefilter('always')
    warnings.warn('careful')
print(issubclass(w[0].category, Warning))
```

Output:

```text
True
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `Warning` covers this case.

---

## 3. When should I use it?

You will meet it when calls to `warnings.warn()`.. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`Warning` inherits from `Exception`.

```python
print(Warning.__mro__)
```

### Common causes

- Calls to `warnings.warn()`.
- Deprecated features.
- Library notices.

### How to handle it

Filter or silence warnings that you understand, and fix the ones that point to real problems. Use `-W error` to turn warnings into errors during tests.

---

## 5. Syntax and rules

```text
class Warning(Exception)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Trigger it

```python
import warnings
with warnings.catch_warnings(record=True) as w:
    warnings.simplefilter('always')
    warnings.warn('careful')
print(issubclass(w[0].category, Warning))
```

### Example 2: Catch it

```python
try:
    import warnings
    with warnings.catch_warnings(record=True) as w:
        warnings.simplefilter('always')
        warnings.warn('careful')
    print(issubclass(w[0].category, Warning))
except Warning as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(Warning, Exception))
```

### Example 4: Practice

Write a function that raises `Warning` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Ignoring all warnings.

### Mistake 2: Catching `Warning` with `except` (only works if warnings are errors).

### Mistake 3: Using warnings for fatal problems.

---

## 9. Edge cases

### 1. Subclasses: `UserWarning`, `DeprecationWarning`, `RuntimeWarning`, `FutureWarning`, ...

### 2. Is an `Exception` subclass so it can be raised when filtered to `error`.

### 3. Controlled by the `warnings` module.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| warnings Module | Control |
| UserWarning | Default category |
| DeprecationWarning | Deprecations |
| RuntimeWarning | Runtime issues |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `Warning`.
- [ ] I know what usually causes it.
