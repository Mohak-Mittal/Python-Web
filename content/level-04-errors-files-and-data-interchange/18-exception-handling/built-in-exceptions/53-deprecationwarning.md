---
title: "DeprecationWarning"
type: python-concept
level: 4
topic: 18
tags: [deprecationwarning]
---

## 1. What is it?

**`DeprecationWarning` is raised when a feature is outdated and will be removed in a future version. It is aimed at developers.**

```python
import warnings
with warnings.catch_warnings(record=True) as w:
    warnings.simplefilter('always')
    warnings.warn('old() is deprecated', DeprecationWarning)
print(w[0].category.__name__)
```

Output:

```text
DeprecationWarning
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `DeprecationWarning` covers this case.

---

## 3. When should I use it?

You will meet it when using functions or arguments marked for removal.. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`DeprecationWarning` inherits from `Warning`.

```python
print(DeprecationWarning.__mro__)
```

### Common causes

- Using functions or arguments marked for removal.
- Calling old APIs.
- Libraries upgrading.

### How to handle it

Replace the deprecated feature with the recommended one before it is removed. Run tests with `python -W error::DeprecationWarning` to catch them.

---

## 5. Syntax and rules

```text
class DeprecationWarning(Warning)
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
    warnings.warn('old() is deprecated', DeprecationWarning)
print(w[0].category.__name__)
```

### Example 2: Catch it

```python
try:
    import warnings
    with warnings.catch_warnings(record=True) as w:
        warnings.simplefilter('always')
        warnings.warn('old() is deprecated', DeprecationWarning)
    print(w[0].category.__name__)
except DeprecationWarning as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(DeprecationWarning, Warning))
```

### Example 4: Practice

Write a function that raises `DeprecationWarning` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Ignoring them until the upgrade breaks things.

### Mistake 2: Not setting `stacklevel`.

### Mistake 3: Confusing with `FutureWarning`.

---

## 9. Edge cases

### 1. Hidden by default unless triggered in `__main__` or by test runners.

### 2. `FutureWarning` is for end users.

### 3. `PendingDeprecationWarning` is the earlier stage.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Warning | Parent |
| warnings Module | Filters |
| FutureWarning | User-facing sibling |
| Testing (Level 10) | Fail on warnings |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `DeprecationWarning`.
- [ ] I know what usually causes it.
