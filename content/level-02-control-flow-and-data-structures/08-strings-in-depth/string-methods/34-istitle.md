---
title: "istitle()"
type: python-method
level: 2
topic: 8
tags: [istitle]
---

## 1. What is it?

**`istitle()` returns `True` if the string is in title case: each word starts with an upper-case letter followed only by lower-case letters.**

```python
print("Hello World".istitle())
print("Hello world".istitle())
```

Output:

```text
True
False
```

---

## 2. Why does it exist?

It checks whether text matches the format produced by `title()`.

---

## 3. When should I use it?

Use it to validate headings and names, or to decide whether to apply `title()`.

---

## 4. How does it work?

```python
print("Python Is Fun".istitle())    # True
print("Python is fun".istitle())    # False
print("PYTHON".istitle())           # False
print("Hello World 2".istitle())    # True (digits ignored)
print("".istitle())                 # False
print("Don'T".istitle())            # True (apostrophe splits words)
```

Words are runs of letters. Upper-case letters may only follow non-letters; lower-case letters may only follow letters.

---

## 5. Syntax and rules

```text
str.istitle()
```

---

## 6. Parameters and return values

No parameters. Returns `bool`.

---

## 7. My practical examples

### Example 1: Check a heading

```python
heading = "Introduction To Python"
print(heading.istitle())
```

### Example 2: Convert if needed

```python
s = "learn python"
if not s.istitle():
    s = s.title()
print(s)
```

Output:

```text
Learn Python
```

### Example 3: Mixed case

```python
print("McDonald".istitle())
```

### Example 4: Practice

Filter a list for entries that are not in title case and fix them.

---

## 8. Common mistakes

### Mistake 1: Expecting small words like "of" to be allowed lower case

They are not.

### Mistake 2: Forgetting the apostrophe quirk.

### Mistake 3: Empty string is `False`.

---

## 9. Edge cases

### 1. Digits and punctuation do not break a word.

### 2. `"McDonald"` is not title case.

### 3. Behaviour matches `title()` rules.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| title() | Convert to title case |
| isupper() / islower() | Other case tests |
| capitalize() | First letter only |
| string.capwords | Alternative |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can test title case.
- [ ] I know its word rules.
