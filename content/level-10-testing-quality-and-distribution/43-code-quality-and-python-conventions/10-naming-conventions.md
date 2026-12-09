---
title: "Naming Conventions"
type: python-concept
level: 10
topic: 43
tags: []
---

## 1. What is it?
**Names should say what a thing is: `snake_case` for variables and functions, `PascalCase` for classes, `UPPER_CASE` for constants.**

```python
MAX_SIZE = 10
class OrderItem:
    def __init__(self, unit_price, qty):
        self.unit_price = unit_price
        self._cache = None        # leading underscore: internal
        self.__secret = 1         # name-mangled

def total_price(item): return item.unit_price * item.qty
print(total_price(type("I", (), {"unit_price": 2, "qty": 3})()))
```

```text
6
```

---

## 2. Why does it exist?
A leading underscore means "internal"; a trailing underscore avoids keyword clashes (`class_`); double underscores on both sides are reserved for Python's special methods.

---

## 4. How does it work?
Prefer descriptive names (`days_until_due`) over abbreviations (`d`). Avoid `l`, `O`, `I` (look like digits). Booleans read well as questions: `is_active`, `has_items`.
> 💡 **Tip:** if you need a comment to explain a name, rename it.

---

## 8. Common mistakes
### Mistake 1: Shadowing built-ins
Names like `list`, `id`, `type` and `input` break later code.

---

## 10. Related concepts
- PEP 8
- Code Readability
- Clean Code

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
