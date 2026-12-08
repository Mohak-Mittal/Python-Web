---
title: "lower()"
type: python-method
level: 2
topic: 8
tags: [lower]
---

## 1. What is it?

**`lower()` returns a copy of the string with all letters converted to lower case.**

```python
print("Hello WORLD".lower())
```

Output:

```text
hello world
```

---

## 2. Why does it exist?

Comparing, searching and storing text is easier when case does not matter.

---

## 3. When should I use it?

Use it to normalise input for comparisons. Use `casefold()` for international comparison.

---

## 4. How does it work?

```python
print("PyThOn 3".lower())       # python 3
print("ÄÖ".lower())             # äö
s = "Yes"
if s.lower() == "yes":
    print("confirmed")
```

Only letters change. Numbers, spaces and symbols stay the same.

---

## 5. Syntax and rules

```text
str.lower()
```

---

## 6. Parameters and return values

No parameters. Returns a new `str`.

---

## 7. My practical examples

### Example 1: Case-insensitive search

```python
print("python" in "I love PYTHON".lower())
```

### Example 2: Normalise emails

```python
emails = ["A@X.com", "b@Y.COM"]
print([e.lower() for e in emails])
```

### Example 3: Word counting

```python
from collections import Counter
print(Counter("The the THE cat".lower().split()))
```

### Example 4: Practice

Check if a word is a palindrome ignoring case.

---

## 8. Common mistakes

### Mistake 1: Ignoring the return value.

### Mistake 2: Using `lower()` for tricky international comparisons

Use `casefold()`.

### Mistake 3: Lowering passwords before storing

Do not change secrets.

---

## 9. Edge cases

### 1. Some letters change length with `upper()` but not usually with `lower()`.

### 2. Turkish dotted/dotless `I` needs locale-aware tools.

### 3. Empty string stays empty.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| upper() | Upper case |
| casefold() | Stronger lower casing |
| title() / capitalize() | Other case forms |
| islower() | Test |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can normalise case for comparisons.
- [ ] I know the `casefold` alternative.
