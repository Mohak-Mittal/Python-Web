---
title: "Bytes versus Strings"
type: python-concept
level: 2
topic: 8
tags: [bytes-versus-strings]
---

## 1. What is it?

**`str` holds text (characters). `bytes` holds raw numbers from 0 to 255. They are different types and do not mix.**

```python
s = "hi"
b = b"hi"
print(s == b)          # False
print(type(s), type(b))
```

---

## 2. Why does it exist?

Computers store and send bytes. Python keeps text and bytes separate so you always know whether you hold characters or raw data.

---

## 3. When should I use it?

Use `str` for text you read, show and process. Use `bytes` for files opened in binary mode, network data, hashes and images.

---

## 4. How does it work?

| | `str` | `bytes` |
|---|---|---|
| Holds | Unicode characters | Integers 0–255 |
| Literal | `"abc"` | `b"abc"` |
| Indexing | gives a `str` | gives an `int` |
| Convert | `s.encode()` | `b.decode()` |
| Mutable? | No | No (`bytearray` is) |

```python
s = "abc"
b = s.encode()
print(s[0], b[0])               # a 97
print(list(b))                  # [97, 98, 99]
print(b.decode() == s)          # True
```

### No mixing

```python
# "a" + b"b"       # TypeError
# "a" == b"a"      # False (no error)
```

### Files

```python
with open("t.txt", "w", encoding="utf-8") as f:     # text
    f.write("hi")
with open("t.bin", "wb") as f:                      # binary
    f.write(b"\x00\x01")
```

### Python 2 note

Python 2 mixed them; Python 3 keeps them apart.

---

## 5. Syntax and rules

```text
b"text"        # bytes literal (ASCII only)
str.encode()   bytes.decode()
bytes(n)       bytearray(...)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Round trip

```python
text = "naïve"
data = text.encode("utf-8")
print(len(text), len(data), data.decode("utf-8"))
```

Output:

```text
5 6 naïve
```

### Example 2: Hash needs bytes

```python
import hashlib
print(hashlib.md5("hi".encode()).hexdigest()[:8])
```

### Example 3: Index difference

```python
print("A"[0], b"A"[0])
```

Output:

```text
A 65
```

### Example 4: Practice

Convert a `bytes` value to a list of integers and back.

---

## 8. Common mistakes

### Mistake 1: Concatenating `str` and `bytes`

`TypeError`.

### Mistake 2: Opening binary files in text mode.

### Mistake 3: Printing bytes and expecting text

Shows `b'...'`.

---

## 9. Edge cases

### 1. Python's `-b` flag warns on `str`/`bytes` comparison.

### 2. `bytes` literals allow only ASCII characters.

### 3. `bytearray` and `memoryview` are related types.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Encoding and Decoding | Convert between them |
| Bytes (Level 01 data types) | The bytes type |
| bytearray / memoryview | Mutable and view types |
| Binary file I/O | `rb` / `wb` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I keep text and bytes separate.
- [ ] I can convert both ways.
