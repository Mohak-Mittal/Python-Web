---
title: "Exceptions"
type: python-concept
level: 4
topic: 18
tags: [exceptions]
---

## 1. What is it?

**An exception is an object that Python creates when an error happens. It interrupts the normal flow and travels up the call stack until something handles it.**

```python
try:
    result = 10 / 0
except ZeroDivisionError as error:
    print("Caught:", error)
```

Output:

```text
Caught: division by zero
```

---

## 2. Why does it exist?

Exceptions separate normal logic from error handling, so you do not need to check a return code after every call.

---

## 3. When should I use it?

Use exceptions for unusual or failing situations: missing files, invalid input, network failures.

---

## 4. How does it work?

### What happens

1. An error occurs (or you `raise`).
2. An exception **object** is created.
3. Python unwinds the stack looking for a matching `except`.
4. If found, that block runs and execution continues after the `try`.
5. If not found, the program stops with a traceback.

### Exceptions are classes

```python
e = ValueError("bad value")
print(type(e), e.args, str(e))
print(isinstance(e, Exception))
```

### Two ways to write error code

```python
# LBYL: look before you leap
if key in data:
    value = data[key]

# EAFP: easier to ask forgiveness than permission (Pythonic)
try:
    value = data[key]
except KeyError:
    value = None
```

### Cost

Exceptions are cheap when they do not happen, a bit slower when they do.

### Not only errors

`StopIteration`, `KeyboardInterrupt` and `SystemExit` also use the exception system.

---

## 5. Syntax and rules

```text
try: ... except Type as name: ...
raise Type("message")
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Catch and continue

```python
data = {"a": 1}
try:
    print(data["b"])
except KeyError as e:
    print("missing key", e)
```

### Example 2: Exception object

```python
try:
    int("x")
except ValueError as e:
    print(type(e).__name__, e.args)
```

### Example 3: Raise your own

```python
def check(age):
    if age < 0:
        raise ValueError("age cannot be negative")
    return age
try:
    check(-1)
except ValueError as e:
    print(e)
```

### Example 4: Practice

Write a function that raises `ValueError` for invalid input and handle it at the caller.

---

## 8. Common mistakes

### Mistake 1: Using exceptions for normal flow control everywhere.

### Mistake 2: Catching everything.

### Mistake 3: Ignoring the message.

---

## 9. Edge cases

### 1. Exceptions can be raised in `except` blocks too.

### 2. `finally` always runs.

### 3. Unhandled exceptions end the program.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Exception Hierarchy | The class tree |
| try Statement | Handling |
| raise Statement | Raising |
| Custom Exceptions | Your own types |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain how exceptions travel.
- [ ] I know EAFP versus LBYL.
