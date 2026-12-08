---
title: "else Clause"
type: python-concept
level: 4
topic: 18
tags: [else-clause]
---

## 1. What is it?

**The `else` clause of `try` runs only when the `try` block finished without raising an exception.**

```python
try:
    number = int("42")
except ValueError:
    print("bad number")
else:
    print("converted:", number)
```

Output:

```text
converted: 42
```

---

## 2. Why does it exist?

It separates the risky code (in `try`) from the code that depends on it succeeding, so errors in the follow-up code are not caught by mistake.

---

## 3. When should I use it?

Use it for steps that should run only after the risky step succeeded.

---

## 4. How does it work?

```python
try:
    f = open("data.txt")
except FileNotFoundError:
    print("no file")
else:
    with f:
        print(f.read())
```

### Why not put it in `try`?

```python
try:
    value = int(text)
    result = 10 / value          # a ZeroDivisionError here would be hidden
except ValueError:
    ...
```

With `else`:

```python
try:
    value = int(text)
except ValueError:
    ...
else:
    result = 10 / value          # errors here are NOT caught by the except above
```

### Order

`try` → (`except` or `else`) → `finally`.

### Needs an `except`

`else` is only allowed with at least one `except`.

---

## 5. Syntax and rules

```text
try: ...
except E: ...
else: ...
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Success path

```python
try:
    x = float("3.5")
except ValueError:
    print("bad")
else:
    print(x * 2)
```

### Example 2: With finally

```python
try:
    pass
except Exception:
    print("error")
else:
    print("no error")
finally:
    print("always")
```

### Example 3: Retry

```python
while True:
    try:
        n = int("7")
    except ValueError:
        continue
    else:
        break
print(n)
```

### Example 4: Practice

Rewrite a `try` block so only the conversion is protected and the calculation goes in `else`.

---

## 8. Common mistakes

### Mistake 1: Putting everything in `try`.

### Mistake 2: Using `else` without `except`.

### Mistake 3: Confusing with loop `else`.

---

## 9. Edge cases

### 1. `return`, `break` or `continue` in `try` skip `else`.

### 2. Exceptions in `else` are not caught by the sibling handlers.

### 3. `else` runs before `finally`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| try Statement | Structure |
| finally Clause | Cleanup |
| except Statement | Handlers |
| Loop else (Level 02) | A different else |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `try/except/else`.
- [ ] I keep `try` blocks minimal.
