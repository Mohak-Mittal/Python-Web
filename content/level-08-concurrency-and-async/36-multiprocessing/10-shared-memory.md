---
title: "Shared Memory"
type: python-concept
level: 8
topic: 36
tags: []
---

## 1. What is it?
**Shared memory is a block of RAM that several processes map, so they can read and write the same bytes without copying.**

```python
from multiprocessing import shared_memory

shm = shared_memory.SharedMemory(create=True, size=8)
shm.buf[:3] = b"abc"
other = shared_memory.SharedMemory(name=shm.name)   # attach by name
print(bytes(other.buf[:3]))   # b'abc'
other.close(); shm.close(); shm.unlink()
```

---

## 2. Why does it exist?
It's the fastest IPC for big data such as images or arrays: nothing is pickled or copied.

---

## 4. How does it work?
`shared_memory` (3.8+) works with raw bytes; wrap with `array` or `numpy`. You must `close()` in every process and `unlink()` once to free the block.
> ⚠️ **Watch out:** forgetting `unlink()` leaks the segment until reboot.

---

## 8. Common mistakes
### Mistake 1: No synchronization
Two writers can overwrite each other; add a Lock.

---

## 10. Related concepts
- Shared Values
- Shared Arrays
- Process Locks

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
