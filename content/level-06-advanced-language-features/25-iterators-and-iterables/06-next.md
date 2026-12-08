---
title: "next()"
type: python-function
level: 6
topic: 25
tags: []
---

## 1. What is it?
**`next(iterator[, default])` fetches the next item, or returns the default instead of raising when the iterator is empty.**

```python
it = iter([1])
print(next(it))
print(next(it, "empty"))
```

```text
1
empty
```

---

## 2. Why does it exist?
It lets you step through data manually: grab the first match, skip a header row, or peek at a generator.

---

## 4. How does it work?
```python
rows = iter(["name,age", "Asha,20", "Ravi,31"])
header = next(rows)
print(header)
print(list(rows))
print(next(x for x in range(10) if x % 7 == 0 and x))
```

```text
name,age
['Asha,20', 'Ravi,31']
7
```
Without a default, an exhausted iterator raises `StopIteration`.
> 💡 **Tip:** `next(gen_expr, None)` is a neat "first match or None".

---

## 8. Common mistakes
### Mistake 1: Calling `next()` on a list
`next([1, 2])` fails with `TypeError: 'list' object is not an iterator`. Wrap it in `iter()`.

---

## 10. Related concepts
- `iter()`
- StopIteration
- Generator Expressions

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
