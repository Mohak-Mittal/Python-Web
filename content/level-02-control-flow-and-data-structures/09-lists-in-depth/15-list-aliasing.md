---
title: "List Aliasing"
type: python-concept
level: 2
topic: 9
tags: [list-aliasing]
---

## 1. What is it?

**List aliasing means two names refer to the same list object. Changing the list through one name changes it for the other.**

```python
a = [1, 2, 3]
b = a
b.append(4)
print(a)
```

Output:

```text
[1, 2, 3, 4]
```

---

## 2. Why does it exist?

Assignment in Python copies the **reference**, not the data. Knowing this prevents surprising bugs.

---

## 3. When should I use it?

Be aware of aliasing when passing lists to functions, storing them in objects and "copying" lists.

---

## 4. How does it work?

```text
a ──┐
    ├──► [1, 2, 3, 4]
b ──┘
```

```python
a = [1, 2]
b = a
print(a is b)                # True
print(id(a) == id(b))        # True
```

### Functions modify the caller's list

```python
def add_item(lst):
    lst.append("x")

data = []
add_item(data)
print(data)                  # ['x']
```

### Make an independent copy

```python
b = a.copy()          # or list(a) or a[:]
print(a is b)         # False
```

### Rebinding does not alias

```python
b = [9]              # b now points to a new list; a unchanged
```

---

## 5. Syntax and rules

```text
b = a           # alias
b = a.copy()    # new list
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Surprise

```python
x = [1, 2]
y = x
y[0] = 99
print(x)
```

### Example 2: Safe function

```python
def with_tax(prices):
    prices = prices.copy()
    prices.append(0)
    return prices
```

### Example 3: Check

```python
a = [1]
b = [1]
print(a == b, a is b)
```

### Example 4: Practice

Show that `a += [3]` changes an alias but `a = a + [3]` does not.

---

## 8. Common mistakes

### Mistake 1: Thinking `b = a` copies the list.

### Mistake 2: Modifying arguments unintentionally.

### Mistake 3: Using mutable defaults.

---

## 9. Edge cases

### 1. Aliases include list items: `a[0] is b[0]` for shallow copies.

### 2. Immutable values (numbers, strings) cannot show aliasing effects.

### 3. `a += x` mutates; `a = a + x` rebinds.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Shallow Copy | Independent outer list |
| Deep Copy | Independent everything |
| Mutable Data Types | Why it matters |
| id() / is | Check identity |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can explain aliasing.
- [ ] I can copy lists when needed.
