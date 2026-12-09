---
title: "Process Execution"
type: python-concept
level: 8
topic: 36
tags: []
---

## 1. What is it?
**After `start()` the child process runs the target function on its own, independent of the parent.**

```python
import os
from multiprocessing import Process

def show():
    print("child", os.getpid(), "parent", os.getppid())

if __name__ == "__main__":
    p = Process(target=show)
    p.start(); p.join()
    print("main", os.getpid())
```

---

## 2. Why does it exist?
The child has a different process id and its own memory. Changes it makes to variables are invisible to the parent.

---

## 4. How does it work?
`p.is_alive()` tells whether it's still running; `p.pid` is its id; `p.exitcode` is set when it ends (0 means success, negative means killed by a signal).
> 🧠 **Remember:** separate memory means separate variables.

---

## 8. Common mistakes
### Mistake 1: Expecting a global changed in the child to change in the parent
Use a Queue, Pipe or shared memory.

---

## 10. Related concepts
- Process Creation
- Joining Processes
- Inter-Process Communication

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
