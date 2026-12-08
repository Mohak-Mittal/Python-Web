---
title: "pass"
type: python-concept
level: 2
topic: 7
tags: [pass]
---

## 1. What is it?

**`pass` is a statement that does nothing. It is a placeholder where Python requires a statement.**

```python
for item in []:
    pass
```

---

## 2. Why does it exist?

Python blocks cannot be empty. `pass` lets you write the structure first and fill in the code later.

---

## 3. When should I use it?

Use `pass` in empty functions, classes, `if` branches and exception handlers while you plan the program.

---

## 4. How does it work?

```python
def future_feature():
    pass

class Empty:
    pass

if x > 5:
    pass              # decide later
else:
    print("small")

try:
    risky()
except ValueError:
    pass              # ignore this error (use carefully)
```

Alternatives:

- `...` (Ellipsis) also works as a placeholder.
- A docstring alone is a valid body.

```python
def todo():
    ...

def todo2():
    """Not written yet."""
```

---

## 5. Syntax and rules

```text
pass
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Stub class

```python
class Shape:
    pass

s = Shape()
print(type(s).__name__)
```

### Example 2: Ignore a case

```python
for n in range(5):
    if n == 2:
        pass
    else:
        print(n)
```

### Example 3: Ignore an error

```python
try:
    value = int("abc")
except ValueError:
    pass
```

### Example 4: Practice

Write three function stubs using `pass`, `...` and a docstring.

---

## 8. Common mistakes

### Mistake 1: Using `pass` instead of `continue`

`pass` does not skip anything.

### Mistake 2: Silencing all errors

`except: pass` hides bugs.

### Mistake 3: Leaving `pass` forever

Remove it when code is written.

---

## 9. Edge cases

### 1. `pass` is not a comment

It is a real statement.

### 2. Empty files and modules are fine

No `pass` needed.

### 3. Abstract methods

Often use `...` or `pass`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| continue | Skips the rest of the pass |
| break | Leaves the loop |
| Ellipsis (...) | Another placeholder |
| Code Blocks | Why blocks need a statement |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `pass` for stubs.
- [ ] I never use `except: pass` carelessly.
