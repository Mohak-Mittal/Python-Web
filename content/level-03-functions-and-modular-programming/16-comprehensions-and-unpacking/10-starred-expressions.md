---
title: "Starred Expressions"
type: python-concept
level: 3
topic: 16
tags: [starred-expressions]
---

## 1. What is it?

**A starred expression uses `*` to unpack an iterable into separate items: in assignments, function calls and list/tuple/set displays.**

```python
a = [1, 2]
b = [0, *a, 3]
print(b)
print(*a)
```

Output:

```text
[0, 1, 2, 3]
1 2
```

---

## 2. Why does it exist?

It spreads and collects items without loops or concatenation.

---

## 3. When should I use it?

Use it to combine sequences, pass items as arguments and capture the rest in assignments.

---

## 4. How does it work?

### Four uses

```python
# 1. in assignment: collect
first, *rest = [1, 2, 3]

# 2. in a call: spread arguments
print(*[1, 2, 3], sep="-")

# 3. in displays: build
combined = [*[1, 2], *(3, 4), *"ab"]       # [1, 2, 3, 4, 'a', 'b']
as_set = {*[1, 2], 2}                       # {1, 2}
t = (*[1, 2], 3)                            # (1, 2, 3)

# 4. in function definitions: collect arguments
def f(*args): ...
```

### Dictionary spreading uses `**`

```python
d = {**{"a": 1}, "b": 2}
```

### Equal to `+` for sequences

```python
a, b = [1], [2]
print([*a, *b] == a + b)       # True
```
But `*` works for mixed types (list, tuple, string, range).

### Alone

```python
# *a                           # SyntaxError
*a, = [1, 2]                   # a = [1, 2]
```

---

## 5. Syntax and rules

```text
f(*items)    [*a, *b]    first, *rest = x    def f(*args)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Merge

```python
print([*range(3), *"ab"])
```

### Example 2: Call

```python
nums = [3, 9, 4]
print(max(*nums))
```

### Example 3: Copy with change

```python
x = [1, 2, 3]
print([0, *x[1:]])
```

### Example 4: Practice

Combine three different iterables into one list using `*`.

---

## 8. Common mistakes

### Mistake 1: Using `*` on a non-iterable.

### Mistake 2: Confusing `*` and `**`.

### Mistake 3: Using a bare `*a` as a statement.

---

## 9. Edge cases

### 1. `*` unpacks any iterable.

### 2. Order of items is kept.

### 3. In calls, multiple `*` are allowed.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Extended Unpacking | In assignments |
| *args | In definitions |
| Dictionary Unpacking with ** | For mappings |
| Iterable Unpacking | Basics |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `*` in all four places.
- [ ] I know the difference from `**`.
