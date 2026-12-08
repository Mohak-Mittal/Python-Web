---
title: "break"
type: python-concept
level: 2
topic: 7
tags: [break]
---

## 1. What is it?

**`break` stops the nearest loop immediately and continues with the code after it.**

```python
for n in range(10):
    if n == 4:
        break
    print(n)
print("done")
```

Output:

```text
0
1
2
3
done
```

---

## 2. Why does it exist?

Once you have found what you need, there is no reason to keep looping.

---

## 3. When should I use it?

Use `break` to stop searching, leave `while True` loops, or stop on an error condition.

---

## 4. How does it work?

- `break` ends only the **innermost** loop that contains it.
- Code after the loop then runs.
- A loop's `else` block is skipped when `break` runs.

```python
names = ["Asha", "Ravi", "Meena"]
for name in names:
    if name == "Ravi":
        print("Found Ravi")
        break
else:
    print("Not found")
```

Output:

```text
Found Ravi
```

### Leaving two loops

```python
def find(grid, target):
    for r, row in enumerate(grid):
        for c, value in enumerate(row):
            if value == target:
                return (r, c)
    return None
```

Using `return` in a function is the cleanest way to exit nested loops.

---

## 5. Syntax and rules

```text
break
```

Only valid inside `for` or `while`.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: First even

```python
for n in [3, 7, 8, 9]:
    if n % 2 == 0:
        print("first even:", n)
        break
```

### Example 2: Menu

```python
while True:
    c = input("1) Hi  2) Quit: ")
    if c == "2":
        break
    print("Hi!")
```

### Example 3: Prime check

```python
n = 29
for d in range(2, int(n ** 0.5) + 1):
    if n % d == 0:
        print("not prime")
        break
else:
    print("prime")
```

### Example 4: Practice

Read numbers until the user types a negative number, then print their sum.

---

## 8. Common mistakes

### Mistake 1: Using `break` outside a loop

`SyntaxError`.

### Mistake 2: Expecting it to leave all nested loops

It leaves one.

### Mistake 3: Forgetting it skips `else`

The loop `else` does not run.

---

## 9. Edge cases

### 1. `break` inside `try/finally`

The `finally` still runs.

### 2. Inside a `match` inside a loop

It still breaks the loop.

### 3. Not allowed in functions without a loop.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| continue | Skip one pass |
| Loop else | Runs when there is no break |
| Nested Loops | Break leaves one level |
| return | Exits a function and its loops |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `break` for searches and menus.
- [ ] I know the `else` interaction.
