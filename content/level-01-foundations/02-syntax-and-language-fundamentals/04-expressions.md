---
title: "Expressions"
type: python-concept
level: 1
topic: 2
tags: [expressions]
---

## 1. What is it?

**An expression is a piece of code that Python can calculate to produce a value.**

```python
5 + 3          # expression -> 8
"hi" * 2       # expression -> 'hihi'
len("python")  # expression -> 6
x > 10         # expression -> True or False
```

If you can put the code on the right side of `=` and it gives a value, it is an expression.

---

## 2. Why does it exist?

Expressions are how programs **calculate**. They combine values, variables, operators and function calls into a result. All useful programs are built from expressions.

---

## 3. When should I use it?

You use expressions:

- On the right side of assignments.
- Inside `print()` calls.
- As conditions in `if` and `while`.
- As function arguments.
- Inside list comprehensions.

---

## 4. How does it work?

### Building blocks of expressions

| Part | Example |
|---|---|
| Literal | `10`, `"text"`, `3.5` |
| Variable | `price` |
| Operator | `+`, `-`, `==`, `and` |
| Function call | `abs(-4)` |
| Index / slice | `name[0]` |
| Attribute access | `text.upper` |

### Evaluation

Python **evaluates** an expression step by step, following operator precedence.

```python
result = 2 + 3 * 4
print(result)
```

Output:

```text
14
```

Multiplication happens first: `3 * 4 = 12`, then `2 + 12 = 14`.

### Complex expression

```python
price = 200
discount = 0.1
final = price - price * discount
print(final)
```

Output:

```text
180.0
```

---

## 5. Syntax and rules

Rules:

1. An expression always evaluates to a value (even if that value is `None`).
2. Use parentheses to control the order.
3. Any expression can be used where a value is needed.
4. Conditional expression: `value_if_true if condition else value_if_false`.

---

## 6. Parameters and return values

Not applicable. Every expression returns a value, and you can see its type with `type()`.

---

## 7. My practical examples

### Example 1: Types of expressions

```python
print(7 + 2)              # arithmetic
print("a" + "b")          # string
print(5 > 2)              # comparison
print(not True)           # logical
print(len([1, 2, 3]))     # function call
```

Output:

```text
9
ab
True
False
3
```

### Example 2: Conditional expression

```python
age = 20
status = "adult" if age >= 18 else "minor"
print(status)
```

### Example 3: Parentheses change the result

```python
print(2 + 3 * 4)
print((2 + 3) * 4)
```

Output:

```text
14
20
```

### Example 4: Practice

Write one expression for each: a sum of three numbers, a comparison, and a string repeated four times.

---

## 8. Common mistakes

### Mistake 1: Confusing `=` with `==`

`x = 5` assigns; `x == 5` is an expression that gives `True` or `False`.

### Mistake 2: Ignoring operator precedence

Use parentheses when unsure.

### Mistake 3: Forgetting that function calls are expressions

`len(x)` returns a value you can store or use.

---

## 9. Edge cases

### 1. Expressions can have side effects

`print("hi")` is an expression that returns `None` but also prints.

### 2. Lazy evaluation in `and` / `or`

The right side may not run if the left side decides the result.

### 3. Floating point surprises

`0.1 + 0.2` gives `0.30000000000000004`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Statement | An instruction; may contain expressions |
| Operator | Symbol that works on values |
| Operator Precedence | Which operator runs first |
| Literal | A fixed value written in code |
| Evaluation | Calculating an expression's value |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write many kinds of expressions.
- [ ] I can predict results using precedence.
- [ ] I can tell expressions from statements.
