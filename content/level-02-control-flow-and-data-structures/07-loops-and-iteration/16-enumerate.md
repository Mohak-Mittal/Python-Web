---
title: "enumerate()"
type: python-function
level: 2
topic: 7
tags: [enumerate]
---

## 1. What is it?

**`enumerate()` gives you both the position and the item while looping.**

```python
for i, name in enumerate(["Asha", "Ravi"]):
    print(i, name)
```

Output:

```text
0 Asha
1 Ravi
```

---

## 2. Why does it exist?

It replaces the clumsy `range(len(x))` and `x[i]` pattern with something readable.

---

## 3. When should I use it?

Use it whenever you need the number of the item as well as the item: numbering lines, finding positions, showing progress.

---

## 4. How does it work?

`enumerate(iterable, start=0)` returns pairs `(index, item)`.

```python
for number, line in enumerate(["a", "b", "c"], start=1):
    print(f"{number}. {line}")
```

Output:

```text
1. a
2. b
3. c
```

### Works with any iterable

```python
for i, ch in enumerate("hi"):
    print(i, ch)
```

### Find positions

```python
nums = [5, 8, 5]
positions = [i for i, n in enumerate(nums) if n == 5]
print(positions)
```

Output:

```text
[0, 2]
```

### Convert to list

```python
print(list(enumerate("ab")))
```

Output:

```text
[(0, 'a'), (1, 'b')]
```

---

## 5. Syntax and rules

```text
enumerate(iterable, start=0)
```

---

## 6. Parameters and return values

| Parameter | Meaning |
|---|---|
| `iterable` | Any iterable |
| `start` | First number (default 0) |

Returns a lazy iterator of `(index, item)` tuples.

---

## 7. My practical examples

### Example 1: Numbered list

```python
tasks = ["write", "test", "ship"]
for i, t in enumerate(tasks, 1):
    print(f"{i}) {t}")
```

### Example 2: Change a list

```python
nums = [1, 2, 3]
for i, n in enumerate(nums):
    nums[i] = n * n
print(nums)
```

### Example 3: Even-index items

```python
for i, ch in enumerate("abcdef"):
    if i % 2 == 0:
        print(ch, end="")
```

### Example 4: Practice

Print the line number of each line that contains the word "python".

---

## 8. Common mistakes

### Mistake 1: Forgetting the tuple unpack

`for x in enumerate(a)` gives tuples.

### Mistake 2: Using `start` as the index into the list

It only changes the number shown.

### Mistake 3: Wrong order

It is `(index, item)`.

---

## 9. Edge cases

### 1. It is lazy

Use `list()` to see all pairs.

### 2. Works with files

`enumerate(open(...))`.

### 3. Single use

The enumerate object can be consumed once.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Index-Based Iteration | The older style |
| zip() | Parallel iteration |
| range() | Number sequences |
| List Comprehensions | Often use enumerate |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `enumerate` with `start`.
- [ ] I can find positions with it.
