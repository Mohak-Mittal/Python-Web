---
title: "List Unpacking"
type: python-concept
level: 2
topic: 9
tags: [list-unpacking]
---

## 1. What is it?

**List unpacking assigns the items of a list to several variables at once.**

```python
a, b, c = [1, 2, 3]
print(a, b, c)
```

Output:

```text
1 2 3
```

---

## 2. Why does it exist?

It replaces `x[0]`, `x[1]`, `x[2]` with named variables, making code clearer.

---

## 3. When should I use it?

Use it for fixed-size lists, to take the first or last items, and to pass items as arguments.

---

## 4. How does it work?

```python
first, second = ["x", "y"]
head, *tail = [1, 2, 3, 4]         # head=1, tail=[2, 3, 4]
*init, last = [1, 2, 3, 4]         # init=[1, 2, 3], last=4
a, *mid, z = [1, 2, 3, 4, 5]       # mid=[2, 3, 4]
```

### Spread in calls

```python
nums = [1, 2, 3]
print(*nums)                 # 1 2 3

def add(a, b, c):
    return a + b + c
print(add(*nums))            # 6
```

### Build lists with unpacking

```python
x = [1, 2]
y = [0, *x, 3]               # [0, 1, 2, 3]
```

### Swap

```python
a, b = b, a
```

---

## 5. Syntax and rules

```text
a, b = my_list
first, *rest = my_list
[a, b] = my_list
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Head and tail

```python
head, *tail = "python"
print(head, tail)
```

### Example 2: Ignore items

```python
name, _, city = ["Asha", 21, "Delhi"]
print(name, city)
```

### Example 3: Function args

```python
point = [3, 4]
print(pow(*point))
```

Output:

```text
81
```

### Example 4: Practice

Split a list into its first item, middle items and last item.

---

## 8. Common mistakes

### Mistake 1: Wrong count

`ValueError`.

### Mistake 2: Two starred names.

### Mistake 3: Unpacking `None`

`TypeError`.

---

## 9. Edge cases

### 1. `*rest` is always a list, possibly empty.

### 2. Works with any iterable.

### 3. Nested unpacking is possible.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Iterable Unpacking | Loop chapter |
| Tuple Unpacking | Tuple topic |
| *args | Collect arguments |
| Nested Unpacking | Inner structures |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can unpack with `*`.
- [ ] I can spread lists in calls and literals.
