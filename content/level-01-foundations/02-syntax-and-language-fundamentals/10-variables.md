---
title: "Variables"
type: python-concept
level: 1
topic: 2
tags: [variables]
---

## 1. What is it?

**A variable is a name that refers to a value stored in memory.**

Think of a variable as a **label** stuck on a box. The box holds the value, and the label lets you find it.

```python
age = 20
name = "Asha"
price = 99.5
```

Here `age`, `name` and `price` are variables.

---

## 2. Why does it exist?

Without variables you would have to repeat values everywhere. Variables let you:

- Store data to use later.
- Change values as the program runs.
- Give meaningful names to numbers and text.
- Make code easy to update (change the value in one place).

---

## 3. When should I use it?

Use variables whenever you:

- Read input from a user.
- Keep results of calculations.
- Count things.
- Store settings or lists of items.

---

## 4. How does it work?

### Creating a variable

Python creates a variable the moment you assign to it. There is no separate declaration step.

```python
score = 50
```

### What really happens

1. Python creates an object `50` in memory.
2. The name `score` is attached to that object.

```text
score  --->  [ 50 ]
```

### Two names can point to one object

```python
a = [1, 2]
b = a
b.append(3)
print(a)
```

Output:

```text
[1, 2, 3]
```

`a` and `b` are two labels on the same list.

### Variables have types because values do

```python
x = 10
print(type(x))
x = "ten"
print(type(x))
```

Output:

```text
<class 'int'>
<class 'str'>
```

### See the identity

```python
n = 300
print(id(n))
```

---

## 5. Syntax and rules

```text
variable_name = value
```

Rules:

1. Follow the identifier rules.
2. Use `snake_case`.
3. Assign before you use.
4. You can change a variable any time.
5. Delete a name with `del variable_name`.

---

## 6. Parameters and return values

Not applicable. Useful built-ins: `type(x)` shows the type, `id(x)` shows the identity and `del x` removes the name.

---

## 7. My practical examples

### Example 1: Basic variables

```python
name = "Mohak"
age = 22
height = 5.9
is_student = True

print(name, age, height, is_student)
```

### Example 2: Update a variable

```python
count = 0
count = count + 1
count += 1
print(count)
```

Output:

```text
2
```

### Example 3: Swap two variables

```python
a, b = 3, 8
a, b = b, a
print(a, b)
```

Output:

```text
8 3
```

### Example 4: Practice

Store your name, birth year and the current year in variables and print your age.

---

## 8. Common mistakes

### Mistake 1: Using a variable before assigning

Gives `NameError: name 'x' is not defined`.

### Mistake 2: Thinking a variable is a box that copies data

Names are references. Two names can share one object.

### Mistake 3: Using unclear names

`a1` and `tmp` hide meaning.

### Mistake 4: Typing a wrong case

`Total` and `total` are different.

---

## 9. Edge cases

### 1. Mutable vs immutable

Changing a list through one name changes it for all names. Integers and strings cannot be changed in place.

### 2. Variables can change type

Allowed, but can confuse readers.

### 3. Scope

A variable inside a function is not visible outside it.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Assignment | Attaching a name to a value |
| Identifier | The variable's name |
| Object | The value in memory |
| Mutable / Immutable | Whether a value can change in place |
| Scope | Where a name is visible |
| del | Removes a name |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can create and update variables.
- [ ] I understand that variables are references.
- [ ] I can swap two variables.
