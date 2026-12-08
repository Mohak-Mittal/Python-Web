---
title: "Nested Conditions"
type: python-concept
level: 2
topic: 6
tags: [nested-conditions]
---

## 1. What is it?

**Nested conditions are `if` statements placed inside other `if` statements.**

```python
age = 25
has_id = True

if age >= 18:
    if has_id:
        print("Entry allowed")
    else:
        print("Bring an ID")
else:
    print("Too young")
```

Output:

```text
Entry allowed
```

---

## 2. Why does it exist?

Some decisions depend on earlier decisions. You only check the ID **after** you know the person is an adult.

---

## 3. When should I use it?

Use nesting when the second test only makes sense if the first one is true. If both just need to be true together, `and` is simpler.

---

## 4. How does it work?

Each nested block is indented one more level.

```text
if A:
    if B:
        both A and B true
    else:
        A true, B false
else:
    A false
```

### Flatten with `and`

```python
if age >= 18 and has_id:
    print("Entry allowed")
```

### Flatten with early exit

```python
def enter(age, has_id):
    if age < 18:
        return "Too young"
    if not has_id:
        return "Bring an ID"
    return "Entry allowed"
```

Early `return` (a guard clause) keeps code flat and readable.

---

## 5. Syntax and rules

```text
if outer_condition:
    if inner_condition:
        statements
```

Indent every level consistently. Keep nesting to about 3 levels at most.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Number sign and size

```python
n = 120
if n > 0:
    if n > 100:
        print("big positive")
    else:
        print("small positive")
else:
    print("zero or negative")
```

### Example 2: Login steps

```python
user, pwd = "asha", "123"
if user == "asha":
    if pwd == "123":
        print("Welcome")
    else:
        print("Wrong password")
else:
    print("Unknown user")
```

### Example 3: Guard clauses version

```python
def login(user, pwd):
    if user != "asha":
        return "Unknown user"
    if pwd != "123":
        return "Wrong password"
    return "Welcome"

print(login("asha", "123"))
```

### Example 4: Practice

Rewrite Example 1 using `and` and `elif`.

---

## 8. Common mistakes

### Mistake 1: Too many levels

Code becomes an arrow shape. Use guard clauses.

### Mistake 2: Misaligned `else`

It pairs with the nearest `if` above at the same indentation.

### Mistake 3: Nesting when `and` is enough

Simplify.

---

## 9. Edge cases

### 1. Dangling else

Indentation makes it clear in Python.

### 2. Combining `elif` and nesting

Allowed, but keep it tidy.

### 3. Early return

Often the cleanest fix for deep nesting.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| if-elif-else | Flat alternative |
| Multiple Conditions | Using and/or |
| Guards | Conditions in `match` |
| Functions | Where guard clauses live |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read and write nested conditions.
- [ ] I can flatten them with `and` or early `return`.
