---
title: "UserWarning"
type: python-concept
level: 4
topic: 18
tags: [userwarning]
---

## 1. What is it?

**`UserWarning` is raised when your own code (or a library) calls `warnings.warn("message")` without choosing a category. It is the default category.**

```python
import warnings
with warnings.catch_warnings(record=True) as w:
    warnings.simplefilter('always')
    warnings.warn('please check this')
print(w[0].category.__name__)
```

Output:

```text
UserWarning
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `UserWarning` covers this case.

---

## 3. When should I use it?

You will meet it when `warnings.warn(text)` with no category.. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`UserWarning` inherits from `Warning`.

```python
print(UserWarning.__mro__)
```

### Common causes

- `warnings.warn(text)` with no category.
- Library notices to users.

### How to handle it

Use it for general notices to users. For deprecations use `DeprecationWarning`/`FutureWarning`; for real failures raise exceptions.

---

## 5. Syntax and rules

```text
class UserWarning(Warning)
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
    warnings.warn('please check this')
print(w[0].category.__name__)
```

### Example 2: Catch it

```python
try:
    import warnings
    with warnings.catch_warnings(record=True) as w:
        warnings.simplefilter('always')
        warnings.warn('please check this')
    print(w[0].category.__name__)
except UserWarning as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(UserWarning, Warning))
```

### Example 4: Practice

Write a function that raises `UserWarning` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Using warnings instead of exceptions for errors.

### Mistake 2: Forgetting `stacklevel`.

### Mistake 3: Using it for deprecations.

---

## 9. Edge cases

### 1. Shown once per location by default.

### 2. Can be filtered by message or module.

### 3. Base for many custom warning classes.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Warning | Parent |
| warnings Module | Control |
| DeprecationWarning | Specific category |
| Custom warning classes | Subclass `UserWarning` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `UserWarning`.
- [ ] I know what usually causes it.
