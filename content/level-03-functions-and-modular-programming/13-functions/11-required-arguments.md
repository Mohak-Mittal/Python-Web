---
title: "Required Arguments"
type: python-concept
level: 3
topic: 13
tags: [required-arguments]
---

## 1. What is it?

**Required arguments are parameters without defaults. The caller must provide them, or Python raises `TypeError`.**

```python
def area(w, h):
    return w * h

# area(3)    # TypeError: missing 1 required positional argument: 'h'
```

---

## 2. Why does it exist?

Some data is essential. Making it required forces callers to supply it.

---

## 3. When should I use it?

Make a parameter required when the function cannot work (or would be meaningless) without it.

---

## 4. How does it work?

```python
def send(to, subject, body="", urgent=False):    # to and subject are required
    return (to, subject, body, urgent)

send("a@b.com", "Hi")               # ok
# send("a@b.com")                   # TypeError (subject missing)
```

Error message shape:

```text
TypeError: send() missing 1 required positional argument: 'subject'
```

### Required keyword-only

```python
def f(*, key):          # key is required and must be named
    return key
f(key=1)
# f()                   # TypeError: missing 1 required keyword-only argument
```

### Checking

```python
import inspect
sig = inspect.signature(send)
required = [p.name for p in sig.parameters.values() if p.default is p.empty]
print(required)         # ['to', 'subject']
```

---

## 5. Syntax and rules

```text
def f(a, b):             # both required
def f(*, key):           # required, keyword-only
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Missing argument

```python
def area(w, h): return w * h
try:
    area(3)
except TypeError as e:
    print(e)
```

### Example 2: Required keyword-only

```python
def connect(*, host):
    return host
print(connect(host="x"))
```

### Example 3: Find required

```python
import inspect
print([n for n, p in inspect.signature(area).parameters.items() if p.default is p.empty])
```

### Example 4: Practice

Write a function with two required and one optional parameter and call it wrongly to see each error.

---

## 8. Common mistakes

### Mistake 1: Giving too few arguments.

### Mistake 2: Adding defaults to everything

Hides mistakes.

### Mistake 3: Reading the error message carelessly.

---

## 9. Edge cases

### 1. Required parameters must come before optional ones.

### 2. Keyword-only parameters can also be required.

### 3. Error messages name the missing parameter.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Default Arguments | Optional ones |
| Positional Arguments | Passing by order |
| Keyword-Only Parameters | Required names |
| Function Signatures | Inspect parameters |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can make parameters required or optional.
- [ ] I can read the TypeError messages.
