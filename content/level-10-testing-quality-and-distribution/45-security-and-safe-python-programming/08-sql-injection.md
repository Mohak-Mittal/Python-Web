---
title: "SQL Injection"
type: python-concept
level: 10
topic: 45
tags: []
---

## 1. What is it?
**SQL injection happens when user text is pasted into an SQL query and changes its meaning; the fix is parameterised queries.**

```python
import sqlite3
con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE users(name TEXT, role TEXT)")
con.executemany("INSERT INTO users VALUES (?, ?)", [("ada", "admin"), ("bob", "user")])
evil = "x' OR '1'='1"

unsafe = f"SELECT name FROM users WHERE name = '{evil}'"      # DON'T
print(len(con.execute(unsafe).fetchall()), "rows leaked")

safe = "SELECT name FROM users WHERE name = ?"
print(len(con.execute(safe, (evil,)).fetchall()), "rows with a parameter")
```

```text
2 rows leaked
0 rows with a parameter
```

---

## 2. Why does it exist?
With `?` placeholders the database treats the value strictly as data, never as SQL. Table and column names can't be parameters: choose them from a fixed allow-list.

---

## 4. How does it work?
ORMs (SQLAlchemy, Django) use parameters by default; raw SQL strings are where mistakes happen. Also give the database account only the permissions it needs.
> ⚠️ **Watch out:** f-strings and `%` formatting in SQL are always a bug.

---

## 8. Common mistakes
### Mistake 1: Building SQL with f-strings
Use placeholders.

---

## 10. Related concepts
- Input Validation
- Command Injection
- sqlite3

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
