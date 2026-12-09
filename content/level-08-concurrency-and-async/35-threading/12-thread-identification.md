---
title: "Thread Identification"
type: python-concept
level: 8
topic: 35
tags: []
---

## 1. What is it?
**`threading.get_ident()` and `thread.ident` give a thread's numeric id; `native_id` is the OS id.**

```python
import threading
t = threading.Thread(target=lambda: None)
print(t.ident)
t.start(); t.join()
print(isinstance(t.ident, int), t.ident == t.ident)
print(threading.get_ident() == threading.main_thread().ident)
```

```text
None
True True
True
```

---

## 2. Why does it exist?
Use ids to tag data per thread or to debug. The id is `None` before the thread starts.

---

## 4. How does it work?
Thread ids can be reused after a thread ends, so don't keep them as permanent keys. `native_id` (3.8+) matches the id seen by OS tools.
> 🧠 **Remember:** `ident` is `None` until `start()`.

---

## 8. Common mistakes
### Mistake 1: Treating the id as unique forever
Ids may be recycled.

---

## 10. Related concepts
- Thread Names
- Thread-Local Storage
- threading Module

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
