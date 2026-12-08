---
title: "ASCII"
type: python-concept
level: 2
topic: 8
tags: [ascii]
---

## 1. What is it?

**ASCII is an old character set with 128 characters: English letters, digits, punctuation and control codes. It is the first part of Unicode.**

```python
print(ord("A"), ord("a"), ord("0"))      # 65 97 48
print(chr(72), chr(105))                 # H i
```

---

## 2. Why does it exist?

ASCII is the base of many formats and protocols. Knowing it helps with simple encryption, sorting and character tests.

---

## 3. When should I use it?

Use ASCII facts for character arithmetic, checks with `isascii()`, and when a system accepts only plain English characters.

---

## 4. How does it work?

| Range | Characters |
|---|---|
| 0–31, 127 | Control characters (newline = 10, tab = 9) |
| 32 | Space |
| 48–57 | `0`–`9` |
| 65–90 | `A`–`Z` |
| 97–122 | `a`–`z` |

Upper and lower case differ by 32:

```python
print(chr(ord("a") - 32))     # A
```

### Python tools

```python
import string

print(string.ascii_lowercase)
print(string.ascii_uppercase)
print(string.digits)
print("hello".isascii(), "café".isascii())     # True False
print("café".encode("ascii", errors="ignore")) # b'caf'
```

### Shift letters (Caesar)

```python
def shift(text, k):
    out = ""
    for ch in text:
        if ch.islower():
            out += chr((ord(ch) - 97 + k) % 26 + 97)
        else:
            out += ch
    return out

print(shift("abc xyz", 3))        # def abc
```

---

## 5. Syntax and rules

```text
ord(c)    chr(n)    s.isascii()
string.ascii_letters
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Letter positions

```python
print([ord(c) - 96 for c in "abc"])
```

Output:

```text
[1, 2, 3]
```

### Example 2: Upper to lower by code

```python
print("".join(chr(ord(c) + 32) for c in "ABC"))
```

### Example 3: Check plain English

```python
print("Hello".isascii())
```

### Example 4: Practice

Write a function that counts ASCII digits in a string without using `isdigit`.

---

## 8. Common mistakes

### Mistake 1: Assuming ASCII covers all text

It cannot represent most languages.

### Mistake 2: Using `ord(c) - 97` on non-lowercase characters

Gives wrong values.

### Mistake 3: Encoding with `ascii` and strict errors

`UnicodeEncodeError`.

---

## 9. Edge cases

### 1. ASCII is a subset of UTF-8

Same bytes for those 128 characters.

### 2. `isdigit()` accepts some non-ASCII digits.

### 3. Control characters are invisible.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Unicode | The full set |
| Encoding and Decoding | Using `ascii` |
| ord() / chr() | Convert |
| string module | ASCII constants |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use ASCII codes in simple algorithms.
- [ ] I know ASCII versus Unicode.
