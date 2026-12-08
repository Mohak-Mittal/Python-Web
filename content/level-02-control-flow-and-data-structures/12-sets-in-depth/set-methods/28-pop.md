---
title: "pop()"
type: python-method
level: 2
topic: 12
tags: [pop]
---

## 1. What is it?

**`pop()` removes and returns an arbitrary item from the set. It raises `KeyError` if the set is empty.**

```python
s = {10}
print(s.pop())
print(s)
```

Output:

```text
10
set()
```

---

## 2. Why does it exist?

`pop()` does one set job in a single call, so you avoid writing loops.

---

## 3. When should I use it?

Use `pop()` when its job matches your need. Check the edge cases before relying on it.

---

## 4. How does it work?

```python
s = {1, 2, 3}
item = s.pop()           # any one item
# set().pop()            # KeyError: 'pop from an empty set'
```

"Arbitrary" means you must not depend on which item is returned (it is not guaranteed to be the smallest or the first added).

### Drain a set

```python
while s:
    print(s.pop())
```

---

## 5. Syntax and rules

```text
set.pop()
```

---

## 6. Parameters and return values

No parameters. Returns the removed item.

---

## 7. My practical examples

### Example 1: Take any

```python
tasks = {"a", "b"}
print(tasks.pop() in {"a", "b"})
```

### Example 2: Process all

```python
work = {1, 2, 3}
total = 0
while work:
    total += work.pop()
print(total)
```

Output:

```text
6
```

### Example 3: Practice

Use `pop` in a loop to process every item of a set once.

---

## 8. Common mistakes

### Mistake 1: Expecting the smallest or first item.

### Mistake 2: Popping from an empty set.

### Mistake 3: Using it when order matters.

---

## 9. Edge cases

### 1. Different from `list.pop` (no index).

### 2. Different from `dict.pop` (no key).

### 3. Result may vary between runs.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| remove() / discard() | By value |
| clear() | Empty |
| Removing Elements | Overview |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `pop()` correctly.
- [ ] I know its return value and edge cases.
