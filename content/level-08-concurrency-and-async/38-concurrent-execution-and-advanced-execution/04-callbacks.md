---
title: "Callbacks"
type: python-concept
level: 8
topic: 38
tags: []
---

## 1. What is it?
**A callback is a function attached to a Future that runs automatically when the Future finishes.**

```python
from concurrent.futures import ThreadPoolExecutor
import threading
done = threading.Event()
results = []

def on_done(fut):
    results.append(fut.result())
    done.set()

with ThreadPoolExecutor() as ex:
    ex.submit(lambda: 6 * 7).add_done_callback(on_done)
    done.wait()
print(results)
```

```text
[42]
```

---

## 2. Why does it exist?
Use `add_done_callback` for "when finished, do X" without blocking a thread waiting.

---

## 4. How does it work?
The callback receives the Future and runs in the worker thread (or immediately if the Future is already done). Keep callbacks short and handle exceptions yourself.
> ⚠️ **Watch out:** exceptions inside callbacks are logged and ignored.

---

## 8. Common mistakes
### Mistake 1: Doing slow work in a callback
It ties up a worker; submit another job instead.

---

## 10. Related concepts
- Futures
- as_completed()
- submit()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
