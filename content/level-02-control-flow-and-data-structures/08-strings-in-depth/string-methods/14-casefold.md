---
title: "casefold()"
type: python-method
level: 2
topic: 8
tags: [casefold]
---

## 1. What is it?

**`casefold()` returns a lower-case copy of the string that is stronger than `lower()`, designed for case-insensitive comparison.**

```python
print("Straße".casefold())
print("Straße".lower())
```

Output:

```text
strasse
straße
```

---

## 2. Why does it exist?

Some languages have letters that do not simply map to lower case. `casefold()` handles them, so `"STRASSE"` and `"Straße"` can compare equal.

---

## 3. When should I use it?

Use it for case-insensitive comparisons and searches with international text. Use `lower()` for display.

---

## 4. How does it work?

```python
a = "Straße"
b = "STRASSE"
print(a.lower() == b.lower())         # False
print(a.casefold() == b.casefold())   # True
```

### Why `lower()` is not enough

The German letter `ß` becomes `ss` when case-folded, and Greek final sigma `ς` becomes `σ`.

### Combine with normalisation

```python
import unicodedata
def same(a, b):
    f = lambda s: unicodedata.normalize("NFKC", s).casefold()
    return f(a) == f(b)
```

### Result is not for showing users

Case-folded text may look unusual (`strasse`), so show the original.

---

## 5. Syntax and rules

```text
str.casefold()
```

---

## 6. Parameters and return values

No parameters. Returns a new `str`.

---

## 7. My practical examples

### Example 1: Compare

```python
print("Python".casefold() == "PYTHON".casefold())
```

### Example 2: Search

```python
text = "Welcome to PYTHON"
print("python" in text.casefold())
```

### Example 3: Dictionary keys

```python
users = {}
users["Asha".casefold()] = 1
print("ASHA".casefold() in users)
```

### Example 4: Practice

Write a function `equals_ignore_case(a, b)` using `casefold()`.

---

## 8. Common mistakes

### Mistake 1: Using `lower()` for international comparisons

Misses special cases.

### Mistake 2: Showing case-folded text to users

Display the original.

### Mistake 3: Forgetting normalisation

Accented text can still differ.

---

## 9. Edge cases

### 1. Result may be longer than the input (`ß` → `ss`).

### 2. Not the same as `lower()` for some letters.

### 3. Does not remove accents.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| lower() | Simple lower casing |
| upper() | Upper casing |
| Unicode Normalization | Pair with casefold |
| String Comparison | Where it is used |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I use `casefold` for case-insensitive checks.
- [ ] I know it can change length.
