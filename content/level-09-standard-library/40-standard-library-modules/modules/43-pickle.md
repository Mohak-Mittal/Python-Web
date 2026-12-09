---
title: "pickle"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`pickle` serialises almost any Python object to bytes and back.**

```python
import pickle
obj = {"a": [1, 2, 3], "t": (1, 2), "s": {1, 2}}
blob = pickle.dumps(obj)
print(type(blob).__name__, pickle.loads(blob) == obj)
```

```text
bytes True
```

---

## 2. Why does it exist?
Handy for caching or sending objects between your own processes. It preserves types that JSON can't (tuples, sets, custom classes).

---

## 4. How does it work?
It's Python-specific and version-sensitive. Never unpickle data from untrusted sources: it can run arbitrary code.
> ⚠️ **Watch out:** `pickle.loads(untrusted)` is a remote-code-execution risk.

---

## 8. Common mistakes
### Mistake 1: Using pickle for data you receive from others
Use JSON or another safe format.

---

## 10. Related concepts
- json
- shelve
- marshal

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
