---
title: "Evaluation Order"
type: python-concept
level: 1
topic: 4
tags: [evaluation-order]
---

## 1. What is it?

**Evaluation order is the order in which Python evaluates the parts (operands, arguments, items) of an expression, from left to right.**

```python
def a():
    print("a")
    return 1

def b():
    print("b")
    return 2

result = a() + b()
```

Output:

```text
a
b
```

`a()` is evaluated before `b()`, even though `+` runs last.

---

## 2. Why does it exist?

When expressions have side effects (printing, changing data), you must know which part runs first.

---

## 3. When should I use it?

It matters with function calls, assignments, and expressions that change objects.

---

## 4. How does it work?

### Left to right

Python evaluates operands from **left to right**:

```python
print(a() + b() * c())      # calls a, then b, then c
```

Precedence decides which operation happens last, but the **operands** are still evaluated left to right.

### Function calls

Arguments are evaluated left to right before the call:

```python
def show(x):
    print("eval", x)
    return x

print(show(1), show(2), show(3))
```

Output:

```text
eval 1
eval 2
eval 3
1 2 3
```

### Assignment

The **right side** is evaluated first, then the targets left to right:

```python
x = [0, 0, 0]
i = 0
i, x[i] = 1, 5
print(i, x)
```

Output:

```text
1 [0, 5, 0]
```

The right side `(1, 5)` is evaluated first. Then the targets are assigned left to right: `i` becomes `1`, and then `x[i]` means `x[1]`, so the `5` goes into position 1.

To avoid confusion, never depend on this in real code.

### Dictionary and list displays

```python
d = {show("k1"): show("v1"), show("k2"): show("v2")}
```

Keys and values are evaluated in order: `k1`, `v1`, `k2`, `v2` (since Python 3.8).

### Conditional expression and short-circuit

Only the needed parts are evaluated.

---

## 5. Syntax and rules

Rules:

1. Operands: left to right.
2. Call arguments: left to right.
3. Assignment: right side first, then targets left to right.
4. Short-circuit and conditional expressions skip unneeded parts.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: See the order

```python
def t(label):
    print(label, end=" ")
    return 1

t("A") + t("B") * t("C")
print()
```

Output:

```text
A B C 
```

### Example 2: Side effects in arguments

```python
n = 0
def inc():
    global n
    n += 1
    return n

print(inc(), inc(), inc())
```

Output:

```text
1 2 3
```

### Example 3: Swap safely

```python
a, b = 1, 2
a, b = b, a
print(a, b)
```

Output:

```text
2 1
```

### Example 4: Practice

Write three functions that print their names and call them in different expressions to confirm the order.

---

## 8. Common mistakes

### Mistake 1: Confusing precedence with order

Precedence picks the operation; order picks which operand is evaluated first.

### Mistake 2: Relying on tricky side effects

Write clear, separate statements.

### Mistake 3: Changing variables inside one expression

Makes bugs hard to find.

---

## 9. Edge cases

### 1. Right side of assignment first

Even if it appears later in the line.

### 2. Augmented assignment

`x[f()] += 1` evaluates `f()` only once.

### 3. Short-circuit skips evaluation

Not all operands run.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Operator Precedence | Which operator first |
| Operator Associativity | Grouping rule |
| Short-Circuit Evaluation | Skipping operands |
| Expression Evaluation | Overall process |
| Side effects | Actions beyond returning a value |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can trace evaluation order with print statements.
- [ ] I know the difference between order and precedence.
- [ ] I avoid side effects inside expressions.
