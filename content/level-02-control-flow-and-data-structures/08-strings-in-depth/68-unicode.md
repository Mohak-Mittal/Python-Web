---
title: "Unicode"
type: python-concept
level: 2
topic: 8
tags: [unicode]
---

## 1. What is it?

**Unicode is a universal list that gives every character in every language a unique number (code point).**

```python
print(ord("A"))        # 65
print(ord("अ"))        # 2309
print(chr(8364))       # €
print("\u00e9")        # é
```

---

## 2. Why does it exist?

Before Unicode, many incompatible encodings existed. Unicode lets one program handle every script and emoji.

---

## 3. When should I use it?

Use it whenever you handle names, messages and web data. Python 3 strings are Unicode by default.

---

## 4. How does it work?

### Code points

Written as `U+0041` (A), `U+20AC` (€), `U+1F600` (😀).

```python
print("\u20ac", "\U0001F600", "\N{GREEK SMALL LETTER ALPHA}")
```

### Python strings are sequences of code points

```python
s = "a€😀"
print(len(s))                    # 3
print([hex(ord(c)) for c in s])  # ['0x61', '0x20ac', '0x1f600']
```

### Useful tools

```python
import unicodedata

print(unicodedata.name("é"))              # LATIN SMALL LETTER E WITH ACUTE
print(unicodedata.category("A"))          # Lu (uppercase letter)
print("ß".upper())                        # SS
print("İ".lower().encode("unicode_escape"))
```

### Visible symbol vs code point

One visible symbol can be several code points (for example, `e` plus a combining accent, or some emoji).

---

## 5. Syntax and rules

```text
ord(char) -> int
chr(int) -> char
"\uXXXX"  "\UXXXXXXXX"  "\N{name}"
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Characters to numbers

```python
print([ord(c) for c in "Hi!"])
```

Output:

```text
[72, 105, 33]
```

### Example 2: Alphabet from codes

```python
print("".join(chr(c) for c in range(65, 70)))
```

Output:

```text
ABCDE
```

### Example 3: Script check

```python
import unicodedata
print(unicodedata.name("अ"))
```

### Example 4: Practice

Print the code points of every character in your name.

---

## 8. Common mistakes

### Mistake 1: Assuming one character equals one byte

Not in UTF-8.

### Mistake 2: Assuming `len` equals visible symbols

Combining marks and emoji sequences.

### Mistake 3: Using ASCII-only checks for names

Breaks for many people.

---

## 9. Edge cases

### 1. Case conversion is complex

`"ß".upper()` is `"SS"`.

### 2. Surrogates

Invalid in UTF-8 strings.

### 3. Normalisation affects equality.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Encoding and Decoding | Bytes conversion |
| Unicode Normalization | Equal-looking text |
| ASCII | First 128 code points |
| unicodedata | Standard module |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can work with `ord`, `chr` and Unicode escapes.
- [ ] I understand code points versus bytes.
