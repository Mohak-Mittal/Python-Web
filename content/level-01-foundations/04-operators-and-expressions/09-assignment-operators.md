---
title: "Assignment Operators"
type: python-concept
level: 1
topic: 4
tags: [assignment-operators]
---

## 1. What is it?

**Assignment operators store a value in a variable. The basic one is `=`, and there are shortcut forms like `+=` that update a variable using its own value.**

| Operator | Same as |
|---|---|
| `x = 5` | assign |
| `x += 3` | `x = x + 3` |
| `x -= 3` | `x = x - 3` |
| `x *= 3` | `x = x * 3` |
| `x /= 3` | `x = x / 3` |
| `x //= 3` | `x = x // 3` |
| `x %= 3` | `x = x % 3` |
| `x **= 3` | `x = x ** 3` |
| `x &= 3` | `x = x & 3` |
| `x \|= 3` | `x = x \| 3` |
| `x ^= 3` | `x = x ^ 3` |
| `x >>= 3` | `x = x >> 3` |
| `x <<= 3` | `x = x << 3` |
| `x := 3` | assignment expression (walrus) |

---

## 2. Why does it exist?

Updating a value is so common that shortcuts make code shorter and clearer.

---

## 3. When should I use it?

Use them for counters, running totals, scaling values, string building and bit manipulation.

---

## 4. How does it work?

### Examples

```python
x = 10
x += 5      # 15
x -= 3      # 12
x *= 2      # 24
x //= 5     # 4
x **= 2     # 16
x %= 5      # 1
print(x)
```

### With strings and lists

```python
msg = "Hi"
msg += "!"          # "Hi!"

items = [1]
items += [2, 3]     # extends the same list
print(msg, items)
```

### Mutable vs immutable

For immutable types `x += y` creates a new object and rebinds `x`. For lists, `+=` changes the list in place.

```python
a = [1]
b = a
a += [2]
print(b)        # [1, 2]   same object

c = (1,)
d = c
c += (2,)
print(d)        # (1,)     unchanged
```

---

## 5. Syntax and rules

```text
target OP= expression
```

The target is evaluated once.

---

## 6. Parameters and return values

Not applicable. See the Augmented Assignment note for more details.

---

## 7. My practical examples

### Example 1: Counter

```python
count = 0
for _ in range(5):
    count += 1
print(count)
```

### Example 2: Compound growth

```python
value = 1000
for year in range(3):
    value *= 1.1
print(round(value, 2))
```

Output:

```text
1331.0
```

### Example 3: Build text

```python
line = ""
for i in range(3):
    line += str(i) + ","
print(line)
```

### Example 4: Practice

Use `+=`, `-=`, `*=` and `//=` on one variable and print it after each step.

---

## 8. Common mistakes

### Mistake 1: Using `x =+ 1`

This is `x = +1`, not an increment.

### Mistake 2: Using `++` or `--`

Not in Python. Write `x += 1`.

### Mistake 3: Using augmented assignment on undefined names

`total += 1` fails if `total` does not exist.

---

## 9. Edge cases

### 1. Lists change in place with `+=`

Strings and tuples do not.

### 2. Inside functions

`count += 1` on a global needs the `global` keyword.

### 3. `x /= 2` makes x a float

Even if x was int.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| = Assignment | Basic form |
| Augmented Assignment | Detailed note |
| Walrus operator | `:=` |
| Mutable / immutable | Affects `+=` behaviour |
| __iadd__ | In-place special method |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use all assignment operators.
- [ ] I know `++` does not exist.
- [ ] I understand in-place vs rebinding.
