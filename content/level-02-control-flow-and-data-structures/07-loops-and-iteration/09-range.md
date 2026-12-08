---
title: "range()"
type: python-function
level: 2
topic: 7
tags: [range]
---

## 1. What is it?

**`range()` produces a sequence of integers, usually to control how many times a `for` loop runs.**

```python
for i in range(3):
    print(i)
```

Output:

```text
0
1
2
```

---

## 2. Why does it exist?

Counting loops are very common. `range` creates the numbers without storing them all in memory.

---

## 3. When should I use it?

Use it for repeating something N times, for index-based loops, and for stepping by a fixed amount.

---

## 4. How does it work?

Three forms:

```python
range(stop)                 # 0 .. stop-1
range(start, stop)          # start .. stop-1
range(start, stop, step)    # with a step
```

```python
print(list(range(5)))             # [0, 1, 2, 3, 4]
print(list(range(2, 8)))          # [2, 3, 4, 5, 6, 7]
print(list(range(0, 10, 3)))      # [0, 3, 6, 9]
print(list(range(5, 0, -1)))      # [5, 4, 3, 2, 1]
```

`stop` is never included.

### Range is lazy and sequence-like

```python
r = range(10, 20, 2)
print(len(r), r[0], r[-1], 14 in r)    # 5 10 18 True
```

### Only integers

```python
# range(0, 1, 0.1)    # TypeError
```

---

## 5. Syntax and rules

```text
range(stop)
range(start, stop[, step])
```

`step` cannot be `0`. For counting down, use a negative step and `start > stop`.

---

## 6. Parameters and return values

Returns a `range` object (immutable sequence). Convert with `list(range(...))` to see values.

---

## 7. My practical examples

### Example 1: Table

```python
for i in range(1, 6):
    print(7, "x", i, "=", 7 * i)
```

### Example 2: Even numbers

```python
print(list(range(0, 11, 2)))
```

Output:

```text
[0, 2, 4, 6, 8, 10]
```

### Example 3: Countdown

```python
for n in range(5, 0, -1):
    print(n, end=" ")
```

Output:

```text
5 4 3 2 1 
```

### Example 4: Practice

Sum all numbers from 1 to 100 using `range`.

---

## 8. Common mistakes

### Mistake 1: Expecting `stop` to be included

`range(1, 5)` ends at 4.

### Mistake 2: Using floats

Not allowed.

### Mistake 3: Wrong direction

`range(5, 1)` is empty.

---

## 9. Edge cases

### 1. Huge ranges are cheap

`range(10**12)` uses little memory.

### 2. Slicing a range gives a range.

### 3. `range(0)` is empty.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| for Loop | Main user of range |
| Index-Based Iteration | `range(len(x))` |
| list() | Converts to a list |
| enumerate() | Often better than range(len()) |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use all three forms.
- [ ] I can count up and down.
