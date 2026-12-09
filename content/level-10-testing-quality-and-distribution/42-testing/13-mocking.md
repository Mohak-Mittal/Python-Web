---
title: "Mocking"
type: python-concept
level: 10
topic: 42
tags: []
---

## 1. What is it?
**Mocking replaces real parts (network, clock, files) with controllable fakes so tests are fast and predictable.**

```python
from unittest.mock import Mock

api = Mock()
api.get_price.return_value = 40

def total(api, qty): return api.get_price("apple") * qty

print(total(api, 3))
api.get_price.assert_called_once_with("apple")
print(api.get_price.call_count)
```

```text
120
1
```

---

## 2. Why does it exist?
Mocks record how they were called, so you can check interactions (`assert_called_with`). Use them for things that are slow, random, costly or dangerous.

---

## 4. How does it work?
Don't over-mock: tests that mock everything check only the mocks. Prefer fakes (like in-memory databases) when simple.
> ⚠️ **Watch out:** a mock accepts any attribute, so typos pass silently; use `create_autospec`.

---

## 8. Common mistakes
### Mistake 1: Mocking the code under test
Mock its dependencies instead.

---

## 10. Related concepts
- unittest.mock
- Patching
- Unit Testing

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
