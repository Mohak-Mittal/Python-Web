---
title: "getpass"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`getpass` reads a password from the terminal without showing it, and finds the current user name.**

```python
import getpass

user = getpass.getuser()
pw = getpass.getpass("Password: ")   # typing is hidden
print(f"Hello {user}, password has {len(pw)} characters")
```

---

## 2. Why does it exist?
Never use `input()` for passwords: the text shows on screen. `getpass.getuser()` reads the login name from the environment.

---

## 4. How does it work?
It doesn't work well inside some IDE consoles (a warning appears and echo may remain). Never print or log the password.
> ⚠️ **Watch out:** don't store passwords in source code; read them from `getpass` or environment variables.

---

## 8. Common mistakes
### Mistake 1: Using `input()` for secrets
The password is visible.

---

## 10. Related concepts
- input()
- secrets
- argparse

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
