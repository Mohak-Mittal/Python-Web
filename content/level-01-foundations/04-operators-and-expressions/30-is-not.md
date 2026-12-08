---
title: "is not"
type: python-operator
level: 1
topic: 4
tags: [is-not]
---

## 1. What is it?

**`is not` returns `True` if two names point to different objects.**

```python
a = [1]
b = [1]
print(a is not b)       # True
print(None is not 0)    # True
```

It is one operator (not `is` followed by `not`).

---

## 2. Why does it exist?

It reads naturally: `if value is not None:` means "the value exists."

---

## 3. When should I use it?

Use it mostly as `x is not None`.

---

## 4. How does it work?

### Usage

```python
data = {"name": "Asha"}
name = data.get("name")

if name is not None:
    print(name.upper())
```

### Equivalent

`a is not b` is the same as `not (a is b)`, but the first form is the cleaner style.

```python
x = 5
print(x is not None)          # True
print(not (x is None))        # True
```

### In comprehensions

```python
values = [1, None, 3, None]
clean = [v for v in values if v is not None]
print(clean)
```

Output:

```text
[1, 3]
```

### Falsy values that are not None

```python
for v in (0, "", []):
    print(repr(v), v is not None)
```

All print `True`.

---

## 5. Syntax and rules

```text
a is not b
```

---

## 6. Parameters and return values

Returns `bool`.

---

## 7. My practical examples

### Example 1: Safe use

```python
user = {"email": None}
if user["email"] is not None:
    print("Send mail")
else:
    print("No email on file")
```

### Example 2: Filter missing values

```python
data = [10, None, 0, 5]
print([d for d in data if d is not None])
```

Output:

```text
[10, 0, 5]
```

### Example 3: Compare objects

```python
a = [1]
b = a
print(a is not b)
```

### Example 4: Practice

Count how many items in a list are not `None`.

---

## 8. Common mistakes

### Mistake 1: Writing `is not None` as `is (not None)`

Python reads it as one operator.

### Mistake 2: Using `!= None`

Prefer `is not None`.

### Mistake 3: Using it for numbers

Use `!=`.

---

## 9. Edge cases

### 1. `x is not None` keeps `0` and `""`

Unlike `if x:`.

### 2. Precedence

`a is not b` is a comparison-level operator.

### 3. Chaining works

`a is not b is not c` is possible but confusing.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| is | The positive form |
| != | Value inequality |
| None | Common right-hand side |
| not in | Membership version |
| Falsy Values | Not the same as None |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write `is not None` checks.
- [ ] I know it differs from truthiness.
- [ ] I can filter None values.
