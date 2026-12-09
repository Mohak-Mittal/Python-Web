---
title: "Starred Assignment Targets"
type: python-concept
level: 7
topic: 30
tags: []
---

## 1. What is it?
**A starred target (`first, *rest = items`) collects all leftover items into a new list.**

```python
first, *middle, last = range(1, 7)
print(first, middle, last)
head, *tail = "a"
print(head, tail)
```

```text
1 [2, 3, 4, 5] 6
a []
```

---

## 2. Why does it exist?
Use it to peel off ends of a sequence without slicing or knowing its length.

---

## 4. How does it work?
Only one starred target is allowed per assignment. It always produces a `list`, even from a tuple or string, and may be empty. At least the non-starred targets must be satisfiable.

---

## 8. Common mistakes
### Mistake 1: Two starred targets
`*a, *b = x` is a SyntaxError, since the split would be ambiguous.

---

## 10. Related concepts
- Advanced Unpacking
- Assignment Expressions

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
