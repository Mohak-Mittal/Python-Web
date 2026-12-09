---
title: "Environment Variable Security"
type: python-concept
level: 10
topic: 45
tags: []
---

## 1. What is it?
**Environment variables are a common way to pass secrets, but they can leak through logs, child processes and crash reports.**

```python
import os
os.environ["API_TOKEN"] = "abc123"
safe_env = {k: v for k, v in os.environ.items() if k not in {"API_TOKEN"}}
print("API_TOKEN" in safe_env, "API_TOKEN" in os.environ)
token = os.environ.get("API_TOKEN", "")
print("token:", token[:2] + "***")
```

```text
False True
token: ab***
```

---

## 2. Why does it exist?
Child processes inherit the whole environment by default. Pass them only what they need. Never print `os.environ` or full `repr` of config objects in logs.

---

## 4. How does it work?
On Linux, other users with the same account can read `/proc/<pid>/environ`. Containers and orchestrators offer secret mounts, which can be safer.
> 💡 **Tip:** mask secrets when logging: show only the first two characters.

---

## 8. Common mistakes
### Mistake 1: Dumping `os.environ` in an error report
Secrets end up in your logging service.

---

## 10. Related concepts
- Secrets Management
- Subprocess Security
- Secure Configuration

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
