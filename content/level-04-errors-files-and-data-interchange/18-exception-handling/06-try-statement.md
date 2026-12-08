---
title: "try Statement"
type: python-concept
level: 4
topic: 18
tags: [try-statement]
---

## 1. What is it?

**The `try` statement runs code that might fail and lets you handle the errors that occur.**

```python
try:
    number = int(input("Number: "))
    print(10 / number)
except ValueError:
    print("Please type digits")
except ZeroDivisionError:
    print("Cannot divide by zero")
```

---

## 2. Why does it exist?

It keeps the program running (or shuts down cleanly) when something goes wrong.

---

## 3. When should I use it?

Wrap only the code that can fail for reasons outside your control: input, files, network, conversions.

---

## 4. How does it work?

### Full structure

```python
try:
    risky()
except SpecificError as e:
    handle(e)
else:
    runs_if_no_error()
finally:
    always_runs()
```

### Order of events

1. Run the `try` block.
2. If an exception occurs, jump to the first matching `except`.
3. If none occurs, run `else`.
4. Always run `finally`.

### Keep the `try` small

```python
# good
try:
    value = int(text)
except ValueError:
    value = 0
else:
    print("converted", value)

# not good: hides other bugs
try:
    ... 50 lines ...
except Exception:
    pass
```

### At least one handler

A `try` needs `except` or `finally`.

### Works across calls

An exception raised deep in a function is caught by a `try` in any caller.

---

## 5. Syntax and rules

```text
try:
    ...
except Type [as name]:
    ...
else:
    ...
finally:
    ...
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Conversion

```python
try:
    n = int("12a")
except ValueError:
    n = 0
print(n)
```

### Example 2: Else and finally

```python
try:
    x = 5 / 1
except ZeroDivisionError:
    print("zero")
else:
    print("ok", x)
finally:
    print("done")
```

### Example 3: Caller catches

```python
def risky():
    return 1 / 0
try:
    risky()
except ZeroDivisionError:
    print("caught from inside risky")
```

### Example 4: Practice

Write a loop that keeps asking for a number until a valid one is typed.

---

## 8. Common mistakes

### Mistake 1: Huge `try` blocks.

### Mistake 2: Bare `except:`.

### Mistake 3: Silent `pass` handlers.

---

## 9. Edge cases

### 1. `try` without `except` needs `finally`.

### 2. `return` inside `try` still runs `finally`.

### 3. Handlers are checked top to bottom.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| except Statement | Handlers |
| else Clause | No-error code |
| finally Clause | Cleanup |
| Error Handling Practices | Good style |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write complete try statements.
- [ ] I keep try blocks small.
