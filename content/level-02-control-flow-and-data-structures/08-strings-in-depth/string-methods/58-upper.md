---
title: "upper()"
type: python-method
level: 2
topic: 8
tags: [upper]
---

## 1. What is it?

**`upper()` returns a copy of the string with all letters converted to upper case.**

```python
print("hello".upper())
```

Output:

```text
HELLO
```

---

## 2. Why does it exist?

Upper case is used for constants, codes, emphasis and case-insensitive comparison.

---

## 3. When should I use it?

Use it to display shouting text, create codes and normalise input.

---

## 4. How does it work?

```python
print("Python 3".upper())          # PYTHON 3
print("straße".upper())           # STRASSE
print("é".upper())                # É
name = "asha"
print(name[0].upper() + name[1:])  # Asha
```

Numbers and symbols are unchanged.

---

## 5. Syntax and rules

```text
str.upper()
```

---

## 6. Parameters and return values

No parameters. Returns a new `str`.

---

## 7. My practical examples

### Example 1: Acronym

```python
words = ["portable", "network", "graphics"]
print("".join(w[0].upper() for w in words))
```

Output:

```text
PNG
```

### Example 2: Constant style

```python
print("max size".upper().replace(" ", "_"))
```

### Example 3: Compare

```python
print("yes".upper() == "YES")
```

### Example 4: Practice

Make every other letter of a word upper case.

---

## 8. Common mistakes

### Mistake 1: Ignoring the return value.

### Mistake 2: Using `upper()` for comparing international text

Use `casefold()`.

### Mistake 3: Expecting the length to stay the same for all letters.

---

## 9. Edge cases

### 1. `ß` becomes `SS`.

### 2. Uncased scripts are unchanged.

### 3. Locale-specific rules (Turkish `i`) need other tools.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| lower() | Lower case |
| title() / capitalize() | Other forms |
| isupper() | Test |
| casefold() | Comparison |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can convert text to upper case.
- [ ] I know the special cases.
