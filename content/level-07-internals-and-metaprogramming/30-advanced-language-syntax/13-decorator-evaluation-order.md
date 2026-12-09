---
title: "Decorator Evaluation Order"
type: python-concept
level: 7
topic: 30
tags: []
---

## 1. What is it?
**Stacked decorators apply from the bottom up, but each decorator expression is evaluated top to bottom.**

```python
def tag(name):
    print("make", name)
    def deco(f):
        print("apply", name)
        return f
    return deco

@tag("A")
@tag("B")
def fn(): pass
```

```text
make A
make B
apply B
apply A
```

---

## 2. Why does it exist?
Understanding order matters for stacked behaviours like routing plus caching: the decorator closest to the function wraps first.

---

## 4. How does it work?
`@A @B def f` equals `f = A(B(f))`. At call time, A's wrapper runs first, then B's.
> 🧠 **Remember:** applied bottom-up, executed outside-in.

---

## 7. My practical examples
### Example 4: Practice
Add a third decorator and predict the printed order before running.

---

## 8. Common mistakes
### Mistake 1: Swapping `@login_required` and `@route`
The wrong order registers the unprotected function.

---

## 10. Related concepts
- Class Definition Execution
- Metaprogramming Basics

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
