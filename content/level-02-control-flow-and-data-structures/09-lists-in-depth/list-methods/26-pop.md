---
title: "pop()"
type: python-method
level: 2
topic: 9
tags: [pop]
---

## 1. What is it?

**`pop()` removes an item by index (the last item by default) and returns it.**

```python
x = [10, 20, 30]
print(x.pop())
print(x)
```

Output:

```text
30
[10, 20]
```

---

## 2. Why does it exist?

You often need the removed value, such as the next task in a queue or the top of a stack.

---

## 3. When should I use it?

Use `pop()` for stacks (last in, first out). Use `pop(0)` sparingly; a `deque` is better for queues.

---

## 4. How does it work?

```python
x = ["a", "b", "c", "d"]
print(x.pop())          # d  (last)
print(x.pop(0))         # a  (first)
print(x.pop(-1))        # c
print(x)                # ['b']
# [].pop()              # IndexError: pop from empty list
```

Cost: `pop()` O(1); `pop(i)` O(n) because items shift.

---

## 5. Syntax and rules

```text
list.pop([index])
```

---

## 6. Parameters and return values

| Parameter | Meaning |
|---|---|
| `index` | Position to remove (default `-1`) |

Returns the removed item. Raises `IndexError` for an empty list or bad index.

---

## 7. My practical examples

### Example 1: Stack

```python
stack = []
stack.append(1)
stack.append(2)
print(stack.pop(), stack.pop())
```

### Example 2: Process all

```python
tasks = ["a", "b"]
while tasks:
    print("doing", tasks.pop(0))
```

### Example 3: Safe pop

```python
items = []
last = items.pop() if items else None
print(last)
```

### Example 4: Practice

Reverse a list by popping items into a new list.

---

## 8. Common mistakes

### Mistake 1: Popping an empty list

`IndexError`.

### Mistake 2: Using `pop(0)` in big loops

Slow; use `deque.popleft()`.

### Mistake 3: Confusing with `remove`

`pop` uses an index.

---

## 9. Edge cases

### 1. Negative indexes work.

### 2. Returns the item (unlike `del`).

### 3. Dictionaries and sets have their own `pop`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| remove() | By value |
| del | No return value |
| append() | Pair for a stack |
| deque.popleft() | Fast queue |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `pop` for stacks.
- [ ] I guard against empty lists.
