---
title: "shelve"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`shelve` gives a persistent dictionary stored on disk, with pickled values.**

```python
import shelve, tempfile, os
path = os.path.join(tempfile.mkdtemp(), "db")
with shelve.open(path) as db:
    db["user"] = {"name": "Ada", "score": 10}
    db["list"] = [1, 2, 3]
with shelve.open(path) as db:
    print(db["user"]["name"], sorted(db.keys()))
```

```text
Ada ['list', 'user']
```

---

## 2. Why does it exist?
A simple key-value store: keys must be strings, values can be any picklable object.

---

## 4. How does it work?
Changes to a mutable value after reading aren't saved unless you reassign it (or open with `writeback=True`). Not safe for concurrent writers.
> ⚠️ **Watch out:** it inherits pickle's security risk.

---

## 8. Common mistakes
### Mistake 1: `db["list"].append(4)`
The change is lost; reassign the key.

---

## 10. Related concepts
- pickle
- dbm
- sqlite3

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
