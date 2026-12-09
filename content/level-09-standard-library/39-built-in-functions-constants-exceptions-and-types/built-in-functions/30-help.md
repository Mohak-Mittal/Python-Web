---
title: "help()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`help(obj)` shows documentation (docstrings) for a function, class or module.**

```python
help(len)
help(str.upper)
help("modules")   # opens the interactive help prompt
```

---

## 2. Why does it exist?
It reads docstrings, so well-written ones appear automatically. It's meant for the interactive prompt; in scripts use `obj.__doc__` or `pydoc`.

---

## 4. How does it work?
Press `q` to leave the pager. From a terminal, `python -m pydoc len` does the same.
> 💡 **Tip:** write a docstring on every function and `help()` will show it.

---

## 8. Common mistakes
### Mistake 1: Calling `help` in code that needs output
It writes to the terminal pager.

---

## 10. Related concepts
- dir()
- breakpoint()
- type()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
