---
title: "bytes"
type: python-concept
level: 1
topic: 3
tags: [bytes]
---

## 1. What is it?

**`bytes` is an immutable sequence of integers from 0 to 255, used to store raw binary data.**

```python
data = b"hello"
print(data)
print(data[0])
```

Output:

```text
b'hello'
104
```

Each item is a number (one byte), not a character.

---

## 2. Why does it exist?

Files, networks, images and encoded text all deal with raw bytes. `bytes` is the type Python uses for them.

---

## 3. When should I use it?

Use `bytes` when you:

- Read or write binary files (images, PDFs).
- Send data over a network.
- Encode or decode text.
- Work with hashes and encryption.

---

## 4. How does it work?

### Creating

```python
a = b"abc"                    # literal
b = bytes([65, 66, 67])       # from numbers
c = "café".encode("utf-8")    # from text
d = bytes(3)                  # three zero bytes
```

### Reading

```python
data = b"ABC"
print(data[0])       # 65
print(list(data))    # [65, 66, 67]
print(data[1:])      # b'BC'
```

### Converting between text and bytes

```python
text = "नमस्ते"
raw = text.encode("utf-8")
print(len(text), len(raw))
print(raw.decode("utf-8"))
```

### Hex form

```python
print(b"Hi".hex())            # '4869'
print(bytes.fromhex("4869"))  # b'Hi'
```

### Bytes literals allow only ASCII

```python
# b"é"      # SyntaxError
```

---

## 5. Syntax and rules

```text
bytes(source=b"")
bytes(int_count)
bytes(iterable_of_ints)
bytes(text, encoding)
```

Rules:

1. Values must be 0–255.
2. Literals use the `b` prefix.
3. Bytes are immutable; use `bytearray` for changeable data.

---

## 6. Parameters and return values

| Method | Meaning |
|---|---|
| `b.decode(enc)` | Bytes to `str` |
| `str.encode(enc)` | `str` to bytes |
| `b.hex()` | Hex text |
| `bytes.fromhex(s)` | Hex text to bytes |

---

## 7. My practical examples

### Example 1: Encode and decode

```python
message = "Hello"
data = message.encode("utf-8")
print(data)
print(data.decode("utf-8"))
```

### Example 2: Read a binary file

```python
with open("photo.jpg", "rb") as f:
    header = f.read(4)
print(header)
```

### Example 3: Hash

```python
import hashlib

digest = hashlib.sha256(b"python").hexdigest()
print(digest[:10])
```

### Example 4: Practice

Encode your name in UTF-8 and print each byte as a number.

---

## 8. Common mistakes

### Mistake 1: Mixing `bytes` and `str`

`b"a" + "a"` raises `TypeError`.

### Mistake 2: Forgetting that indexing gives numbers

`b"A"[0]` is `65`, not `b"A"`.

### Mistake 3: Opening binary files in text mode

Use `"rb"` and `"wb"`.

---

## 9. Edge cases

### 1. Slicing keeps bytes

`b"abc"[0:1]` is `b"a"`.

### 2. Values over 255 raise errors

`bytes([256])` gives `ValueError`.

### 3. `print` shows printable bytes as characters

Others show as `\x..`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| bytearray | Changeable bytes |
| memoryview | View into bytes without copying |
| Encoding | Text to bytes |
| str | Text type |
| Binary files | Opened with `rb` / `wb` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can encode and decode text.
- [ ] I can create bytes from different sources.
- [ ] I can read a binary file.
