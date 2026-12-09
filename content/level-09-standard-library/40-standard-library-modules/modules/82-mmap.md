---
title: "mmap"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`mmap` maps a file into memory so you can read and write it like a bytearray.**

```python
import mmap, tempfile, os
path = os.path.join(tempfile.mkdtemp(), "data.bin")
with open(path, "wb") as f:
    f.write(b"hello world")
with open(path, "r+b") as f:
    with mmap.mmap(f.fileno(), 0) as m:
        print(m[:5], m.find(b"world"))
        m[0:5] = b"HELLO"
        print(m[:])
print(open(path, "rb").read())
```

```text
b'hello' 6
b'HELLO world'
b'HELLO world'
```

---

## 2. Why does it exist?
It avoids copying big files into Python memory, so you can search or edit huge files quickly, and it lets processes share data through a file.

---

## 4. How does it work?
Slice assignment must keep the same length. Changes are flushed to disk automatically or via `m.flush()`.
> ⚠️ **Watch out:** you can't map an empty file.

---

## 8. Common mistakes
### Mistake 1: Resizing through slice assignment
Lengths must match.

---

## 10. Related concepts
- Shared Memory
- open()
- memoryview()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
