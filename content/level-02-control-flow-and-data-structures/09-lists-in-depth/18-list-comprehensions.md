---
title: "List Comprehensions"
type: python-concept
level: 2
topic: 9
tags: [list-comprehensions]
---

## 1. What is it?

**A list comprehension builds a new list from an iterable in a single, compact expression.**

```python
squares = [n * n for n in range(1, 6)]
print(squares)
```

Output:

```text
[1, 4, 9, 16, 25]
```

---

## 2. Why does it exist?

It replaces the common "create empty list, loop, append" pattern with one clear line.

---

## 3. When should I use it?

Use it to transform items, filter items, or both. If the logic is long or has side effects, use a normal loop.

---

## 4. How does it work?

Shape: `[expression for item in iterable]`

```python
# loop version
result = []
for n in range(1, 6):
    result.append(n * n)

# comprehension version
result = [n * n for n in range(1, 6)]
```

### More examples

```python
words = ["apple", "fig", "kiwi"]
print([w.upper() for w in words])        # ['APPLE', 'FIG', 'KIWI']
print([len(w) for w in words])           # [5, 3, 4]
print([c for c in "hello" if c != "l"])  # ['h', 'e', 'o']
```

### Variable scope

The loop variable lives only inside the comprehension.

### Memory

It builds the whole list in memory. For large data, a generator expression `(... for ...)` is lazy.

---

## 5. Syntax and rules

```text
[expression for item in iterable]
[expression for item in iterable if condition]
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Doubling

```python
print([n * 2 for n in [1, 2, 3]])
```

### Example 2: Strings to ints

```python
print([int(x) for x in "4 8 15".split()])
```

### Example 3: Lengths

```python
print([len(s) for s in ["a", "bb", "ccc"]])
```

### Example 4: Practice

Make a list of the first letters of each word in a sentence.

---

## 8. Common mistakes

### Mistake 1: Making it too long or complex

Use a loop.

### Mistake 2: Using it only for side effects such as `print`.

### Mistake 3: Forgetting it builds a full list.

---

## 9. Edge cases

### 1. Can iterate any iterable.

### 2. The loop variable does not leak (Python 3).

### 3. Generator expressions use round brackets.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Conditional List Comprehensions | With `if` |
| Nested List Comprehensions | Multiple loops |
| Dictionary / Set Comprehensions | Similar syntax |
| Generator Expressions | Lazy version |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write basic list comprehensions.
- [ ] I know when not to use them.
