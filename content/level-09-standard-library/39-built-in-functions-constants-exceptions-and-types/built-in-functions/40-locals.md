---
title: "locals()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`locals()` returns a dictionary of the current local variables.**

```python
def f(a, b):
    c = a + b
    return sorted(locals().items())
print(f(1, 2))
```

```text
[('a', 1), ('b', 2), ('c', 3)]
```

---

## 2. Why does it exist?
Useful for debugging and for passing the current variables to a template, e.g. `"{a} {b}".format(**locals())`.

---

## 6. Parameters and return values
### Parameters and returns
- No arguments.
- Returns a dict; inside functions it's a snapshot, so changing it doesn't change the variables.
> ⚠️ **Watch out:** at module level, `locals()` is `globals()`.

---

## 8. Common mistakes
### Mistake 1: Assigning into it to create locals
It has no effect inside functions.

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
