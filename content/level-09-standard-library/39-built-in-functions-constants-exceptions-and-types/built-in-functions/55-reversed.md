---
title: "reversed()"
type: python-function
level: 9
topic: 39
tags: []
---

## 1. What is it?
**`reversed(seq)` returns an iterator that walks a sequence backwards, without copying it.**

```python
print(list(reversed([1, 2, 3])), "".join(reversed("abc")))
print(list(reversed(range(3))))
```

```text
[3, 2, 1] cba
[2, 1, 0]
```

---

## 2. Why does it exist?
It works on sequences (lists, tuples, strings, ranges) and objects with `__reversed__`. It doesn't change the original.

---

## 6. Parameters and return values
### Parameters and returns
- `seq`: a sequence.
- Returns a reverse iterator.
> ⚠️ **Watch out:** it doesn't work on sets or generators.

---

## 8. Common mistakes
### Mistake 1: `xs = xs.reverse()`
`list.reverse()` works in place and returns `None`.

---

## 10. Related concepts
- sorted()
- iter()
- list()

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
