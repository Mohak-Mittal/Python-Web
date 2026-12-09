---
title: "Memory-Efficient Data Structures"
type: python-concept
level: 7
topic: 32
tags: []
---

## 1. What is it?
**Memory-efficient structures store the same data in less space, using compact types or lazy evaluation.**

```python
import sys
from array import array
lst = list(range(1000))
arr = array("i", range(1000))
print(sys.getsizeof(arr) < sys.getsizeof(lst))
```

```text
True
```

---

## 2. Why does it exist?
Choose the right container: `array` for numbers, tuples over lists when fixed, generators over lists when streaming, `__slots__` for many objects, `set`/`dict` only when you need lookup.

---

## 4. How does it work?
Also: `bytes`/`bytearray`, `memoryview` for zero-copy slices, `collections.deque`, interning repeated strings, and databases or memory-mapped files for huge data.
> 💡 **Tip:** stream with generators before you reach for tricks.

---

## 8. Common mistakes
### Mistake 1: Building a huge list just to loop once
Use a generator or iterator.

---

## 10. Related concepts
- __slots__
- String Interning
- Memory Profiling

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
