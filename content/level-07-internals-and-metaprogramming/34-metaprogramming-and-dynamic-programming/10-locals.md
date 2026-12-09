---
title: "locals()"
type: python-function
level: 7
topic: 34
tags: []
---

## 1. What is it?
**`locals()` returns a dict of the current local names; inside a function it is a snapshot, so editing it does not change real variables.**

```python
def f(a, b):
    c = a + b
    return locals()
print(f(1, 2))

def g():
    x = 1
    locals()["x"] = 99
    return x
print(g())
```

```text
{'a': 1, 'b': 2, 'c': 3}
1
```

---

## 2. Why does it exist?
Useful for quick debugging prints and string formatting such as `"{a}".format(**locals())`.

---

## 4. How does it work?
At module level `locals()` is the same dict as `globals()`. In functions it builds a dict of current values. Since 3.13 (PEP 667) the semantics are formalized: a function's `locals()` returns an independent snapshot each call.

---

## 8. Common mistakes
### Mistake 1: Assigning through `locals()`
It will not create or update function variables.

---

## 10. Related concepts
- globals()
- vars()
- dir()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
