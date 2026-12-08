---
title: "endswith()"
type: python-method
level: 2
topic: 8
tags: [endswith]
---

## 1. What is it?

**`endswith()` returns `True` if the string ends with the given suffix.**

```python
print("report.pdf".endswith(".pdf"))
```

Output:

```text
True
```

---

## 2. Why does it exist?

Checking file types, URLs and word endings is common.

---

## 3. When should I use it?

Use it for suffix tests. Pass a tuple to test several suffixes at once.

---

## 4. How does it work?

```python
f = "photo.jpg"
print(f.endswith("jpg"))                  # True
print(f.endswith((".png", ".jpg")))       # True (any of)
print(f.endswith("JPG"))                  # False (case-sensitive)
print("hello".endswith("lo", 0, 5))       # True (slice bounds)
print("hello".endswith("ell", 0, 4))      # True
```

### Case-insensitive

```python
print(f.lower().endswith(".jpg"))
```

---

## 5. Syntax and rules

```text
str.endswith(suffix[, start[, end]])
```

---

## 6. Parameters and return values

| Parameter | Meaning |
|---|---|
| `suffix` | A string or a **tuple** of strings |
| `start`, `end` | Optional range to test |

Returns `bool`.

---

## 7. My practical examples

### Example 1: Filter

```python
files = ["a.py", "b.txt", "c.py"]
print([f for f in files if f.endswith(".py")])
```

### Example 2: Question

```python
print("Are you ok?".endswith("?"))
```

### Example 3: Several types

```python
IMAGES = (".png", ".jpg", ".gif")
print("x.gif".endswith(IMAGES))
```

### Example 4: Practice

Check whether a URL ends with `.com` or `.org`.

---

## 8. Common mistakes

### Mistake 1: Passing a list

Use a tuple.

### Mistake 2: Forgetting case.

### Mistake 3: Using slicing instead

`s[-3:] == "pdf"` works but is less clear.

---

## 9. Edge cases

### 1. Empty suffix always returns `True`.

### 2. Suffix longer than the string returns `False`.

### 3. For removing a suffix use `removesuffix`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| startswith() | The beginning |
| removesuffix() | Remove it |
| pathlib suffix | For files |
| Prefix and Suffix | Overview |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can test one or many suffixes.
- [ ] I use tuples correctly.
