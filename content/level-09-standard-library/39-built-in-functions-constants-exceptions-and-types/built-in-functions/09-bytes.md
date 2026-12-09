---
title: "bytes()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`bytes` is an immutable sequence of integers from 0 to 255.**

```python
b = bytes([72, 105])
print(b, b.decode(), "é".encode("utf-8"), len("é".encode()))
print(b[0], b[:1])
```

```text
b'Hi' Hi b'\xc3\xa9' 2
72 b'H'
```

---

## 2. Why does it exist?
Files, sockets and encodings work with bytes. Convert with `.encode()` (str to bytes) and `.decode()` (bytes to str).

---

## 6. Parameters and return values
### Parameters and returns
- `bytes(int)`: zero-filled; `bytes(iterable)`; `bytes(str, encoding)`.
- Returns an immutable `bytes` object.
> ⚠️ **Watch out:** indexing gives an int (`b[0]` is `72`), slicing gives bytes.

---

## 8. Common mistakes
### Mistake 1: Mixing `str` and `bytes`
`"a" + b"b"` raises `TypeError`.

---

## 10. Related concepts
- bytearray()
- str()
- memoryview()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
