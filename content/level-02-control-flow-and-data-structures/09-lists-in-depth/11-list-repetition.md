---
title: "List Repetition"
type: python-concept
level: 2
topic: 9
tags: [list-repetition]
---

## 1. What is it?

**List repetition uses `*` to repeat the items of a list a number of times.**

```python
print([0] * 4)
print([1, 2] * 2)
```

Output:

```text
[0, 0, 0, 0]
[1, 2, 1, 2]
```

---

## 2. Why does it exist?

It is a quick way to create lists of a fixed size filled with a starting value.

---

## 3. When should I use it?

Use it for lists of zeros, `None` or other immutable starting values. Be careful with lists of lists.

---

## 4. How does it work?

```python
zeros = [0] * 5
flags = [False] * 3
pattern = ["a", "b"] * 3      # ['a', 'b', 'a', 'b', 'a', 'b']
print([0] * 0, [0] * -1)      # [] []
```

### The shared-reference trap

```python
grid = [[0] * 3] * 3          # three references to ONE row
grid[0][0] = 1
print(grid)                   # 1, 0, 0], [1, 0, 0], [1, 0, 0
```

### Correct 2D list

```python
grid = [[0] * 3 for _ in range(3)]
grid[0][0] = 1
print(grid)                   # 1, 0, 0], [0, 0, 0], [0, 0, 0
```

Repetition copies **references**, which is safe for numbers, strings and tuples, but not for lists or dicts.

---

## 5. Syntax and rules

```text
list * n
n * list
list *= n
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Initial counts

```python
counts = [0] * 26
counts[ord("c") - 97] += 1
print(counts[:5])
```

### Example 2: Board

```python
board = [["."] * 3 for _ in range(3)]
for row in board:
    print(" ".join(row))
```

### Example 3: Repeat a pattern

```python
print(([1, 2] * 3)[:5])
```

### Example 4: Practice

Create a 4x4 grid of zeros and set the diagonal to 1.

---

## 8. Common mistakes

### Mistake 1: `[[0] * 3] * 3`

Shared rows.

### Mistake 2: Using a float count

`TypeError`.

### Mistake 3: Using it with mutable defaults.

---

## 9. Edge cases

### 1. Zero or negative gives `[]`.

### 2. `*=` repeats in place.

### 3. The list itself is a new object.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| String Repetition | Same operator |
| Nested Lists | 2D data |
| List Aliasing | Shared references |
| List Comprehensions | Safe way to make rows |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can repeat lists safely.
- [ ] I can build 2D lists with comprehensions.
