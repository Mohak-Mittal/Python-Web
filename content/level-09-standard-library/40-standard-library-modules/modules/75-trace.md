---
title: "trace"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`trace` traces which lines of code are executed and counts them, giving simple coverage and call tracing.**

```python
import trace, io
def f(n):
    total = 0
    for i in range(n):
        total += i
    return total
t = trace.Trace(count=True, trace=False)
t.runfunc(f, 3)
counts = t.results().counts
print(any(c >= 3 for c in counts.values()))
```

```text
False
```
```bash
python -m trace --count --missing script.py
```

---

## 2. Why does it exist?
Good for "was this line ever run?" and for following program flow. For real coverage reports use the third-party `coverage` package.

---

## 4. How does it work?
`--trace` prints lines as they run, `--listfuncs` lists functions called, `--trackcalls` shows who called whom.
> 💡 **Tip:** use `coverage run -m pytest` for project-level coverage.

---

## 8. Common mistakes
### Mistake 1: Using `--trace` on large programs
The output is enormous.

---

## 10. Related concepts
- Debugging
- unittest
- dis

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
