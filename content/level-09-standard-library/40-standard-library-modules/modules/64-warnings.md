---
title: "warnings"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`warnings` issues non-fatal alerts such as deprecations, which can be shown, ignored or turned into errors.**

```python
import warnings
def old(): 
    warnings.warn("old() is deprecated, use new()", DeprecationWarning, stacklevel=2)
    return 1
with warnings.catch_warnings(record=True) as w:
    warnings.simplefilter("always")
    old()
print(len(w), w[0].category.__name__, str(w[0].message))
with warnings.catch_warnings():
    warnings.simplefilter("error")
    try:
        old()
    except DeprecationWarning:
        print("raised as error")
```

```text
1 DeprecationWarning old() is deprecated, use new()
raised as error
```

---

## 2. Why does it exist?
Use it to tell users a feature is going away without breaking them yet. In tests, turn warnings into errors to catch problems early.

---

## 4. How does it work?
Filters: `default`, `ignore`, `error`, `always`. Command line: `python -W error`. `stacklevel=2` points at the caller's line.
> 💡 **Tip:** run your test suite with `-W error` once in a while.

---

## 8. Common mistakes
### Mistake 1: Ignoring all warnings
You'll miss upcoming breakages.

---

## 10. Related concepts
- logging
- Testing
- Built-in Exceptions

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
