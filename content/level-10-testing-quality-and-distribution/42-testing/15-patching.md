---
title: "Patching"
type: python-concept
level: 10
topic: 42
tags: []
---

## 1. What is it?
**`patch` temporarily replaces a name with a mock while a test runs, then restores it.**

```python
from unittest.mock import patch
import time

def slow_double(n):
    time.sleep(5)
    return n * 2

with patch("time.sleep") as fake_sleep:
    print(slow_double(4), fake_sleep.called)
print(time.sleep.__name__)
```

```text
8 True
sleep
```

---

## 2. Why does it exist?
Great for replacing the clock, random numbers, `requests.get` or file access. As a decorator (`@patch(...)`) the mock arrives as an argument.

---

## 4. How does it work?
Patch where the name is **used**, not where it's defined: if `mymod` does `from time import sleep`, patch `mymod.sleep`.
> ⚠️ **Watch out:** patching the wrong target is the most common mocking bug.

---

## 8. Common mistakes
### Mistake 1: Patching the definition site
The importing module still holds the original.

---

## 10. Related concepts
- unittest.mock
- Mocking
- Test Fixtures

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
