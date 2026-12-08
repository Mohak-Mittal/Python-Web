---
title: "Tracebacks"
type: python-concept
level: 4
topic: 18
tags: [tracebacks]
---

## 1. What is it?

**A traceback is the report Python prints when an exception is not handled. It shows the chain of function calls that led to the error.**

```text
Traceback (most recent call last):
  File "app.py", line 9, in <module>
    main()
  File "app.py", line 6, in main
    return divide(1, 0)
  File "app.py", line 2, in divide
    return a / b
ZeroDivisionError: division by zero
```

---

## 2. Why does it exist?

It tells you exactly where an error happened and how the program got there.

---

## 3. When should I use it?

Read every traceback from the **bottom up**: the last line is the error, the line above it is where it happened.

---

## 4. How does it work?

### Reading

1. **Last line:** exception type and message.
2. **Line above:** the file, line number and code where it was raised.
3. **Lines above:** the callers, up to the program start.

### In code

```python
import traceback

try:
    1 / 0
except ZeroDivisionError:
    traceback.print_exc()                 # print to stderr
    text = traceback.format_exc()         # as a string
```

### Logging

```python
import logging
try:
    1 / 0
except ZeroDivisionError:
    logging.exception("failed")           # message + traceback
```

### Traceback objects

```python
import sys
try:
    1 / 0
except ZeroDivisionError as e:
    tb = e.__traceback__
    print(tb.tb_lineno, tb.tb_frame.f_code.co_name)
```

### Remove clutter

`raise ... from None` hides chained noise.

### Python 3.11+

Tracebacks show `^^^^` markers under the exact failing expression.

---

## 5. Syntax and rules

```text
traceback.print_exc()   traceback.format_exc()   logging.exception()
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: As text

```python
import traceback
try:
    {}["k"]
except KeyError:
    print(traceback.format_exc().splitlines()[-1])
```

### Example 2: Frames

```python
def a(): b()
def b(): 1 / 0
try:
    a()
except ZeroDivisionError as e:
    names = []
    tb = e.__traceback__
    while tb:
        names.append(tb.tb_frame.f_code.co_name)
        tb = tb.tb_next
    print(names)
```

### Example 3: Logging

```python
import logging
logging.basicConfig(level=logging.ERROR)
try:
    int("x")
except ValueError:
    logging.exception("bad int")
```

### Example 4: Practice

Cause an error three functions deep and explain each line of the traceback.

---

## 8. Common mistakes

### Mistake 1: Reading from the top instead of the bottom.

### Mistake 2: Swallowing tracebacks.

### Mistake 3: Printing only `str(e)` in logs.

---

## 9. Edge cases

### 1. `traceback.print_exc()` needs an active exception.

### 2. Chained exceptions print several tracebacks.

### 3. Tracebacks hold references to frames.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Exception Chaining | Several tracebacks |
| logging | `logging.exception` |
| Exception Attributes | `__traceback__` |
| Debugging (Level 10) | Tools |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read tracebacks.
- [ ] I can capture and log them.
