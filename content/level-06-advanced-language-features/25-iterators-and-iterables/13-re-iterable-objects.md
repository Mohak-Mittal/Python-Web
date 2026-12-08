---
title: "Re-Iterable Objects"
type: python-concept
level: 6
topic: 25
tags: []
---

## 1. What is it?
**A re-iterable object returns a new, independent iterator every time you loop over it.**

```python
r = range(3)
print(list(r), list(r))
print(iter(r) is iter(r))
```

```text
[0, 1, 2] [0, 1, 2]
False
```

---

## 2. Why does it exist?
Re-iterability means you can safely loop several times, or nest two loops over the same object.

---

## 4. How does it work?
Lists, tuples, dicts, sets and `range` are re-iterable. Generators and file handles are not. A quick test: `iter(x) is x` means it is a one-shot iterator.

```python
for x in (1, 2):
    for y in (1, 2):
        print(x, y)
```

```text
1 1
1 2
2 1
2 2
```

---

## 8. Common mistakes
### Mistake 1: Passing a generator to a function that loops twice
`min(gen)` then `max(gen)` sees an empty second pass. Pass a list instead.

---

## 10. Related concepts
- Iterator Exhaustion
- Iterable Classes
- Iterable versus Iterator

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
