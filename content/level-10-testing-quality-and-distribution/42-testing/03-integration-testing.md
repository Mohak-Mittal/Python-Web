---
title: "Integration Testing"
type: python-concept
level: 10
topic: 42
tags: []
---

## 1. What is it?
**An integration test checks that several parts work together, such as your code with a real database.**

```python
import sqlite3

def save_user(con, name):
    con.execute("INSERT INTO users(name) VALUES (?)", (name,))
def count_users(con):
    return con.execute("SELECT COUNT(*) FROM users").fetchone()[0]

con = sqlite3.connect(":memory:")
con.execute("CREATE TABLE users(name TEXT)")
save_user(con, "Ada")
assert count_users(con) == 1
print("integration ok")
```

```text
integration ok
```

---

## 2. Why does it exist?
It finds bugs at the seams: wrong SQL, mismatched formats, misconfigured services. It's slower than unit testing, so use fewer of them.

---

## 4. How does it work?
Use an in-memory database, temp folders or containers for repeatable environments. Clean up after each test.
> 💡 **Tip:** `sqlite3` in memory is a cheap real database for tests.

---

## 8. Common mistakes
### Mistake 1: Using the production database
Always use a separate test database.

---

## 10. Related concepts
- Unit Testing
- Functional Testing
- Test Fixtures

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
