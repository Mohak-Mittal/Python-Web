---
title: "for Loop"
type: python-concept
level: 2
topic: 7
tags: [for-loop]
---

## 1. What is it?

**A `for` loop repeats a block of code once for each item in a sequence (or any iterable).**

```python
for fruit in ["apple", "banana", "cherry"]:
    print(fruit)
```

Output:

```text
apple
banana
cherry
```

---

## 2. Why does it exist?

Doing the same task for many items by copying code is slow and error-prone. A loop does it with a few lines.

---

## 3. When should I use it?

Use `for` when you know what to loop over: a list, string, dictionary, range, file lines or any iterable. Use `while` when you loop until a condition changes.

---

## 4. How does it work?

1. Python gets an iterator from the iterable.
2. It takes the next item and assigns it to the loop variable.
3. It runs the block.
4. It repeats until there are no items left.

```python
total = 0
for n in [4, 6, 10]:
    total += n
print(total)
```

Output:

```text
20
```

The loop variable keeps its last value after the loop ends.

```python
for i in range(3):
    pass
print(i)       # 2
```

---

## 5. Syntax and rules

```text
for variable in iterable:
    statements
else:
    statements_if_no_break
```

The `else` part is optional (see Loop else).

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Squares

```python
for n in range(1, 6):
    print(n, n * n)
```

### Example 2: Letters

```python
for ch in "cat":
    print(ch.upper())
```

### Example 3: Key and value

```python
ages = {"Asha": 21, "Ravi": 25}
for name, age in ages.items():
    print(name, age)
```

### Example 4: Practice

Print the sum of all even numbers from 1 to 50 using a `for` loop.

---

## 8. Common mistakes

### Mistake 1: Changing a list while looping over it

Items can be skipped. Loop over a copy.

### Mistake 2: Forgetting the colon

`SyntaxError`.

### Mistake 3: Using `range(len(x))` when not needed

Loop directly over `x`.

---

## 9. Edge cases

### 1. Empty iterable

The body never runs.

### 2. Loop variable leaks

It remains after the loop.

### 3. Generators are used up

A second loop over them gives nothing.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| while Loop | Condition-based loop |
| range() | Number sequences |
| enumerate() / zip() | Helpers |
| Iterables and Iterators | How `for` works inside |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can loop over lists, strings, dicts and ranges.
- [ ] I avoid changing the list I loop over.
