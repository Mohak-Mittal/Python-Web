---
title: "Creating Threads"
type: python-concept
level: 8
topic: 35
tags: []
---

## 1. What is it?
**Create a thread by giving `threading.Thread` a function (`target`) and its arguments.**

```python
import threading

def greet(name, punct="!"):
    print("Hi", name + punct)

t = threading.Thread(target=greet, args=("Ada",), kwargs={"punct": "?"})
t.start(); t.join()
```

```text
Hi Ada?
```

---

## 2. Why does it exist?
You can also subclass `Thread` and override `run()`. Passing a target is simpler for most jobs.

---

## 4. How does it work?
```python
import threading
class Job(threading.Thread):
    def run(self):
        print("running in", self.name)

j = Job(name="worker-1"); j.start(); j.join()
```

```text
running in worker-1
```
> ⚠️ **Watch out:** write `target=f`, not `target=f()`: you want to pass the function, not call it.

---

## 8. Common mistakes
### Mistake 1: `args=("Ada")`
That's a string, not a tuple. Write `("Ada",)`.

---

## 10. Related concepts
- Starting Threads
- Joining Threads
- Thread Names

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
