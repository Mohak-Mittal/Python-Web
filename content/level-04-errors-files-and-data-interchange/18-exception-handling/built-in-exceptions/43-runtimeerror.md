---
title: "RuntimeError"
type: python-concept
level: 4
topic: 18
tags: [runtimeerror]
---

## 1. What is it?

**`RuntimeError` is raised when an error occurs that does not fit any other category.**

```python
def f():
    return f()
try:
    f()
except RecursionError as e:
    print(type(e).__name__, isinstance(e, RuntimeError))
```

Output:

```text
RecursionError True
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `RuntimeError` covers this case.

---

## 3. When should I use it?

You will meet it when too-deep recursion (`recursionerror`).. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`RuntimeError` inherits from `Exception`.

```python
print(RuntimeError.__mro__)
```

### Common causes

- Too-deep recursion (`RecursionError`).
- Misuse of an API (calling something in the wrong state).
- Changing a dict or set while iterating over it.
- Using a generator that is already running.

### How to handle it

Fix the underlying logic. For your own libraries, a specific custom exception is better than a bare `RuntimeError`.

```python
d = {1: 'a'}
try:
    for k in d:
        d[k + 1] = 'x'
except RuntimeError as e:
    print(e)
```

---

## 5. Syntax and rules

```text
class RuntimeError(Exception)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Trigger it

```python
def f():
    return f()
try:
    f()
except RecursionError as e:
    print(type(e).__name__, isinstance(e, RuntimeError))
```

### Example 2: Catch it

```python
try:
    def f():
        return f()
    try:
        f()
    except RecursionError as e:
        print(type(e).__name__, isinstance(e, RuntimeError))
except RuntimeError as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(RuntimeError, Exception))
```

### Example 4: Practice

Write a function that raises `RuntimeError` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Using it as a generic error in libraries.

### Mistake 2: Modifying collections while iterating.

### Mistake 3: Deep recursion without a limit.

---

## 9. Edge cases

### 1. Subclasses: `NotImplementedError`, `RecursionError`.

### 2. `sys.setrecursionlimit` changes the depth.

### 3. Python raises it for several internal state errors.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| NotImplementedError | Subclass |
| Recursion (Level 03) | RecursionError |
| Custom Exceptions | Better specific errors |
| Dictionary Iteration (Level 02) | Size change |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `RuntimeError`.
- [ ] I know what usually causes it.
