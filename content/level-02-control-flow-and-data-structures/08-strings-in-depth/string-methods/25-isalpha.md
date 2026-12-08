---
title: "isalpha()"
type: python-method
level: 2
topic: 8
tags: [isalpha]
---

## 1. What is it?

**`isalpha()` returns `True` if every character is a letter (and the string is not empty).**

```python
print("hello".isalpha())
print("hello1".isalpha())
```

Output:

```text
True
False
```

---

## 2. Why does it exist?

Checking that input contains only letters is a common validation step.

---

## 3. When should I use it?

Use it for simple name checks and letter filters. Remember that spaces and hyphens fail the test.

---

## 4. How does it work?

```python
print("Python".isalpha())     # True
print("Hello World".isalpha())  # False (space)
print("".isalpha())           # False
print("café".isalpha())       # True
print("नमस्ते".isalpha())     # False! (combining marks)
```

Some scripts use combining marks that are not letters, so `isalpha` can be `False` for valid words.

### Count letters

```python
print(sum(c.isalpha() for c in "a1b2c3"))
```

### ASCII letters only

```python
import string
print(all(c in string.ascii_letters for c in "abc"))
```

---

## 5. Syntax and rules

```text
str.isalpha()
```

---

## 6. Parameters and return values

No parameters. Returns `bool`.

---

## 7. My practical examples

### Example 1: Name check

```python
name = "Asha"
print(name.isalpha())
```

### Example 2: Keep letters

```python
print("".join(ch for ch in "R2-D2!" if ch.isalpha()))
```

Output:

```text
RD
```

### Example 3: Words with spaces

```python
print(all(w.isalpha() for w in "hello big world".split()))
```

### Example 4: Practice

Count the vowels and consonants in a sentence using `isalpha`.

---

## 8. Common mistakes

### Mistake 1: Using it on text with spaces

Split first.

### Mistake 2: Assuming all valid names pass

Hyphens, apostrophes and some scripts fail.

### Mistake 3: Forgetting empty strings give `False`.

---

## 9. Edge cases

### 1. Unicode letters count.

### 2. Digits and punctuation fail.

### 3. Combining marks may fail.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| isalnum() | Letters and digits |
| isdigit() | Digits |
| isspace() | Whitespace |
| str methods | Other tests |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can validate letter-only text.
- [ ] I know its limits for real names.
