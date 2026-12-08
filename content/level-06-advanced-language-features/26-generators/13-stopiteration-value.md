---
title: "StopIteration.value"
type: python-concept
level: 6
topic: 26
tags: []
---

## 1. What is it?
**`StopIteration.value` is the attribute that carries a generator's `return` value to whoever catches the exception.**

```python
def g():
    return "result"
    yield

try:
    next(g())
except StopIteration as e:
    print(e.value)
```

```text
result
```

---

## 2. Why does it exist?
When you drive a generator manually, this is how you get its final result.

---

## 4. How does it work?
`StopIteration(value)` stores the first argument as `.value`; it is `None` when there was no return value.

```python
print(StopIteration("x").value, StopIteration().value)
```

```text
x None
```
> 🧠 **Remember:** `yield from` does this unpacking for you, which is usually nicer than catching manually.

---

## 8. Common mistakes
### Mistake 1: Reading `.value` from a loop's end
`for` swallows the exception, so you cannot see it. Use `next()` or `yield from`.

---

## 10. Related concepts
- Generator Return Values
- `yield from`
- StopIteration

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
