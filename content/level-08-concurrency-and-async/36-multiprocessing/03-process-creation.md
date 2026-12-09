---
title: "Process Creation"
type: python-concept
level: 8
topic: 36
tags: []
---

## 1. What is it?
**Create a process with `multiprocessing.Process(target=func, args=...)`, then call `start()`.**

```python
from multiprocessing import Process

def hello(name):
    print("hello", name)

if __name__ == "__main__":
    p = Process(target=hello, args=("Ada",), name="greeter")
    p.start()
    p.join()
    print(p.exitcode)   # 0
```

---

## 2. Why does it exist?
It's the same shape as `Thread`. You can also subclass `Process` and override `run()`.

---

## 4. How does it work?
The target and its arguments must be picklable when using the `spawn` start method. Lambdas and local functions fail there.
> ⚠️ **Watch out:** `args=("Ada")` is a string; write `("Ada",)`.

---

## 8. Common mistakes
### Mistake 1: Passing a lambda as target
It works with `fork` but fails with `spawn`.

---

## 10. Related concepts
- Process Execution
- Joining Processes
- Start Methods

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
