---
title: "Conditional Expressions"
type: python-concept
level: 2
topic: 6
tags: [conditional-expressions]
---

## 1. What is it?

**A conditional expression picks one of two values in a single line: `a if condition else b`.**

```python
age = 20
status = "adult" if age >= 18 else "minor"
print(status)
```

Output:

```text
adult
```

---

## 2. Why does it exist?

It shortens simple two-way choices and can be used anywhere a value is needed, such as inside `print()` or a `return`.

---

## 3. When should I use it?

Use it for small choices between two values. Use a normal `if` statement for anything longer or with several steps.

---

## 4. How does it work?

Reading order: **value if true**, then `if`, then the condition, then `else`, then **value if false**.

```python
n = 7
print("even" if n % 2 == 0 else "odd")

def sign(x):
    return "negative" if x < 0 else "non-negative"
```

### In comprehensions

```python
nums = [3, -1, 4, -5]
print([n if n > 0 else 0 for n in nums])
```

Output:

```text
[3, 0, 4, 0]
```

### Only one side is evaluated

```python
x = 0
result = 10 / x if x != 0 else None
```

### Chain (use rarely)

```python
grade = "A" if s >= 90 else "B" if s >= 75 else "C"
```

---

## 5. Syntax and rules

```text
value_if_true if condition else value_if_false
```

`else` is required. It has very low precedence, so use brackets in bigger expressions.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Absolute value

```python
x = -4
print(x if x >= 0 else -x)
```

### Example 2: Plural word

```python
count = 3
print(f"{count} file" + ("s" if count != 1 else ""))
```

### Example 3: Default value

```python
name = ""
print(name if name else "Anonymous")
```

### Example 4: Practice

Use a conditional expression to turn a list of numbers into `"even"`/`"odd"` labels.

---

## 8. Common mistakes

### Mistake 1: Writing `cond ? a : b`

Not Python.

### Mistake 2: Omitting `else`

It is required.

### Mistake 3: Long nested chains

Hard to read; use `if/elif`.

---

## 9. Edge cases

### 1. Right-associative

`a if x else b if y else c`.

### 2. Short-circuit

Only the chosen branch runs.

### 3. Needs brackets in string concatenation

As in Example 2.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| if-else | Statement form |
| Truth-Value Testing | How the condition is judged |
| List comprehension | Often uses it |
| Short-Circuit Evaluation | Only one branch runs |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write conditional expressions correctly.
- [ ] I know when to use `if` instead.
