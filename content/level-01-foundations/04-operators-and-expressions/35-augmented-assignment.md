---
title: "Augmented Assignment"
type: python-concept
level: 1
topic: 4
tags: [augmented-assignment]
---

## 1. What is it?

**Augmented assignment combines an operation and an assignment in one step: `x += 1` means "add 1 to x and store it back in x".**

| Operator | Same as |
|---|---|
| `+=` | `x = x + y` |
| `-=` | `x = x - y` |
| `*=` | `x = x * y` |
| `/=` | `x = x / y` |
| `//=` | `x = x // y` |
| `%=` | `x = x % y` |
| `**=` | `x = x ** y` |
| `&=`, `\|=`, `^=` | bitwise forms |
| `<<=`, `>>=` | shift forms |
| `@=` | matrix multiply form |

---

## 2. Why does it exist?

It shortens code, avoids repeating the variable name, and for mutable types can modify the object in place.

---

## 3. When should I use it?

Use it for counters, totals, scaling values, extending lists, and flag updates.

---

## 4. How does it work?

### Numbers

```python
score = 10
score += 5       # 15
score *= 2       # 30
score //= 4      # 7
print(score)
```

### Strings and lists

```python
word = "py"
word += "thon"          # "python"

nums = [1]
nums += [2, 3]          # [1, 2, 3]
nums *= 2               # [1, 2, 3, 1, 2, 3]
```

### In place or new object?

| Type | `+=` behaviour |
|---|---|
| `int`, `str`, `tuple` | Creates a new object and rebinds the name |
| `list`, `set`, `dict` (`\|=`) | Changes the same object |

```python
a = [1]
b = a
a += [2]
print(b)             # [1, 2]  (shared object changed)

s = "hi"
t = s
s += "!"
print(t)             # hi
```

### Evaluated once

In `data[next_index()] += 1`, the index function is called only once.

### Special methods

`+=` calls `__iadd__` if it exists, otherwise `__add__`.

---

## 5. Syntax and rules

```text
target op= expression
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Total

```python
total = 0
for price in [120, 80, 50]:
    total += price
print(total)
```

### Example 2: Countdown

```python
n = 3
while n > 0:
    print(n)
    n -= 1
```

### Example 3: Trap with `+=` on lists in functions

```python
def add(item, bucket=[]):
    bucket += [item]
    return bucket

print(add(1))
print(add(2))
```

Output:

```text
[1]
[1, 2]
```

### Example 4: Practice

Use `+=` to build the string `"1-2-3-4-5"` in a loop.

---

## 8. Common mistakes

### Mistake 1: Using `++`

Does not exist.

### Mistake 2: Using `+=` on an undefined variable

`NameError`.

### Mistake 3: Not noticing in-place change for lists

Other names see the change.

---

## 9. Edge cases

### 1. Inside functions

`total += 1` on a global needs `global total`.

### 2. `tuple += ` makes a new tuple

Even though it looks like change.

### 3. Strings in long loops

Prefer `"".join()`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Assignment Operators | The family |
| Mutable / Immutable | Controls behaviour |
| __iadd__ | In-place special method |
| global / nonlocal | Needed to update outer names |
| join() | Better for strings |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use all augmented operators.
- [ ] I understand in-place vs new object.
- [ ] I can avoid the mutable default trap.
