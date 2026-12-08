---
title: "ImportError"
type: python-concept
level: 4
topic: 18
tags: [importerror]
---

## 1. What is it?

**`ImportError` is raised when an `import` statement fails to load a module or a name from it.**

```python
try:
    from math import not_a_function
except ImportError as e:
    print(e)
```

Output:

```text
cannot import name 'not_a_function' from 'math' (unknown location)
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `ImportError` covers this case.

---

## 3. When should I use it?

You will meet it when the name does not exist in the module (`from x import y`).. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`ImportError` inherits from `Exception`.

```python
print(ImportError.__mro__)
```

### Common causes

- The name does not exist in the module (`from x import y`).
- The module is found but fails while loading.
- Circular imports.

### How to handle it

Check names and versions, install missing packages, and fix circular imports.

```python
try:
    import ujson as json
except ImportError:
    import json
```

---

## 5. Syntax and rules

```text
class ImportError(Exception)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Trigger it

```python
try:
    from math import not_a_function
except ImportError as e:
    print(e)
```

### Example 2: Catch it

```python
try:
    try:
        from math import not_a_function
    except ImportError as e:
        print(e)
except ImportError as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(ImportError, Exception))
```

### Example 4: Practice

Write a function that raises `ImportError` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Assuming every import problem is `ModuleNotFoundError`.

### Mistake 2: Circular imports.

### Mistake 3: Wrong package version.

---

## 9. Edge cases

### 1. `ModuleNotFoundError` is a subclass.

### 2. Has `name` and `path` attributes.

### 3. Optional dependencies are often guarded with `try/except ImportError`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| ModuleNotFoundError | Subclass |
| Circular Imports (Level 03) | Common cause |
| import Statement | Basics |
| pip | Install missing packages |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `ImportError`.
- [ ] I know what usually causes it.
