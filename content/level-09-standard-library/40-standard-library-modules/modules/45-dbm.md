---
title: "dbm"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`dbm` is a tiny on-disk key-value database interface with bytes keys and values.**

```python
import dbm, tempfile, os
path = os.path.join(tempfile.mkdtemp(), "kv")
with dbm.open(path, "c") as db:
    db["lang"] = "python"
    db[b"n"] = b"1"
with dbm.open(path) as db:
    print(db["lang"], db[b"n"], sorted(k.decode() for k in db.keys()))
```

```text
b'python' b'1' ['lang', 'n']
```

---

## 2. Why does it exist?
It's the simplest persistent mapping, used underneath `shelve`. Keys and values are stored as bytes.

---

## 4. How does it work?
Backends vary (`dbm.gnu`, `dbm.ndbm`, `dbm.dumb`), so files aren't portable. For real data, use `sqlite3`.
> 💡 **Tip:** `dbm.sqlite3` is a new backend in 3.13.

---

## 8. Common mistakes
### Mistake 1: Expecting portable files
Different machines may use different backends.

---

## 10. Related concepts
- shelve
- sqlite3
- pickle

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
