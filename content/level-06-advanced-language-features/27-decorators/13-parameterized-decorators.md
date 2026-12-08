---
title: "Parameterized Decorators"
type: python-concept
level: 6
topic: 27
tags: []
---

## 1. What is it?
**A parameterized decorator is a decorator configured with arguments, such as `@retry(times=3)`.**

```python
import functools

def retry(times):
    def deco(fn):
        @functools.wraps(fn)
        def wrapper(*a, **k):
            for attempt in range(1, times + 1):
                try:
                    return fn(*a, **k)
                except ValueError as e:
                    print("attempt", attempt, "failed")
            raise ValueError("gave up")
        return wrapper
    return deco

@retry(2)
def flaky():
    raise ValueError("no")

try:
    flaky()
except ValueError as e:
    print(e)
```

```text
attempt 1 failed
attempt 2 failed
gave up
```

---

## 2. Why does it exist?
Real behaviour such as timeouts, retries and permissions depends on settings.

---

## 4. How does it work?
Same three-layer shape as decorator factories: settings, function, call. Use `functools.wraps` in the innermost layer.

---

## 8. Common mistakes
### Mistake 1: Mutable default settings
`def retry(times, seen=[])` shares one list among all uses.

---

## 10. Related concepts
- Decorator Factories
- Decorators with Arguments
- `functools.wraps()`

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
