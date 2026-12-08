---
title: "AttributeError"
type: python-concept
level: 4
topic: 18
tags: [attributeerror]
---

## 1. What is it?

**`AttributeError` is raised when you access or set an attribute that the object does not have.**

```python
try:
    "abc".append("d")
except AttributeError as e:
    print(e)
```

Output:

```text
'str' object has no attribute 'append'
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `AttributeError` covers this case.

---

## 3. When should I use it?

You will meet it when typos in attribute or method names.. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`AttributeError` inherits from `Exception`.

```python
print(AttributeError.__mro__)
```

### Common causes

- Typos in attribute or method names.
- Calling a list method on a string.
- Using an attribute on `None` (`NoneType has no attribute ...`).
- Accessing an attribute before it is set.

### How to handle it

Check the spelling, the type of the object (`type(x)`), and whether the value is `None`. Use `hasattr()` or `getattr(obj, name, default)` when the attribute is optional.

```python
name = getattr(user, 'nickname', 'guest')
```

---

## 5. Syntax and rules

```text
class AttributeError(Exception)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Trigger it

```python
try:
    "abc".append("d")
except AttributeError as e:
    print(e)
```

### Example 2: Catch it

```python
try:
    try:
        "abc".append("d")
    except AttributeError as e:
        print(e)
except AttributeError as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(AttributeError, Exception))
```

### Example 4: Practice

Write a function that raises `AttributeError` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Not noticing that a function returned `None`.

### Mistake 2: Typos.

### Mistake 3: Confusing a class with its instance.

---

## 9. Edge cases

### 1. Python 3.10+ suggests close names ("Did you mean ...?").

### 2. `AttributeError` has `name` and `obj` attributes (3.10+).

### 3. `__getattr__` can customise missing attributes.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| hasattr() / getattr() | Safe access |
| NoneType | Common source |
| dir() | List attributes |
| Objects (Level 05) | Attributes |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `AttributeError`.
- [ ] I know what usually causes it.
