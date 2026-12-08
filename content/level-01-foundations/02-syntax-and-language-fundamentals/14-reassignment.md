---
title: "Reassignment"
type: python-concept
level: 1
topic: 2
tags: [reassignment]
---

## 1. What is it?

**Reassignment means giving an existing variable a new value.**

```python
score = 10
score = 15      # reassignment
```

The name `score` first pointed to `10`. Now it points to `15`. The old value `10` is not changed; the name just points somewhere else.

---

## 2. Why does it exist?

Programs change over time: counters go up, totals grow, states update. Reassignment lets a variable track those changes.

---

## 3. When should I use it?

Use reassignment to:

- Update counters and totals.
- Replace a value after processing it.
- Keep the latest result of a loop.
- Change a flag, such as `found = True`.

---

## 4. How does it work?

### Step by step

```python
level = 1
print(level)

level = level + 1
print(level)
```

Output:

```text
1
2
```

### What happens in memory

```text
Before:  level ──► 1
After:   level ──► 2     (1 is no longer used by this name)
```

When no name refers to an object any more, Python can free that memory.

### Type can change too

```python
data = 42
data = "forty-two"
print(data)
```

Python allows this because variables are only labels.

### Short forms

```python
count = 5
count += 2    # same as count = count + 2
count *= 3    # same as count = count * 3
print(count)
```

Output:

```text
21
```

---

## 5. Syntax and rules

```text
name = new_value
name += value        # augmented assignment
```

Rules:

1. The old value does not matter, the name simply moves.
2. The right side may use the old value.
3. Reassignment inside a function creates a local name unless you use `global` or `nonlocal`.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Running total

```python
total = 0
for price in [100, 250, 75]:
    total = total + price
print(total)
```

Output:

```text
425
```

### Example 2: Track the largest

```python
numbers = [4, 9, 2, 7]
biggest = numbers[0]

for n in numbers:
    if n > biggest:
        biggest = n

print(biggest)
```

Output:

```text
9
```

### Example 3: Reassigning does not change the old object

```python
x = [1, 2]
y = x
x = [9]
print(y)
```

Output:

```text
[1, 2]
```

### Example 4: Practice

Write a loop that doubles a number five times, printing it each time.

---

## 8. Common mistakes

### Mistake 1: Overwriting a value you still need

Save the old value in another variable first.

### Mistake 2: Reassigning a built-in name

`len = 5` hides the real `len` function.

### Mistake 3: Confusing reassignment with mutation

`x = [9]` makes a new list. `x.append(9)` changes the same list.

---

## 9. Edge cases

### 1. Name reuse in loops

The loop variable stays after the loop finishes, holding the last value.

### 2. Rebinding in functions

Reassigning a parameter does not change the caller's variable.

### 3. Constants by convention

Python will let you reassign `MAX_SIZE`, but you should not.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Assignment | Creating the link between name and value |
| Augmented Assignment | `+=`, `-=`, `*=` and others |
| Mutation | Changing an object in place |
| Garbage collection | Freeing unreferenced objects |
| Scope | Which name you are changing |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can update variables in loops.
- [ ] I understand rebinding versus mutation.
- [ ] I can use augmented assignment.
