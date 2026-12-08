---
title: "isascii()"
type: python-method
level: 2
topic: 8
tags: [isascii]
---

## 1. What is it?

**`isascii()` returns `True` if every character in the string has a code below 128 (plain English characters). Empty strings are also `True`.**

```python
print("hello".isascii())
print("café".isascii())
```

Output:

```text
True
False
```

---

## 2. Why does it exist?

Some systems accept only ASCII text. This is a quick safety check. It was added in Python 3.7.

---

## 3. When should I use it?

Use it before sending text to ASCII-only systems, or to detect non-English characters.

---

## 4. How does it work?

```python
print("abc 123 !?".isascii())    # True
print("naïve".isascii())          # False
print("".isascii())               # True  (empty)
print("€".isascii())              # False
```

### Convert to ASCII

```python
import unicodedata
s = "café"
plain = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
print(plain)                      # cafe
```

---

## 5. Syntax and rules

```text
str.isascii()
```

---

## 6. Parameters and return values

No parameters. Returns `bool`.

---

## 7. My practical examples

### Example 1: Validate

```python
print("Hello, World".isascii())
```

### Example 2: Find non-ASCII

```python
print([c for c in "héllo wörld" if not c.isascii()])
```

Output:

```text
['é', 'ö']
```

### Example 3: Empty

```python
print("".isascii())
```

### Example 4: Practice

Check a list of usernames and print those that contain non-ASCII characters.

---

## 8. Common mistakes

### Mistake 1: Assuming `False` for empty strings

It is `True`.

### Mistake 2: Confusing with `isalpha`

ASCII includes digits and punctuation.

### Mistake 3: Using Python older than 3.7.

---

## 9. Edge cases

### 1. Control characters count as ASCII.

### 2. Faster than encoding to test.

### 3. `bytes` has `isascii` too.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| ASCII | The character set |
| Encoding and Decoding | Convert text |
| isprintable() | Printable characters |
| unicodedata | Normalise accents |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can test for ASCII text.
- [ ] I can find non-ASCII characters.
