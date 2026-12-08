---
title: "@staticmethod"
type: python-concept
level: 6
topic: 27
tags: []
---

## 1. What is it?
**`@staticmethod` turns a function inside a class into one that receives no automatic `self` or `cls`.**

```python
class Math:
    @staticmethod
    def add(a, b):
        return a + b

print(Math.add(2, 3), Math().add(4, 5))
```

```text
5 9
```

---

## 2. Why does it exist?
It groups a related utility with its class without needing an instance or class state.

---

## 4. How does it work?
Callable on the class or an instance; behaves like a plain function in the class namespace.
> 💡 **Tip:** if the function never touches `self` or `cls`, a static method (or a module-level function) is clearer.

---

## 8. Common mistakes
### Mistake 1: Adding `self` to a static method
It then expects an extra argument.

---

## 10. Related concepts
- `@classmethod`
- Methods
- Namespaces

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
