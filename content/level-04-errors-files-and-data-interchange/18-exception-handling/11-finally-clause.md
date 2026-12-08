---
title: "finally Clause"
type: python-concept
level: 4
topic: 18
tags: [finally-clause]
---

## 1. What is it?

**The `finally` clause always runs, whether an exception happened or not. It is used for cleanup.**

```python
f = open("data.txt", "w")
try:
    f.write("hello")
finally:
    f.close()
```

---

## 2. Why does it exist?

Resources (files, connections, locks) must be released even when errors occur.

---

## 3. When should I use it?

Use it to close, release or restore. Prefer `with` for resources that support it.

---

## 4. How does it work?

### Always runs

```python
def f():
    try:
        return "try"
    finally:
        print("cleanup")

print(f())        # prints cleanup, then try
```

It runs after `return`, `break`, `continue`, or an unhandled exception.

### Do not return from `finally`

```python
def bad():
    try:
        raise ValueError("lost")
    finally:
        return "oops"        # swallows the exception!
```

### Exception in `finally`

If `finally` raises, it replaces the earlier exception (with chaining).

### Compare with `with`

```python
with open("data.txt") as f:      # closes automatically
    data = f.read()
```

### Typical uses

- Close files and sockets.
- Release locks.
- Reset state.
- Print timing in `finally`.

### Does not run if

The process is killed, `os._exit()` is called, or power fails.

---

## 5. Syntax and rules

```text
try: ...
finally: ...
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Order

```python
try:
    print("working")
finally:
    print("cleanup")
```

### Example 2: With an error

```python
try:
    try:
        1 / 0
    finally:
        print("cleanup first")
except ZeroDivisionError:
    print("then handled")
```

### Example 3: Return

```python
def g():
    try:
        return 1
    finally:
        print("finally runs")
print(g())
```

### Example 4: Practice

Write code that opens a file and guarantees closure using `try/finally`, then rewrite it with `with`.

---

## 8. Common mistakes

### Mistake 1: `return` or `break` in `finally`.

### Mistake 2: Raising in `finally` without care.

### Mistake 3: Using it instead of `with`.

---

## 9. Edge cases

### 1. Runs even on `KeyboardInterrupt`.

### 2. Does not run on `os._exit`.

### 3. Can be used without `except`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| with Statement | Cleaner resource handling |
| try Statement | Structure |
| else Clause | Success path |
| Context Managers (Level 06) | Details |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `finally` for cleanup.
- [ ] I prefer `with` for resources.
