---
title: "String Membership"
type: python-concept
level: 2
topic: 8
tags: [string-membership]
---

## 1. What is it?

**String membership checks whether a substring is inside a string, using `in` and `not in`.**

```python
print("th" in "python")        # True
print("z" in "python")         # False
print("z" not in "python")     # True
```

---

## 2. Why does it exist?

Searching text is one of the most common tasks: does the email have an `@`, does the sentence contain a word?

---

## 3. When should I use it?

Use `in` for yes/no checks. Use `find()` or `index()` when you need the position.

---

## 4. How does it work?

`sub in text` is `True` when `sub` appears anywhere as a contiguous piece.

```python
text = "The quick brown fox"
print("quick" in text)       # True
print("Quick" in text)       # False (case matters)
print("quick" in text.lower())
print("" in text)            # True (empty string is in every string)
```

### Single characters and words

```python
print("a" in "banana")          # True
print("an" in "banana")         # True
print("ba" in "banana")         # True
print("nb" in "banana")         # False
```

### Words in a sentence

`"cat" in "concatenate"` is `True`, but as a word:

```python
print("cat" in "concatenate".split())     # False
```

### Not for lists of text

```python
print("a" in ["abc"])      # False (compares whole items)
```

---

## 5. Syntax and rules

```text
sub in string
sub not in string
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Email check

```python
email = "asha@example.com"
print("@" in email and "." in email)
```

### Example 2: Banned words

```python
banned = ["spam", "scam"]
msg = "this is spam"
print(any(w in msg for w in banned))
```

### Example 3: Vowel test

```python
print("e" in "aeiou")
```

### Example 4: Practice

Check if a password contains at least one special character from `"!@#$"`.

---

## 8. Common mistakes

### Mistake 1: Case mismatch

Normalise with `lower()`.

### Mistake 2: Using a non-string on the left

`1 in "123"` raises `TypeError`.

### Mistake 3: Confusing substring with word

Use `split()` for words.

---

## 9. Edge cases

### 1. Empty substring is always present.

### 2. Overlapping matches count.

### 3. Uses `str.__contains__`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Membership Operators | `in` for all containers |
| find() / index() | Get the position |
| startswith() / endswith() | Position tests |
| re | Regular expressions for patterns |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can test for substrings.
- [ ] I handle case differences.
