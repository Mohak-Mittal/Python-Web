---
title: "Multiprocessing"
type: python-concept
level: 8
topic: 36
tags: []
---

## 1. What is it?
**Multiprocessing runs work in separate Python processes, each with its own interpreter, so CPU-heavy code can use several cores at once.**

```python
from multiprocessing import Process

def work(n):
    print(n * n)

if __name__ == "__main__":
    ps = [Process(target=work, args=(i,)) for i in range(3)]
    for p in ps: p.start()
    for p in ps: p.join()
```

---

## 2. Why does it exist?
Each process has its own GIL, so a calculation in four processes can really run four times in parallel. It's the standard answer for CPU-bound Python.

---

## 4. How does it work?
Processes don't share memory by default. Data passes through pipes, queues or shared memory, which means pickling. Starting a process costs far more than starting a thread.
> ⚠️ **Watch out:** always guard process-starting code with `if __name__ == "__main__":`.

---

## 8. Common mistakes
### Mistake 1: Forgetting the main guard
On Windows and macOS (spawn) the child re-imports your file and can start processes endlessly.

---

## 10. Related concepts
- multiprocessing Module
- Process Creation
- Process Pools

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
