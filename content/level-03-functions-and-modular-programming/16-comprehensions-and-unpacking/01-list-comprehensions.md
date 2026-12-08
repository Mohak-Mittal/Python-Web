---
title: "List Comprehensions"
type: python-concept
level: 3
topic: 16
tags: [list-comprehensions]
---

## 1. What is it?

**A list comprehension builds a new list from an iterable in one expression: `[expression for item in iterable]`.**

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

It replaces the "make an empty list, loop, append" pattern with one clear line.

---

## 3. When should I use it?

Use it to transform or filter items into a new list. Use a normal loop when the logic is long or has side effects.

---

## 4. How does it work?

```python
words = ["apple", "fig", "kiwi"]
print([w.upper() for w in words])               # ['APPLE', 'FIG', 'KIWI']
print([len(w) for w in words])                  # [5, 3, 4]
print([w for w in words if "i" in w])           # ['fig', 'kiwi']
```

### Equivalent loop

```python
result = []
for w in words:
    result.append(w.upper())
```

### Scope

The loop variable stays inside the comprehension.

### Memory

The whole list is built at once. For huge data use a generator expression `( ... )`.

### Speed

Comprehensions are usually a little faster than loops with `append`.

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

### Example 1: Doubles

```python
print([n * 2 for n in [1, 2, 3]])
```

### Example 2: Convert

```python
print([int(x) for x in "4 8 15".split()])
```

### Example 3: First letters

```python
print([w[0] for w in ["python", "is", "fun"]])
```

### Example 4: Practice

Make a list of the lengths of the words in a sentence.

---

## 8. Common mistakes

### Mistake 1: Making them too complex.

### Mistake 2: Using them only for side effects (like `print`).

### Mistake 3: Forgetting they build the full list.

---

## 9. Edge cases

### 1. Any iterable can be the source.

### 2. Variables do not leak.

### 3. Generator expressions are lazy.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Conditional Comprehensions | With `if` |
| Nested Comprehensions | Inner loops |
| Generator Expressions | Lazy |
| Lists in Depth (Level 02) | List comprehension note |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write basic list comprehensions.
- [ ] I know when to use a loop instead.
