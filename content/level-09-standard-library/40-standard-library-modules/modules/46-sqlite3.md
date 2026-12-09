---
title: "sqlite3"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`sqlite3` gives you a full SQL database in a single file (or in memory) with no server.**

```python
import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE t (id INTEGER PRIMARY KEY, name TEXT)")
con.executemany("INSERT INTO t (name) VALUES (?)", [("Ada",), ("Bob",)])
con.commit()
print(con.execute("SELECT id, name FROM t ORDER BY id").fetchall())
print(con.execute("SELECT COUNT(*) FROM t").fetchone()[0])
con.close()
```

```text
[(1, 'Ada'), (2, 'Bob')]
2
```

---

## 2. Why does it exist?
Great for apps, scripts and prototypes. Use `?` placeholders (never string formatting) to avoid SQL injection.

---

## 4. How does it work?
`with con:` commits or rolls back automatically. Set `con.row_factory = sqlite3.Row` for name-based access.
> ⚠️ **Watch out:** never build SQL with f-strings and user input.

---

## 8. Common mistakes
### Mistake 1: `execute(f"... {user_input}")`
Use `?` parameters.

---

## 10. Related concepts
- Python and Databases
- csv
- json

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
