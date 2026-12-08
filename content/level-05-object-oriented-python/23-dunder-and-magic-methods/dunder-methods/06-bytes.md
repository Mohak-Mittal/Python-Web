---
title: "__bytes__()"
type: python-method
level: 5
topic: 23
tags: [bytes]
---

## 1. What is it?

**`__bytes__` tells Python how to turn an object into a `bytes` value when you call `bytes(obj)`.**

```python
import struct

class Point:
    def __init__(self, x, y): self.x, self.y = x, y
    def __bytes__(self):
        return struct.pack("<ii", self.x, self.y)

data = bytes(Point(1, 2))
print(data, len(data))
```

```text
b'\x01\x00\x00\x00\x02\x00\x00\x00' 8
```

---

## 2. Why does it exist?

Networks, files and binary formats need bytes. `__bytes__` gives your class one standard way to produce them, so `bytes(obj)` works like it does for built-in types.

---

## 3. When should I use it?

Define it for objects that have a natural binary form (packets, records, colours, IDs). Skip it if you only need text; use `__str__`.

---

## 4. How does it work?

### What `bytes(obj)` does

1. If `obj` has `__bytes__`, call it. It must return a `bytes` object.
2. Else if `obj` is iterable of ints (0-255) or supports the buffer protocol, convert that.
3. Otherwise `TypeError`.

### Pair it with a class method to read back

```python
class Packet:
    def __init__(self, kind, value): self.kind, self.value = kind, value
    def __bytes__(self):
        return bytes([self.kind]) + self.value.to_bytes(2, "big")
    @classmethod
    def from_bytes(cls, raw):
        return cls(raw[0], int.from_bytes(raw[1:3], "big"))

raw = bytes(Packet(7, 513))
p = Packet.from_bytes(raw)
print(raw, p.kind, p.value)
```

```text
b'\x07\x02\x01' 7 513
```

### Not used by `str()`

`__bytes__` has nothing to do with text encoding. Use `str(obj).encode()` for that.

---

## 5. Syntax and rules

```python
def __bytes__(self) -> bytes:
    return b"..."
```

---

## 6. Parameters and return values

- Only `self`.
- Must return a `bytes` object (not `bytearray`, not `str`).

---

## 7. My practical examples

### Example 1: Colour as RGB bytes

```python
class Color:
    def __init__(self, r, g, b): self.rgb = (r, g, b)
    def __bytes__(self): return bytes(self.rgb)

print(bytes(Color(255, 128, 0)).hex())
```

```text
ff8000
```

### Example 2: Wrong return type

```python
class Bad:
    def __bytes__(self): return "text"
bytes(Bad())
```

```text
TypeError: __bytes__ returned non-bytes (type str)
```

### Example 3: Without __bytes__

```python
bytes(object())
```

```text
TypeError: cannot convert 'object' object to bytes
```

### Example 4: Practice

Add `__bytes__` and `from_bytes` to a `Version(major, minor)` class using one byte each.

---

## 8. Common mistakes

### Mistake 1: Returning `str` or `bytearray`.

Only a real `bytes` object is accepted; anything else raises `TypeError`.

### Mistake 2: Mixing it up with encoding.

`bytes("abc")` fails without an encoding argument; for text use `.encode()`.

### Mistake 3: Forgetting byte order.

Binary layouts need a fixed endianness (`"<"` or `">"` in `struct`) or data breaks across machines.

### Mistake 4: No way back.

Without a matching `from_bytes` the data cannot be read again. Design both together.

---

## 9. Edge cases

### 1. Values must be 0-255.

`bytes([256])` raises `ValueError`.

### 2. Subclass of `bytes`.

If your class inherits from `bytes`, you normally do not need `__bytes__`.

### 3. `bytes()` on iterables.

A class with `__iter__` yielding small ints also works without `__bytes__`.

### 4. Memoryview and buffer protocol.

Objects exposing a buffer (`__buffer__` in 3.12) can be converted directly.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| __str__() | Text version |
| struct module | Packing values |
| Serialization | Data interchange |
| __format__() | Formatted text |
| Dunder Methods Overview | Conversions |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can make an object convertible with `bytes()`.
- [ ] I can pair it with a reader class method.
