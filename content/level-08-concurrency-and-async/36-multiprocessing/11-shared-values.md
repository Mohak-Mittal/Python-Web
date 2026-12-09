---
title: "Shared Values"
type: python-concept
level: 8
topic: 36
tags: []
---

## 1. What is it?
**`multiprocessing.Value` is a single typed number in shared memory that several processes can update.**

```python
from multiprocessing import Process, Value

def add(v):
    for _ in range(1000):
        with v.get_lock():
            v.value += 1

if __name__ == "__main__":
    counter = Value("i", 0)           # 'i' = C int
    ps = [Process(target=add, args=(counter,)) for _ in range(4)]
    for p in ps: p.start()
    for p in ps: p.join()
    print(counter.value)              # 4000
```

---

## 2. Why does it exist?
It's ideal for counters and flags. The type code (`"i"` int, `"d"` double) fixes the C type.

---

## 4. How does it work?
`+=` isn't atomic across processes; use `v.get_lock()` as shown.
> 💡 **Tip:** for a simple stop flag, `multiprocessing.Event` is cleaner.

---

## 8. Common mistakes
### Mistake 1: `v += 1` without a lock
Updates are lost.

---

## 10. Related concepts
- Shared Arrays
- Shared Memory
- Process Locks

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
