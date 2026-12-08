---
title: "Negative Indexing"
type: python-concept
level: 2
topic: 9
tags: [negative-indexing]
---

## 1. What is it?

**Negative indexing counts items from the end of the list: `-1` is the last item.**

```python
nums = [10, 20, 30, 40]
print(nums[-1], nums[-2])
```

Output:

```text
40 30
```

---

## 2. Why does it exist?

You often need the last items without knowing the length.

---

## 3. When should I use it?

Use it for the last item, the last few items (with slicing), and reverse access.

---

## 4. How does it work?

`x[-k]` is the same as `x[len(x) - k]`.

```python
x = ["a", "b", "c", "d"]
print(x[-1], x[-4])          # d a
print(x[-2:])                # ['c', 'd']
print(x[:-1])                # ['a', 'b', 'c']
print(x[::-1])               # ['d', 'c', 'b', 'a']
# x[-5]                      # IndexError
```

### Change from the end

```python
x[-1] = "z"
print(x)                     # ['a', 'b', 'c', 'z']
```

---

## 5. Syntax and rules

```text
my_list[-1]     last item
my_list[-n]     first item (n = length)
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Last item

```python
stack = [1, 2, 3]
print(stack[-1])
```

### Example 2: Last three

```python
print([1, 2, 3, 4, 5][-3:])
```

Output:

```text
[3, 4, 5]
```

### Example 3: Swap ends

```python
x = [1, 2, 3]
x[0], x[-1] = x[-1], x[0]
print(x)
```

### Example 4: Practice

Print the last two items of a list without using `len()`.

---

## 8. Common mistakes

### Mistake 1: Using `-0`

It is the first item.

### Mistake 2: Going past `-len(x)`

`IndexError`.

### Mistake 3: Indexing an empty list with `-1`

`IndexError`.

---

## 9. Edge cases

### 1. Works with slices too.

### 2. `x[-1]` on a one-item list is the first item.

### 3. Same rules for strings and tuples.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Positive Indexing | From the start |
| List Slicing | Ranges |
| pop() | Remove the last item |
| Reversing | `[::-1]` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use negative indexes.
- [ ] I can read the end of a list.
