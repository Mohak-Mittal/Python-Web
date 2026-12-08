---
title: "Generator Functions"
type: python-concept
level: 6
topic: 26
tags: []
---

## 1. What is it?
**A generator function is a function containing `yield`; calling it returns a generator that produces values one at a time.**

```python
def count_up(n):
    for i in range(1, n + 1):
        yield i

print(list(count_up(3)))
```

```text
[1, 2, 3]
```

---

## 2. Why does it exist?
It gives you an iterator in a few lines, with no class, no `__next__` and no manual state.

---

## 4. How does it work?
Calling the function does **not** run its body. The body runs in slices each time a value is requested, pausing at every `yield`.

```python
def demo():
    print("start")
    yield 1
    print("middle")
    yield 2
    print("end")

g = demo()
print("created")
print(next(g))
print(next(g))
```

```text
created
start
1
middle
2
```
> 🧠 **Remember:** nothing prints at "created" time. Generators are lazy until the first `next()`.

---

## 8. Common mistakes
### Mistake 1: Expecting the body to run on call
Side effects (prints, file opens) happen later, at first iteration.

### Mistake 2: Using `return value` to produce results
That ends the generator. Use `yield` for each item.

---

## 10. Related concepts
- `yield`
- Generator Objects
- Generator Expressions

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
