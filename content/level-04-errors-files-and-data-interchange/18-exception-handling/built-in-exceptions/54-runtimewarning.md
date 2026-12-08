---
title: "RuntimeWarning"
type: python-concept
level: 4
topic: 18
tags: [runtimewarning]
---

## 1. What is it?

**`RuntimeWarning` is raised when something suspicious happens at run time that is not necessarily an error, such as a questionable numeric operation.**

```python
import warnings
with warnings.catch_warnings(record=True) as w:
    warnings.simplefilter('always')
    warnings.warn('result may be inexact', RuntimeWarning)
print(w[0].category.__name__)
```

Output:

```text
RuntimeWarning
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `RuntimeWarning` covers this case.

---

## 3. When should I use it?

You will meet it when library numeric warnings (for example from numpy: divide by zero).. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`RuntimeWarning` inherits from `Warning`.

```python
print(RuntimeWarning.__mro__)
```

### Common causes

- Library numeric warnings (for example from NumPy: divide by zero).
- Coroutines never awaited.
- Unusual states.

### How to handle it

Investigate the cause; if safe, filter it. Never ignore 'coroutine was never awaited': it is usually a bug.

---

## 5. Syntax and rules

```text
class RuntimeWarning(Warning)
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
    warnings.warn('result may be inexact', RuntimeWarning)
print(w[0].category.__name__)
```

### Example 2: Catch it

```python
try:
    import warnings
    with warnings.catch_warnings(record=True) as w:
        warnings.simplefilter('always')
        warnings.warn('result may be inexact', RuntimeWarning)
    print(w[0].category.__name__)
except RuntimeWarning as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(RuntimeWarning, Warning))
```

### Example 4: Practice

Write a function that raises `RuntimeWarning` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Silencing it without understanding.

### Mistake 2: Treating it as an exception.

### Mistake 3: Ignoring async warnings.

---

## 9. Edge cases

### 1. Shown by default.

### 2. Common in `asyncio` and NumPy code.

### 3. Can be turned into an error with filters.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Warning | Parent |
| warnings Module | Control |
| asyncio (Level 08) | 'never awaited' |
| UserWarning | General warnings |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `RuntimeWarning`.
- [ ] I know what usually causes it.
