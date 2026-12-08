---
title: "Generator Return Values"
type: python-concept
level: 6
topic: 26
tags: []
---

## 1. What is it?
**A `return value` inside a generator ends it and stores that value on the `StopIteration` that is raised.**

```python
def g():
    yield 1
    return "done"

x = g()
next(x)
try:
    next(x)
except StopIteration as e:
    print(e.value)
```

```text
done
```

---

## 2. Why does it exist?
It lets a generator report a final result (a total, a status) in addition to the stream of values.

---

## 4. How does it work?
`for` loops ignore the return value. `yield from` captures it as the value of the expression.

```python
def g():
    yield 1
    return 99

def outer():
    r = yield from g()
    yield r

print(list(outer()))
```

```text
[1, 99]
```

---

## 8. Common mistakes
### Mistake 1: Expecting `list(g())` to include the return value
It does not; only yielded values appear.

---

## 10. Related concepts
- StopIteration.value
- `yield from`
- Generator Delegation

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
