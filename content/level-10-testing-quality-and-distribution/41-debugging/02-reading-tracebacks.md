---
title: "Reading Tracebacks"
type: python-concept
level: 10
topic: 41
tags: []
---

## 1. What is it?
**A traceback lists the chain of calls that led to an error; read it from the bottom up.**

```python
import traceback
def a(): return b()
def b(): return 1 / 0
try:
    a()
except ZeroDivisionError:
    lines = traceback.format_exc().strip().splitlines()
print(lines[-1])
print([l.strip() for l in lines if l.strip().startswith("File")][-1].split(",")[-1].strip())
```

```text
ZeroDivisionError: division by zero
in b
```

---

## 2. Why does it exist?
The last line names the error and message. The line above it shows where it happened. Earlier lines show who called it.

---

## 4. How does it work?
In chained errors ("The above exception was the direct cause...") read the final one first, then look at the cause.
> 💡 **Tip:** the last frame inside *your* code is usually the right place to look.

---

## 8. Common mistakes
### Mistake 1: Reading from the top
The cause is near the bottom.

---

## 10. Related concepts
- Understanding Errors
- traceback
- Debugging Fundamentals

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
