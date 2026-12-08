---
title: "yield"
type: python-concept
level: 6
topic: 26
tags: []
---

## 1. What is it?
**`yield` hands a value to the caller and freezes the function right there until it is asked for the next value.**

```python
def pair():
    yield "a"
    yield "b"

g = pair()
print(next(g), next(g))
```

```text
a b
```

---

## 2. Why does it exist?
It turns a function into a producer. Local variables and the position in the code are preserved between values.

---

## 4. How does it work?
`yield` is also an *expression*: it can receive a value from `send()`.

```python
def echo():
    got = yield "ready"
    while True:
        got = yield f"you said {got}"

g = echo()
print(next(g))
print(g.send("hi"))
```

```text
ready
you said hi
```
> 🐍 **Fun fact:** `yield` was added in Python 2.2 (2001); `send()` came with PEP 342 in 2.5.

---

## 8. Common mistakes
### Mistake 1: `yield` outside a function
It is a `SyntaxError`.

### Mistake 2: Forgetting the generator is lazy
`yield` does nothing until someone iterates.

---

## 10. Related concepts
- Generator Functions
- `send()`
- `yield from`

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
