---
title: "Multiple Assignment"
type: python-concept
level: 1
topic: 2
tags: [multiple-assignment]
---

## 1. What is it?

**Multiple assignment lets you give values to several variables in a single line.**

```python
a, b, c = 1, 2, 3
```

After this line `a` is 1, `b` is 2 and `c` is 3.

This works because Python **unpacks** the values on the right into the names on the left.

---

## 2. Why does it exist?

It makes code short and readable, and it enables a famous trick: swapping two variables without a temporary variable.

---

## 3. When should I use it?

Use it to:

- Set up several related variables at once.
- Swap values.
- Take apart a tuple or list returned from a function.
- Loop over pairs, like `for key, value in data.items()`.

---

## 4. How does it work?

### Basic form

```python
x, y = 10, 20
print(x, y)
```

Python builds the tuple `(10, 20)` on the right and unpacks it to `x` and `y`.

### Swapping

```python
a, b = 5, 9
a, b = b, a
print(a, b)
```

Output:

```text
9 5
```

### From a list or string

```python
first, second, third = [7, 8, 9]
c1, c2, c3 = "abc"
print(first, c2)
```

Output:

```text
7 b
```

### Catch the rest with `*`

```python
first, *rest = [1, 2, 3, 4]
print(first)
print(rest)
```

Output:

```text
1
[2, 3, 4]
```

### Same value to many names

```python
x = y = z = 0
```

(See the Chained Assignment note.)

---

## 5. Syntax and rules

```text
name1, name2, ... = value1, value2, ...
name1, name2, ... = iterable
first, *others = iterable
```

Rules:

1. The number of names must match the number of values (unless you use `*`).
2. Only one starred name is allowed.
3. The right side can be any iterable.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Coordinates

```python
x, y = 4, 7
print("Point:", x, y)
```

### Example 2: Function returning two values

```python
def min_max(numbers):
    return min(numbers), max(numbers)

low, high = min_max([4, 1, 9, 6])
print(low, high)
```

Output:

```text
1 9
```

### Example 3: Ignore a value

```python
name, _, city = ("Asha", 22, "Delhi")
print(name, city)
```

### Example 4: Practice

Write a function that returns the sum and the average of a list and unpack both in one line.

---

## 8. Common mistakes

### Mistake 1: Mismatched counts

`a, b = 1, 2, 3` raises `ValueError: too many values to unpack`.

### Mistake 2: Forgetting commas

`a b = 1 2` is a syntax error.

### Mistake 3: Using two starred names

`*a, *b = x` is not allowed.

---

## 9. Edge cases

### 1. Right side is evaluated fully first

That is why swapping works.

### 2. Strings unpack by character

`a, b = "hi"` gives `a = "h"`, `b = "i"`.

### 3. Unpacking a dictionary gives keys

`a, b = {"x": 1, "y": 2}` sets `a = "x"`, `b = "y"`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Unpacking | Splitting a sequence into names |
| Tuple | Often used behind the scenes |
| Starred expression | Collects extra items with `*` |
| Chained Assignment | One value to many names |
| Swap | Exchange two values |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can unpack tuples, lists and strings.
- [ ] I can swap two variables in one line.
- [ ] I can use a starred name.
