---
title: "Code Review"
type: python-concept
level: 10
topic: 43
tags: []
---

## 1. What is it?
**Code review is when teammates read a change before it is merged, to catch bugs, share knowledge and keep quality.**

```text
Good review comments:
  - "This fails when items is empty. Should we return 0?"      (specific)
  - "Nit: rename d to discount for clarity."                   (labelled as minor)
  - "Nice use of a generator here."                            (positive too)
```

---

## 2. Why does it exist?
Review small changes: they are faster and better. Check correctness, tests, naming, edge cases, security and whether it fits the design.

---

## 4. How does it work?
Automate the boring parts (formatting, lint, tests) so humans discuss design. Critique the code, not the person, and ask questions instead of giving orders.
> 🧠 **Remember:** the goal is better code and shared understanding, not winning.

---

## 8. Common mistakes
### Mistake 1: Reviewing style by hand
Let tools do it.

---

## 10. Related concepts
- Clean Code
- Test Automation
- Refactoring

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
