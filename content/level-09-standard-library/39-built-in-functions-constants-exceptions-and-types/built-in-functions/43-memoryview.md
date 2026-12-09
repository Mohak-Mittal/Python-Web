---
title: "memoryview()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`memoryview(obj)` gives a window onto another object's bytes without copying them.**

```python
data = bytearray(b"abcdef")
mv = memoryview(data)
part = mv[1:4]
part[0] = ord("X")
print(data, bytes(part), len(mv))
```

```text
bytearray(b'aXcdef') b'Xcd' 6
```

---

## 2. Why does it exist?
Slicing `bytes` copies data; slicing a `memoryview` doesn't. Great for large buffers, sockets and binary parsing.

---

## 6. Parameters and return values
### Parameters and returns
- `obj`: supports the buffer protocol (`bytes`, `bytearray`, `array`...).
- Returns a `memoryview`; writable if the source is.
> 💡 **Tip:** use `.tobytes()` or `bytes(mv)` to copy out.

---

## 8. Common mistakes
### Mistake 1: Modifying read-only `bytes` through a view
Raises `TypeError`.

---

## 10. Related concepts
- bytes()
- bytearray()
- slice()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
