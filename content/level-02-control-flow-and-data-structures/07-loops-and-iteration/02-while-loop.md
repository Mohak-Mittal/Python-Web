---
title: "while Loop"
type: python-concept
level: 2
topic: 7
tags: [while-loop]
---

## 1. What is it?

**A `while` loop repeats a block as long as its condition is true.**

```python
count = 3
while count > 0:
    print(count)
    count -= 1
print("Liftoff!")
```

Output:

```text
3
2
1
Liftoff!
```

---

## 2. Why does it exist?

Sometimes you do not know in advance how many times to repeat: reading until the user types "quit", retrying until success, waiting for an event.

---

## 3. When should I use it?

Use `while` for repetition that depends on a changing condition. Use `for` when looping over known items.

---

## 4. How does it work?

1. Test the condition.
2. If true, run the block and go back to step 1.
3. If false, leave the loop.

Something inside the loop must change the condition, or it never ends.

```python
answer = ""
while answer != "yes":
    answer = input("Type yes: ")
```

### Counting pattern

```python
i = 1
while i <= 5:
    print(i, end=" ")
    i += 1
```

Output:

```text
1 2 3 4 5 
```

---

## 5. Syntax and rules

```text
while condition:
    statements
else:
    statements_if_no_break
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Sum until 0

```python
total = 0
n = int(input("Number (0 to stop): "))
while n != 0:
    total += n
    n = int(input("Number (0 to stop): "))
print(total)
```

### Example 2: Halving

```python
x = 100
steps = 0
while x > 1:
    x //= 2
    steps += 1
print(steps)
```

Output:

```text
6
```

### Example 3: Retry

```python
attempts = 0
while attempts < 3:
    attempts += 1
    print("Try", attempts)
```

### Example 4: Practice

Use a `while` loop to print the digits of 1234 in reverse.

---

## 8. Common mistakes

### Mistake 1: Forgetting to update the variable

Infinite loop.

### Mistake 2: Off-by-one conditions

`<` vs `<=`.

### Mistake 3: Using `while` when `for` is simpler

Prefer `for` for fixed collections.

---

## 9. Edge cases

### 1. The condition is tested before each pass

It may never run.

### 2. `while True` with `break` is common.

### 3. `while` can have an `else` too.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| for Loop | Item-based loop |
| Infinite Loops | Loops that never end |
| break / continue | Control the loop |
| Walrus operator | `while (line := f.readline()):` |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write counting and input loops.
- [ ] I always update the condition.
