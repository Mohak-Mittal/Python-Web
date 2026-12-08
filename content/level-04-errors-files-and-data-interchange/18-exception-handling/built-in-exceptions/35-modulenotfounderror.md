---
title: "ModuleNotFoundError"
type: python-concept
level: 4
topic: 18
tags: [modulenotfounderror]
---

## 1. What is it?

**`ModuleNotFoundError` is raised when Python cannot find the module you try to import.**

```python
try:
    import not_a_real_module
except ModuleNotFoundError as e:
    print(e)
```

Output:

```text
No module named 'not_a_real_module'
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `ModuleNotFoundError` covers this case.

---

## 3. When should I use it?

You will meet it when the package is not installed in the active environment.. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`ModuleNotFoundError` inherits from `ImportError`.

```python
print(ModuleNotFoundError.__mro__)
```

### Common causes

- The package is not installed in the active environment.
- Typo in the module name.
- Wrong working directory or `sys.path`.
- Wrong virtual environment.

### How to handle it

Install the package in the right environment (`python -m pip install name`), fix the spelling, or fix `sys.path` / project layout.

```python
import importlib.util
if importlib.util.find_spec('numpy') is None:
    print('numpy not installed')
```

---

## 5. Syntax and rules

```text
class ModuleNotFoundError(ImportError)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Trigger it

```python
try:
    import not_a_real_module
except ModuleNotFoundError as e:
    print(e)
```

### Example 2: Catch it

```python
try:
    try:
        import not_a_real_module
    except ModuleNotFoundError as e:
        print(e)
except ModuleNotFoundError as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(ModuleNotFoundError, ImportError))
```

### Example 4: Practice

Write a function that raises `ModuleNotFoundError` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Installing with a different Python than the one running.

### Mistake 2: Name differences (`pip install pillow`, `import PIL`).

### Mistake 3: Forgetting `__init__.py` in old-style packages.

---

## 9. Edge cases

### 1. Added in Python 3.6 as a subclass of `ImportError`.

### 2. Has a `name` attribute.

### 3. Raised also for missing sub-modules (`import a.b`).

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| ImportError | Parent |
| sys.path (Level 03) | Search path |
| Virtual Environments (Level 01) | Isolation |
| importlib | Check availability |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `ModuleNotFoundError`.
- [ ] I know what usually causes it.
