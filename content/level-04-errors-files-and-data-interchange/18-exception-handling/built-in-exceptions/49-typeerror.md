---
title: "TypeError"
type: python-concept
level: 4
topic: 18
tags: [typeerror]
---

## 1. What is it?

**`TypeError` is raised when an operation or function is applied to an object of the wrong type, or called with the wrong number or kind of arguments.**

```python
try:
    'age: ' + 21
except TypeError as e:
    print(e)
```

Output:

```text
can only concatenate str (not "int") to str
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `TypeError` covers this case.

---

## 3. When should I use it?

You will meet it when mixing incompatible types (`str + int`).. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`TypeError` inherits from `Exception`.

```python
print(TypeError.__mro__)
```

### Common causes

- Mixing incompatible types (`str + int`).
- Wrong number of arguments.
- Calling something that is not callable.
- Using an unhashable type as a key.
- Not iterable (`for x in 5`).

### How to handle it

Convert types explicitly (`str()`, `int()`), check the function signature and the argument types.

```python
age = 21
print('age: ' + str(age))
```

---

## 5. Syntax and rules

```text
class TypeError(Exception)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Trigger it

```python
try:
    'age: ' + 21
except TypeError as e:
    print(e)
```

### Example 2: Catch it

```python
try:
    try:
        'age: ' + 21
    except TypeError as e:
        print(e)
except TypeError as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(TypeError, Exception))
```

### Example 4: Practice

Write a function that raises `TypeError` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Forgetting that `input()` returns `str`.

### Mistake 2: Passing the wrong number of arguments.

### Mistake 3: Calling `None` or an int.

---

## 9. Edge cases

### 1. `ValueError` is for the right type with a wrong value.

### 2. Duck typing means types are checked when used.

### 3. Type hints can catch these before running.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| ValueError | Right type, wrong value |
| Strong Typing (Level 01) | Why it happens |
| Type Conversion (Level 01) | Fix |
| Function Arguments (Level 03) | Signatures |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `TypeError`.
- [ ] I know what usually causes it.
