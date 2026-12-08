---
title: "continue"
type: python-concept
level: 2
topic: 7
tags: [continue]
---

## 1. What is it?

**`continue` skips the rest of the current pass and jumps to the next one.**

```python
for n in range(1, 6):
    if n % 2 == 0:
        continue
    print(n)
```

Output:

```text
1
3
5
```

---

## 2. Why does it exist?

It avoids deep nesting when some items should simply be ignored.

---

## 3. When should I use it?

Use it to skip invalid data, blank lines, or special cases at the top of a loop body.

---

## 4. How does it work?

- In a `for` loop, Python goes to the next item.
- In a `while` loop, Python re-tests the condition. Update your counter **before** `continue`, or you risk an infinite loop.

```python
i = 0
while i < 5:
    i += 1
    if i == 3:
        continue
    print(i)
```

Output:

```text
1
2
4
5
```

### Guard-style code

```python
for line in lines:
    line = line.strip()
    if not line:
        continue
    process(line)
```

---

## 5. Syntax and rules

```text
continue
```

Only valid inside a loop.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Skip negatives

```python
nums = [4, -2, 7, -1]
total = 0
for n in nums:
    if n < 0:
        continue
    total += n
print(total)
```

Output:

```text
11
```

### Example 2: Skip comments

```python
for line in ["# note", "x = 1", "", "y = 2"]:
    if not line or line.startswith("#"):
        continue
    print(line)
```

### Example 3: Skip one value

```python
for ch in "banana":
    if ch == "a":
        continue
    print(ch, end="")
```

Output:

```text
bnn
```

### Example 4: Practice

Print the numbers 1 to 20 except multiples of 3.

---

## 8. Common mistakes

### Mistake 1: `continue` before updating a `while` counter

Infinite loop.

### Mistake 2: Overusing it

Sometimes a plain `if` is clearer.

### Mistake 3: Confusing with `break`

`continue` does not leave the loop.

---

## 9. Edge cases

### 1. In nested loops it affects only the inner loop.

### 2. `finally` still runs

With `try/finally` inside the loop.

### 3. Works in comprehensions? No

Use a condition instead.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| break | Leave the loop |
| pass | Do nothing |
| Loops | for and while |
| Comprehension conditions | Filter without `continue` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can skip items with `continue`.
- [ ] I update counters before `continue`.
