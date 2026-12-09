---
title: "bytearray()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`bytearray` is a mutable sequence of bytes.**

```python
b = bytearray(b"abc")
b[0] = 65
b.extend(b"!")
print(b, bytes(b), list(b))
```

```text
bytearray(b'Abc!') b'Abc!' [65, 98, 99, 33]
```

---

## 2. Why does it exist?
Use it to build or edit binary data in place (network buffers, file chunks), where `bytes` would copy each time.

---

## 6. Parameters and return values
### Parameters and returns
- `bytearray()`: empty; `bytearray(5)`: five zero bytes; `bytearray("é", "utf-8")`; `bytearray([65, 66])`.
- Returns a mutable `bytearray`.
> 🧠 **Remember:** bytes are immutable; bytearray is the editable version.

---

## 8. Common mistakes
### Mistake 1: Assigning a value above 255
Raises `ValueError: byte must be in range(0, 256)`.

---

## 10. Related concepts
- bytes()
- memoryview()
- str()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
