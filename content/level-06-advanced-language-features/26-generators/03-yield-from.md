---
title: "yield from"
type: python-concept
level: 6
topic: 26
tags: []
---

## 1. What is it?
**`yield from iterable` passes every value of another iterable (or generator) straight through to the caller.**

```python
def chain():
    yield from [1, 2]
    yield from "ab"

print(list(chain()))
```

```text
[1, 2, 'a', 'b']
```

---

## 2. Why does it exist?
It replaces `for x in other: yield x`, and also forwards `send()`, `throw()` and the sub-generator's return value.

---

## 4. How does it work?
```python
def inner():
    yield 1
    return "inner result"

def outer():
    result = yield from inner()
    print("got:", result)
    yield 2

print(list(outer()))
```

```text
got: inner result
[1, 2]
```
It is the building block for recursive generators such as tree walks.

---

## 8. Common mistakes
### Mistake 1: Using `yield` instead of `yield from` with a list
You then yield the whole list as one item.

---

## 10. Related concepts
- Generator Delegation
- Generator Return Values
- Generator Pipelines

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
