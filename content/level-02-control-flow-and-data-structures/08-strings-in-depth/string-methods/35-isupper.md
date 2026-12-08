---
title: "isupper()"
type: python-method
level: 2
topic: 8
tags: [isupper]
---

## 1. What is it?

**`isupper()` returns `True` if the string has at least one letter and all letters are upper case.**

```python
print("HELLO".isupper())
print("Hello".isupper())
print("123".isupper())
```

Output:

```text
True
False
False
```

---

## 2. Why does it exist?

It checks for shouting text, constants and acronyms without a loop.

---

## 3. When should I use it?

Use it to detect upper-case words, validate codes, or choose whether to convert case.

---

## 4. How does it work?

```python
print("ABC 123".isupper())    # True (digits and spaces ignored)
print("ABc".isupper())        # False
print("".isupper())           # False
print("ÄÖÜ".isupper())        # True
```

### Find upper-case words

```python
text = "this is IMPORTANT and URGENT"
print([w for w in text.split() if w.isupper()])
```

Output:

```text
['IMPORTANT', 'URGENT']
```

---

## 5. Syntax and rules

```text
str.isupper()
```

---

## 6. Parameters and return values

No parameters. Returns `bool`.

---

## 7. My practical examples

### Example 1: Constant check

```python
print("MAX_SIZE".isupper())
```

### Example 2: Acronyms

```python
words = ["NASA", "rocket", "ISRO"]
print([w for w in words if w.isupper()])
```

### Example 3: Count capitals

```python
print(sum(c.isupper() for c in "Hello World"))
```

Output:

```text
2
```

### Example 4: Practice

Check if a password contains at least one upper-case letter.

---

## 8. Common mistakes

### Mistake 1: Expecting `True` for digits only.

### Mistake 2: Confusing with `upper()`

That converts.

### Mistake 3: Checking a whole sentence when you mean a letter.

---

## 9. Edge cases

### 1. Needs at least one cased letter.

### 2. Uncased scripts return `False`.

### 3. Underscores and digits are ignored.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| islower() | Lower-case test |
| upper() | Convert |
| istitle() | Title-case test |
| swapcase() | Flip case |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can test for upper case.
- [ ] I know the cased-letter rule.
