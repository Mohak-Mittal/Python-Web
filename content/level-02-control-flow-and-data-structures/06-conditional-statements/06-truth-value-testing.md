---
title: "Truth-Value Testing"
type: python-concept
level: 2
topic: 6
tags: [truth-value-testing]
---

## 1. What is it?

**Truth-value testing is how Python decides whether any object counts as true or false in a condition.**

```python
for value in [0, 1, "", "hi", [], [0], None]:
    print(repr(value), bool(value))
```

Output:

```text
0 False
1 True
'' False
'hi' True
[] False
[0] True
None False
```

---

## 2. Why does it exist?

It lets you write short conditions like `if items:` instead of `if len(items) > 0:`.

---

## 3. When should I use it?

Use it to test for emptiness, zero, and `None`. Be careful when `0` or an empty string is a valid value.

---

## 4. How does it work?

### Falsy values

`False`, `None`, `0`, `0.0`, `0j`, `""`, `[]`, `()`, `{}`, `set()`, `range(0)`.

Everything else is truthy by default.

### The rules for objects

1. If the class defines `__bool__()`, use its result.
2. Else if it defines `__len__()`, false when the length is 0.
3. Else true.

```python
class Box:
    def __init__(self, items):
        self.items = items
    def __len__(self):
        return len(self.items)

print(bool(Box([])), bool(Box([1])))
```

Output:

```text
False True
```

### Typical use

```python
name = input("Name: ").strip()
if not name:
    print("Please type a name")
```

---

## 5. Syntax and rules

```text
if value:
if not value:
bool(value)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Empty check

```python
cart = []
print("empty" if not cart else "has items")
```

### Example 2: Default

```python
nickname = ""
print(nickname or "Guest")
```

### Example 3: Zero trap

```python
count = 0
if count is None:
    print("not set")
else:
    print("count =", count)
```

### Example 4: Practice

Write a function that returns `"empty"` for any falsy value and `"data"` otherwise.

---

## 8. Common mistakes

### Mistake 1: Thinking `"False"` is false

Non-empty strings are true.

### Mistake 2: Treating `0` as missing

Use `is None` when `0` is valid.

### Mistake 3: Using `== True`

Prefer plain `if x:`.

---

## 9. Edge cases

### 1. NumPy arrays

`if array:` raises an error for many elements.

### 2. `__bool__` must return a real bool.

### 3. `nan` is truthy

`bool(float('nan'))` is `True`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Truthy Values | What counts as true |
| Falsy Values | What counts as false |
| __bool__ / __len__ | Hooks for classes |
| bool() | Shows the truth value |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can list all falsy values.
- [ ] I avoid the zero-vs-None trap.
