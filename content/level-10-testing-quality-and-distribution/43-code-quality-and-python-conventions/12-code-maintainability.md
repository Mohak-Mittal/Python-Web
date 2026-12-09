---
title: "Code Maintainability"
type: python-concept
level: 10
topic: 43
tags: []
---

## 1. What is it?
**Maintainable code is easy to change safely: small pieces, tests, clear boundaries and documented decisions.**

```python
# Fragile: tax rate hard-coded in several places
def price_with_tax(p): return p * 1.2
# Maintainable: one named constant
TAX_RATE = 0.20
def price_with_tax(p): return round(p * (1 + TAX_RATE), 2)
print(price_with_tax(100))
```

```text
120.0
```

---

## 2. Why does it exist?
Costs hide in changes: a rule scattered over ten files needs ten edits. Put each decision in one place and guard behavior with tests.

---

## 4. How does it work?
Signs of low maintainability: copy-paste, huge functions, global state, no tests, unclear names, many "special case" branches.
> 💡 **Tip:** "make the change easy, then make the easy change".

---

## 8. Common mistakes
### Mistake 1: Magic numbers
Give them names.

---

## 10. Related concepts
- DRY
- Refactoring
- Test Coverage

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
