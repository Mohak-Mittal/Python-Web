---
title: "threading.local()"
type: python-function
level: 8
topic: 35
tags: []
---

## 1. What is it?
**`threading.local()` creates an object whose attributes are separate for every thread.**

```python
import threading
data = threading.local()
data.x = "main"

def worker():
    print(hasattr(data, "x"))
    data.x = "worker"
    print(data.x)

t = threading.Thread(target=worker); t.start(); t.join()
print(data.x)
```

```text
False
worker
main
```

---

## 2. Why does it exist?
Each thread starts with an empty object, so initialise on first use (`getattr(data, "conn", None)`).

---

## 4. How does it work?
Subclass `threading.local` and define `__init__` to give each thread default values automatically.
> 🧠 **Remember:** same name, different value per thread.

---

## 8. Common mistakes
### Mistake 1: Assuming a new thread inherits the parent's values
It starts with nothing set.

---

## 10. Related concepts
- Thread-Local Storage
- Thread Identification
- Locks

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
