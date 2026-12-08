---
title: "range"
type: python-concept
level: 1
topic: 3
tags: [range]
---

## 1. What is it?

**`range` is a data type that represents an immutable sequence of numbers, usually used in loops.**

```python
r = range(5)
print(list(r))
```

Output:

```text
[0, 1, 2, 3, 4]
```

A `range` does not store every number. It stores only the start, stop and step, so it uses very little memory.

---

## 2. Why does it exist?

Counting loops are very common. `range` lets you loop a certain number of times, or over a pattern of numbers, without building a big list.

---

## 3. When should I use it?

Use `range` to:

- Repeat something a number of times.
- Loop with an index.
- Count up, count down or skip by steps.

---

## 4. How does it work?

### Three forms

```python
range(stop)                # 0 up to stop-1
range(start, stop)         # start up to stop-1
range(start, stop, step)   # with step
```

```python
print(list(range(3)))            # [0, 1, 2]
print(list(range(2, 6)))         # [2, 3, 4, 5]
print(list(range(0, 10, 3)))     # [0, 3, 6, 9]
print(list(range(5, 0, -1)))     # [5, 4, 3, 2, 1]
```

The `stop` value is **never included**.

### Using it in a loop

```python
for i in range(1, 4):
    print("Round", i)
```

Output:

```text
Round 1
Round 2
Round 3
```

### It acts like a sequence

```python
r = range(10, 20, 2)
print(len(r))       # 5
print(r[0], r[-1])  # 10 18
print(14 in r)      # True
print(r.start, r.stop, r.step)
```

---

## 5. Syntax and rules

```text
range(stop)
range(start, stop[, step])
```

Rules:

1. All arguments must be integers.
2. `step` cannot be `0` (raises `ValueError`).
3. With a negative step, `start` must be larger than `stop`.

---

## 6. Parameters and return values

| Attribute | Meaning |
|---|---|
| `.start` | First value |
| `.stop` | Stop value (not included) |
| `.step` | Gap between values |

---

## 7. My practical examples

### Example 1: Multiplication table

```python
n = 7
for i in range(1, 6):
    print(n, "x", i, "=", n * i)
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
for i in range(3, 0, -1):
    print(i)
print("Go!")
```

### Example 4: Practice

Use `range` to print the sum of all numbers from 1 to 100.

---

## 8. Common mistakes

### Mistake 1: Expecting the stop value to be included

`range(1, 5)` stops at 4.

### Mistake 2: Using floats

`range(0, 1, 0.1)` fails. Use a list comprehension or `numpy.arange`.

### Mistake 3: Wrong direction

`range(5, 1)` is empty; use a step of `-1`.

---

## 9. Edge cases

### 1. Huge ranges are cheap

`range(10**12)` uses almost no memory.

### 2. Empty range

`range(0)` has no items and does nothing in a loop.

### 3. Slicing a range gives a range

`range(10)[2:5]` is `range(2, 5)`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| for loop | Common user of range |
| list() | Turns a range into a list |
| Sequence | Ordered collection |
| enumerate() | Gives index and value together |
| Lazy evaluation | Values created when needed |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use all three forms of range.
- [ ] I can count down with a negative step.
- [ ] I know range does not store all numbers.
