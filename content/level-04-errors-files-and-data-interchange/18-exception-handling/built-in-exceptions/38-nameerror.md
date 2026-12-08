---
title: "NameError"
type: python-concept
level: 4
topic: 18
tags: [nameerror]
---

## 1. What is it?

**`NameError` is raised when you use a name (variable, function or class) that has not been defined in the current scope.**

```python
try:
    print(undefined_variable)
except NameError as e:
    print(e)
```

Output:

```text
name 'undefined_variable' is not defined
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `NameError` covers this case.

---

## 3. When should I use it?

You will meet it when typos in names.. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`NameError` inherits from `Exception`.

```python
print(NameError.__mro__)
```

### Common causes

- Typos in names.
- Using a variable before assigning it.
- Forgetting an `import`.
- A name defined in another function (scope).

### How to handle it

Define the name before use, fix spelling and imports, and check the scope (LEGB).

---

## 5. Syntax and rules

```text
class NameError(Exception)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Trigger it

```python
try:
    print(undefined_variable)
except NameError as e:
    print(e)
```

### Example 2: Catch it

```python
try:
    try:
        print(undefined_variable)
    except NameError as e:
        print(e)
except NameError as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(NameError, Exception))
```

### Example 4: Practice

Write a function that raises `NameError` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Misspelling names.

### Mistake 2: Forgetting to import.

### Mistake 3: Scope confusion.

---

## 9. Edge cases

### 1. Python 3.10+ suggests similar names.

### 2. Has a `name` attribute.

### 3. Names created with `del` are gone again.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| UnboundLocalError | Subclass |
| LEGB Rule (Level 03) | Where Python looks |
| Namespaces | Name storage |
| import Statement | Needed for modules |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `NameError`.
- [ ] I know what usually causes it.
