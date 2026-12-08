---
title: "AssertionError"
type: python-concept
level: 4
topic: 18
tags: [assertionerror]
---

## 1. What is it?

**`AssertionError` is raised when an `assert` statement's condition is false.**

```python
try:
    assert 2 + 2 == 5, "math is broken"
except AssertionError as e:
    print(e)
```

Output:

```text
math is broken
```

---

## 2. Why does it exist?

Python needs a specific type of error for each kind of problem, so handlers can respond precisely. `AssertionError` covers this case.

---

## 3. When should I use it?

You will meet it when a failed `assert` condition.. Catch it when you can recover; otherwise let it show the traceback.

---

## 4. How does it work?

### Where it sits

`AssertionError` inherits from `Exception`.

```python
print(AssertionError.__mro__)
```

### Common causes

- A failed `assert` condition.
- Failed checks in unit tests (many test tools raise it).

### How to handle it

Fix the bug that made the assumption false. Do not catch `AssertionError` to hide problems, and do not use `assert` for input validation (it can be disabled with `-O`).

---

## 5. Syntax and rules

```text
class AssertionError(Exception)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Trigger it

```python
try:
    assert 2 + 2 == 5, "math is broken"
except AssertionError as e:
    print(e)
```

### Example 2: Catch it

```python
try:
    try:
        assert 2 + 2 == 5, "math is broken"
    except AssertionError as e:
        print(e)
except AssertionError as e:
    print("caught:", type(e).__name__)
```

### Example 3: Check its place in the hierarchy

```python
print(issubclass(AssertionError, Exception))
```

### Example 4: Practice

Write a function that raises `AssertionError` for bad input and a caller that handles it.

---

## 8. Common mistakes

### Mistake 1: Using `assert` for validating user input.

### Mistake 2: Writing `assert (cond, message)`.

### Mistake 3: Catching it silently.

---

## 9. Edge cases

### 1. Removed with `python -O`.

### 2. Can carry a message as its argument.

### 3. pytest shows rich details when an assertion fails.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| assert | The statement |
| Logical Errors | What it catches |
| Testing (Level 10) | Test assertions |
| ValueError | Better for input checks |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can recognise and handle `AssertionError`.
- [ ] I know what usually causes it.
