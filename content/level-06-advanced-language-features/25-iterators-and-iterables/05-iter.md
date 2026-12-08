---
title: "iter()"
type: python-function
level: 6
topic: 25
tags: []
---

## 1. What is it?
**`iter(obj)` returns an iterator for an iterable, or builds one from a callable and a sentinel value.**

```python
it = iter([5, 6])
print(next(it), next(it))
```

```text
5 6
```

---

## 2. Why does it exist?
`for` loops call it for you. You call it yourself when you need manual control, such as pulling the first item and then looping over the rest.

---

## 4. How does it work?
Two forms:

```python
# 1) iter(iterable)
print(list(iter((1, 2))))

# 2) iter(callable, sentinel): call until the sentinel appears
data = [3, 2, 1, 0, 9]
pop = lambda: data.pop(0)
print(list(iter(pop, 0)))
```

```text
[1, 2]
[3, 2, 1]
```
It raises `TypeError` if the object is not iterable.

---

## 8. Common mistakes
### Mistake 1: Passing a call result to the two-argument form
Write `iter(f, stop)`, not `iter(f(), stop)`. The first argument must be a callable.

---

## 10. Related concepts
- `next()`
- Iterator Protocol
- Lazy Iteration

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
