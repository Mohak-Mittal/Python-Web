---
title: "Side Effects"
type: python-concept
level: 3
topic: 15
tags: [side-effects]
---

## 1. What is it?

**A side effect is anything a function does besides returning a value: printing, changing a variable outside, modifying an argument, writing a file.**

```python
def add_item(lst, x):
    lst.append(x)          # side effect: changes the caller's list
    return None
```

---

## 2. Why does it exist?

Side effects make behaviour depend on history and order, which makes bugs hard to find.

---

## 3. When should I use it?

Limit them, make them obvious, and keep them in a few well-named places.

---

## 4. How does it work?

### Examples

```python
def a(): print("hi")                  # output
def b(): global x; x = 1              # global state
def c(lst): lst.sort()                # mutates argument
def d(): open("f.txt", "w").close()   # file
```

### Common bug

```python
nums = [3, 1, 2]
sorted_nums = nums.sort()      # sort() has a side effect and returns None
```

### Side-effect-free alternatives

```python
nums = [3, 1, 2]
sorted_nums = sorted(nums)     # new list, nums unchanged
```

### Document side effects

State clearly in docstrings: "Modifies the list in place."

### Python naming habit

Methods that mutate return `None` (`list.sort`, `append`, `reverse`); functions that copy return new values (`sorted`, `reversed`).

---

## 5. Syntax and rules

```text
output | mutation | global state | I/O | exceptions
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Mutation

```python
def double_all(lst):
    for i in range(len(lst)):
        lst[i] *= 2
data = [1, 2]
double_all(data)
print(data)
```

### Example 2: No side effect

```python
def doubled(lst):
    return [x * 2 for x in lst]
data = [1, 2]
print(doubled(data), data)
```

### Example 3: Spot them

```python
def f(items):
    items.append(1)       # side effect
    print(len(items))     # side effect
    return len(items)
```

### Example 4: Practice

List all side effects in a short function you wrote.

---

## 8. Common mistakes

### Mistake 1: Hidden side effects.

### Mistake 2: Modifying arguments unexpectedly.

### Mistake 3: Using `x = lst.sort()`.

---

## 9. Edge cases

### 1. Raising exceptions is also an effect.

### 2. Logging is a side effect.

### 3. Reading mutable global data makes a function impure.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Pure Functions | No side effects |
| Impure Functions | Have them |
| Immutability | Prevents some |
| Mutable Data Types | Source of many |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can list side effects.
- [ ] I prefer copy-returning functions.
