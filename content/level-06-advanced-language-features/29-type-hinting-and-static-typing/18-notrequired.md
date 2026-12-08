---
title: "NotRequired"
type: python-concept
level: 6
topic: 29
tags: []
---

## 1. What is it?
**`NotRequired[T]` (3.11+) marks one `TypedDict` key as optional while the others stay mandatory.**

```python
from typing import TypedDict, NotRequired

class User(TypedDict):
    name: str
    email: NotRequired[str]

print(User.__required_keys__)
print(User.__optional_keys__)
u: User = {"name": "Ada"}
print(u)
```

```text
frozenset({'name'})
frozenset({'email'})
{'name': 'Ada'}
```

---

## 2. Why does it exist?
Real data often has a few optional fields; this models them precisely without a second class.

---

## 4. How does it work?
Checkers require `name` and allow `email` to be missing. Accessing `u["email"]` without checking is flagged; use `u.get("email")` or `"email" in u`.
> 💡 **Tip:** `NotRequired` is the opposite of `Required`; pick the one that is the exception.

---

## 8. Common mistakes
### Mistake 1: Confusing optional key with `None` value
`NotRequired[str]` may be absent; `str | None` must be present.

---

## 10. Related concepts
- Required
- TypedDict
- Optional

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
