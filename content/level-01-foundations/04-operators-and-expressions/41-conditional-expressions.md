---
title: "Conditional Expressions"
type: python-concept
level: 1
topic: 4
tags: [conditional-expressions]
---

## 1. What is it?

**A conditional expression chooses between two values in one line: `value_if_true if condition else value_if_false`.**

```python
age = 20
status = "adult" if age >= 18 else "minor"
print(status)
```

It is also called the **ternary operator**.

---

## 2. Why does it exist?

It shortens simple `if / else` assignments and can be used where a value is needed, such as inside `print()` or a return statement.

---

## 3. When should I use it?

Use it for simple choices between two values. For complex logic use a normal `if` statement.

---

## 4. How does it work?

### Compare with a full `if`

```python
# statement
if age >= 18:
    status = "adult"
else:
    status = "minor"

# expression
status = "adult" if age >= 18 else "minor"
```

### Use anywhere a value fits

```python
n = 7
print("even" if n % 2 == 0 else "odd")

def sign(x):
    return "positive" if x > 0 else "non-positive"

values = [1, -2, 3]
print([v if v > 0 else 0 for v in values])
```

### Nesting (use with care)

```python
score = 72
grade = "A" if score >= 90 else "B" if score >= 70 else "C"
print(grade)
```

### Only one branch runs

```python
x = 0
result = 10 / x if x != 0 else None
print(result)
```

### Order

The **condition is in the middle**: `A if condition else B`.

---

## 5. Syntax and rules

```text
value_if_true if condition else value_if_false
```

---

## 6. Parameters and return values

Returns whichever value the condition selects.

---

## 7. My practical examples

### Example 1: Absolute value

```python
x = -5
print(x if x >= 0 else -x)
```

### Example 2: Plural

```python
count = 3
print(f"{count} item{'s' if count != 1 else ''}")
```

### Example 3: Default

```python
name = ""
print(name if name else "Anonymous")
```

### Example 4: Practice

Use a conditional expression to label numbers 1 to 10 as `"even"` or `"odd"` inside a list comprehension.

---

## 8. Common mistakes

### Mistake 1: Writing `condition ? a : b`

Not Python.

### Mistake 2: Deep nesting

Hard to read.

### Mistake 3: Forgetting `else`

It is required.

---

## 9. Edge cases

### 1. Lowest precedence among operators

Use brackets in larger expressions.

### 2. Short-circuit

Only the chosen branch runs.

### 3. Can include assignments only with walrus

Normal `=` is a statement.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| if / else statement | Full form |
| Short-Circuit Evaluation | Only one branch runs |
| Operator Associativity | Right-to-left |
| List comprehension | Often uses it |
| and / or trick | Older pattern, less safe |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write conditional expressions.
- [ ] I can nest them safely.
- [ ] I know when to use `if` instead.
