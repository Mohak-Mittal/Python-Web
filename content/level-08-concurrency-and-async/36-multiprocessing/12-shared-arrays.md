---
title: "Shared Arrays"
type: python-concept
level: 8
topic: 36
tags: []
---

## 1. What is it?
**`multiprocessing.Array` is a fixed-size typed array in shared memory.**

```python
from multiprocessing import Process, Array

def fill(arr):
    for i in range(len(arr)):
        arr[i] = i * i

if __name__ == "__main__":
    arr = Array("i", 5)
    p = Process(target=fill, args=(arr,))
    p.start(); p.join()
    print(arr[:])   # [0, 1, 4, 9, 16]
```

---

## 2. Why does it exist?
Use it for numeric buffers that workers fill in place. It's lock-protected by default.

---

## 4. How does it work?
The length and type are fixed at creation. Use `Array("d", 5, lock=False)` for a raw array when you handle synchronization yourself.
> 🧠 **Remember:** typed, fixed length, shared.

---

## 8. Common mistakes
### Mistake 1: Trying to share a Python list
Lists aren't shared; use `Array`, `shared_memory` or a Manager.

---

## 10. Related concepts
- Shared Values
- Shared Memory
- Managers

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
