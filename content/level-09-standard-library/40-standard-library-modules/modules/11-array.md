---
title: "array"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`array.array` stores numbers of one C type compactly, using much less memory than a list.**

```python
from array import array
a = array("i", [1, 2, 3])
a.append(4)
print(a, a.itemsize, a.tolist(), a.typecode)
import sys
print(sys.getsizeof(a) < sys.getsizeof(list(a)) + 100)
```

```text
array('i', [1, 2, 3, 4]) 4 [1, 2, 3, 4] i
True
```

---

## 2. Why does it exist?
Use it for large numeric data when you don't need NumPy. All items share one type code (`i` int, `d` double, `b` byte).

---

## 4. How does it work?
Supports slicing, `tobytes()`, `frombytes()` and file I/O (`tofile`). Appending a wrong type raises `TypeError`.
> 💡 **Tip:** arrays plus `memoryview` give fast binary processing.

---

## 8. Common mistakes
### Mistake 1: Mixing types
`array("i").append(1.5)` raises `TypeError`.

---

## 10. Related concepts
- list()
- memoryview()
- collections

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
