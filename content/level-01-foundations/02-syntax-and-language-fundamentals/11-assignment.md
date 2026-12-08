---
title: "Assignment"
type: python-concept
level: 1
topic: 2
tags: [assignment]
---

## 1. What is it?

**Assignment is the action of connecting a name to a value using the `=` operator.**

```python
x = 10
```

Read it as: "Let the name `x` refer to the value `10`."

It does **not** mean "equals" like in maths. It means "store / bind."

---

## 2. Why does it exist?

Assignment is how programs remember results. After you calculate something, you assign it to a name so you can use it again.

---

## 3. When should I use it?

Use assignment whenever you want to:

- Save a calculated value.
- Store user input.
- Update a counter or total.
- Give a name to a function result.

---

## 4. How does it work?

### Order of work

Python first evaluates the **right side**, then binds the **left side**.

```python
total = 5 + 7
```

1. Calculate `5 + 7` → `12`.
2. Attach the name `total` to `12`.

### Using the old value

```python
count = 3
count = count + 1
print(count)
```

Output:

```text
4
```

Python reads the current `count` (3), adds 1, then re-binds `count` to 4.

### What can be on the left side

| Target | Example |
|---|---|
| Simple name | `x = 5` |
| Item of a list | `numbers[0] = 9` |
| Dictionary key | `data["a"] = 1` |
| Attribute | `person.age = 30` |
| Several names | `a, b = 1, 2` |

---

## 5. Syntax and rules

```text
target = expression
```

Rules:

1. The left side must be something you can assign to (not a number or function call).
2. The right side is evaluated first.
3. `=` is a **statement**, not an expression (use `:=` if you need assignment inside an expression).
4. You can assign many names at once with unpacking.

---

## 6. Parameters and return values

Not applicable. Assignment does not return a value.

---

## 7. My practical examples

### Example 1: Basic

```python
city = "Ludhiana"
population = 1_600_000
print(city, population)
```

### Example 2: Right side first

```python
x = 10
x = x * 2
print(x)
```

Output:

```text
20
```

### Example 3: Assign to list and dictionary

```python
nums = [1, 2, 3]
nums[1] = 20

info = {}
info["language"] = "Python"

print(nums, info)
```

Output:

```text
[1, 20, 3] {'language': 'Python'}
```

### Example 4: Practice

Start with `balance = 1000` and update it with a deposit and a withdrawal, printing the balance after each step.

---

## 8. Common mistakes

### Mistake 1: Writing `5 = x`

The left side must be a name or target, not a value.

### Mistake 2: Mixing `=` and `==`

Use `==` for comparing.

### Mistake 3: Expecting a copy

`b = a` makes `b` point to the same object as `a`.

---

## 9. Edge cases

### 1. Assignment inside conditions is not allowed with `=`

`if x = 5:` is a `SyntaxError`. Use `:=` or `==`.

### 2. Unpacking length must match

`a, b = [1, 2, 3]` raises `ValueError`.

### 3. Assigning to a name inside a function makes it local

This can cause `UnboundLocalError` if you read it first.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Variable | The name being assigned |
| Augmented Assignment | Short forms like `+=` |
| Walrus operator | `:=` assignment expression |
| Unpacking | Assigning several values at once |
| Binding | Linking a name to an object |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can assign to names, list items and dictionary keys.
- [ ] I know the right side is evaluated first.
- [ ] I can explain `=` versus `==`.
