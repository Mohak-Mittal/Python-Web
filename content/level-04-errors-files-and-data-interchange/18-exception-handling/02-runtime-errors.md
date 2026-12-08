---
title: "Runtime Errors"
type: python-concept
level: 4
topic: 18
tags: [runtime-errors]
---

## 1. What is it?

**A runtime error (exception) happens while the program is running, even though the syntax is correct.**

```python
numbers = [1, 2, 3]
print(numbers[10])
```

```text
IndexError: list index out of range
```

---

## 2. Why does it exist?

Valid code can still fail: a file may be missing, a number may be zero, a key may not exist. Python signals this with an exception.

---

## 3. When should I use it?

Expect runtime errors whenever code depends on data, files, networks or user input.

---

## 4. How does it work?

### Typical runtime errors

| Error | Cause |
|---|---|
| `ZeroDivisionError` | Divide by zero |
| `TypeError` | Wrong type: `"a" + 1` |
| `ValueError` | Right type, wrong value: `int("x")` |
| `IndexError` / `KeyError` | Missing position / key |
| `NameError` | Name does not exist |
| `AttributeError` | Missing attribute |
| `FileNotFoundError` | Missing file |

### What happens

1. The error is raised at that line.
2. Python looks for an `except` handler up the call stack.
3. If none exists, the program stops and prints a **traceback**.

```python
print("start")
x = 1 / 0
print("never printed")
```

### Handling

```python
try:
    x = 1 / 0
except ZeroDivisionError:
    x = 0
```

### Prevent vs handle

Prevent the error when easy (`if b != 0:`); handle it when you cannot check in advance (files, networks).

---

## 5. Syntax and rules

```text
Traceback (most recent call last): ... ExceptionName: message
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Catch

```python
try:
    int("abc")
except ValueError as e:
    print("Bad number:", e)
```

### Example 2: Program continues

```python
for text in ["1", "x", "3"]:
    try:
        print(int(text))
    except ValueError:
        print("skip", text)
```

### Example 3: Traceback

```python
def f():
    return 1 / 0
try:
    f()
except ZeroDivisionError as e:
    print(type(e).__name__)
```

### Example 4: Practice

Trigger five different runtime errors on purpose and name each.

---

## 8. Common mistakes

### Mistake 1: Ignoring tracebacks.

### Mistake 2: Catching too broadly.

### Mistake 3: Letting the program crash for expected problems.

---

## 9. Edge cases

### 1. Errors travel up the call stack.

### 2. `finally` blocks still run.

### 3. `KeyboardInterrupt` is an exception too.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Syntax Errors | Before running |
| Logical Errors | No exception |
| try Statement | Handling |
| Tracebacks | Reading the report |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can name common runtime errors.
- [ ] I can handle them with `try/except`.
