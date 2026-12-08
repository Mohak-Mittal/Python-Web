---
title: "Custom Context Managers"
type: python-concept
level: 6
topic: 28
tags: []
---

## 1. What is it?
**A custom context manager is your own class with `__enter__` and `__exit__`, or a generator decorated with `@contextmanager`.**

```python
class Indent:
    level = 0
    def __enter__(self):
        Indent.level += 1
        return self
    def __exit__(self, *a):
        Indent.level -= 1
    def say(self, s): print("  " * Indent.level + s)

with Indent() as i:
    i.say("one")
    with Indent() as j:
        j.say("two")
```

```text
  one
    two
```

---

## 2. Why does it exist?
You wrap your own setup and teardown pairs (temporary directory, timer, state change) in a reusable `with`.

---

## 4. How does it work?
Pick the class form for state or reuse, the `@contextmanager` form for short one-offs.
> 🎯 **Real world:** a `timer()` context manager that prints how long a block took.

---

## 8. Common mistakes
### Mistake 1: Raising in `__exit__` during cleanup
It hides the original exception.

---

## 10. Related concepts
- `@contextmanager`
- Context Manager Protocol
- Resource Cleanup

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
