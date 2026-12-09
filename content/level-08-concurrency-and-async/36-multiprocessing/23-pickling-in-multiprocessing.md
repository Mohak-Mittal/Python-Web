---
title: "Pickling in Multiprocessing"
type: python-concept
level: 8
topic: 36
tags: []
---

## 1. What is it?
**Pickling turns Python objects into bytes so they can be sent to another process, so anything you send must be picklable.**

```python
import pickle
print(pickle.loads(pickle.dumps({"a": [1, 2]})))
try:
    pickle.dumps(lambda x: x)
except Exception as e:
    print(type(e).__name__)
```

```text
{'a': [1, 2]}
PicklingError
```

---

## 2. Why does it exist?
Arguments, results, queue items and pipe messages are all pickled. Lambdas, local functions, open files, sockets and locks can't be.

---

## 4. How does it work?
Define functions at module top level, send simple data (numbers, strings, lists, dicts, dataclasses), and avoid huge payloads. Never unpickle data from untrusted sources.
> ⚠️ **Watch out:** unpickling untrusted bytes can execute code.

---

## 8. Common mistakes
### Mistake 1: Sending a lambda to a pool
Use a named top-level function (or `functools.partial` of one).

---

## 10. Related concepts
- Process Pools
- Spawn
- Inter-Process Communication

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
