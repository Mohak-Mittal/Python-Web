---
title: "Iterator Objects"
type: python-concept
level: 6
topic: 25
tags: []
---

## 1. What is it?
**An iterator object is a live cursor over some data that remembers its position between calls to `next()`.**

```python
it = iter("hey")
print(next(it))
print(list(it))
```

```text
h
['e', 'y']
```

---

## 2. Why does it exist?
Because the position lives inside the object, you can stop partway through and continue later, or share one cursor between pieces of code.

---

## 4. How does it work?
Built-in iterator types include `list_iterator`, `str_iterator`, `dict_keyiterator`, file objects and generators. Passing a *partly consumed* iterator along is a handy trick.

```python
it = iter([1, 2, 3, 4])
first = next(it)
rest = list(it)
print(first, rest)
print(type(iter([])).__name__, type(iter({})).__name__)
```

```text
1 [2, 3, 4]
list_iterator dict_keyiterator
```
> 🐍 **Fun fact:** a file object is its own iterator, so `for line in f` reads one line at a time.

---

## 8. Common mistakes
### Mistake 1: Peeking with `next()` and losing the value
`next(it)` consumes the item. Save it in a variable if you need it again.

---

## 10. Related concepts
- `iter()`
- `next()`
- Iterator Exhaustion

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
