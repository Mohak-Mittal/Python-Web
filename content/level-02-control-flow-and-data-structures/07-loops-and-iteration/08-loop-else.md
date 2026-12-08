---
title: "Loop else"
type: python-concept
level: 2
topic: 7
tags: [loop-else]
---

## 1. What is it?

**A loop `else` block runs when the loop finishes normally, that is, without hitting `break`.**

```python
for n in [2, 4, 6]:
    if n % 2 == 1:
        print("found odd")
        break
else:
    print("no odd numbers")
```

Output:

```text
no odd numbers
```

---

## 2. Why does it exist?

It handles the "search failed" case without extra flag variables.

---

## 3. When should I use it?

Use it with `for`/`while` loops that search for something and `break` when found.

---

## 4. How does it work?

Rules:

- `else` runs if the loop ends because the iterable is exhausted (or the `while` condition becomes false).
- `else` is skipped if the loop ends with `break`.
- `return` and exceptions also skip it.
- An empty loop still runs `else`.

### Compare with a flag

```python
# with a flag
found = False
for n in nums:
    if n == target:
        found = True
        break
if not found:
    print("missing")

# with else
for n in nums:
    if n == target:
        break
else:
    print("missing")
```

### Prime test

```python
n = 15
for d in range(2, n):
    if n % d == 0:
        print(n, "is not prime")
        break
else:
    print(n, "is prime")
```

Output:

```text
15 is not prime
```

---

## 5. Syntax and rules

```text
for x in items:
    ...
else:
    ...

while condition:
    ...
else:
    ...
```

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Search

```python
names = ["Asha", "Ravi"]
for n in names:
    if n == "Meena":
        print("found")
        break
else:
    print("Meena not in list")
```

### Example 2: While with else

```python
tries = 0
while tries < 3:
    tries += 1
else:
    print("finished all tries")
```

### Example 3: Empty

```python
for _ in []:
    pass
else:
    print("else ran")
```

### Example 4: Practice

Write a function that checks if a list has any negative number using `for-else`.

---

## 8. Common mistakes

### Mistake 1: Thinking `else` means 'if the loop did nothing'

It means 'no break'.

### Mistake 2: Indenting `else` under an `if`

It must align with `for`.

### Mistake 3: Using it when a flag is clearer

Readers may find it surprising.

---

## 9. Edge cases

### 1. `continue` does not stop `else` from running.

### 2. An empty loop runs `else`.

### 3. `else` runs after the final `while` condition test fails.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| break | Skips the `else` |
| for / while | Loops that can have `else` |
| try-else | A different `else` |
| Flag variables | The alternative |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write `for-else` searches.
- [ ] I know `break` skips `else`.
