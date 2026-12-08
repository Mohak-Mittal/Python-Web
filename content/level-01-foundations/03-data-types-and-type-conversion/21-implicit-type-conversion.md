---
title: "Implicit Type Conversion"
type: python-concept
level: 1
topic: 3
tags: [implicit-type-conversion]
---

## 1. What is it?

**Implicit type conversion (also called coercion) is when Python automatically changes one type into another to make an operation work.**

You do not write any conversion code. Python does it for you.

```python
result = 5 + 2.5
print(result)
print(type(result))
```

Output:

```text
7.5
<class 'float'>
```

Python quietly turned the `int` `5` into the `float` `5.0` before adding.

---

## 2. Why does it exist?

Mixing whole numbers and decimals is natural in maths. Python converts them automatically so you do not have to write `float(5) + 2.5` every time.

---

## 3. When should I use it?

It happens by itself when you:

- Mix `int` and `float` in arithmetic.
- Mix `bool` with numbers.
- Mix `int`/`float` with `complex`.
- Divide with `/` (always gives a float).

---

## 4. How does it work?

### The "widening" order

Python moves toward the type that can hold more information:

```text
bool  -->  int  -->  float  -->  complex
```

### Examples

```python
print(True + 5)        # 6      bool -> int
print(3 + 4.0)         # 7.0    int -> float
print(2.5 + (1+2j))    # (3.5+2j)  float -> complex
print(10 / 2)          # 5.0    division always gives float
```

### What Python does NOT convert

```python
print("5" + 5)         # TypeError
```

Python will not turn text into numbers (or numbers into text) on its own. This is Python's **strong typing**.

### Truth tests are implicit too

```python
if []:                 # empty list is treated as False
    print("yes")
else:
    print("no")
```

Output:

```text
no
```

### Comparisons between numbers

```python
print(1 == 1.0)        # True
print(True == 1)       # True
```

---

## 5. Syntax and rules

There is no syntax to write. It happens whenever an operation involves mixed numeric types.

Rules:

1. Only compatible number types are converted.
2. The result has the "wider" type.
3. `str` is never converted implicitly to a number or the reverse.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Price with discount

```python
price = 100          # int
discount = 0.15      # float
final = price - price * discount
print(final, type(final).__name__)
```

Output:

```text
85.0 float
```

### Example 2: Counting with booleans

```python
answers = [True, False, True, True]
print(sum(answers))
```

Output:

```text
3
```

### Example 3: Division

```python
print(8 / 4)
print(8 // 4)
```

Output:

```text
2.0
2
```

### Example 4: Practice

Predict the type of `1 + True`, `2 * 1.5`, `3 / 1`, and `2 + 3j`. Check using `type()`.

---

## 8. Common mistakes

### Mistake 1: Expecting `"5" + 5` to work

Python raises `TypeError`. Convert explicitly.

### Mistake 2: Forgetting that `/` returns float

`6 / 3` is `2.0`.

### Mistake 3: Assuming `int + float` stays int

The result is float.

---

## 9. Edge cases

### 1. Very large ints to float

`int` to `float` can raise `OverflowError` or lose precision.

### 2. `bool` is a number

`True + True` is `2`.

### 3. `Decimal` and `float` do not mix

`Decimal("1.1") + 1.1` raises `TypeError`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Explicit Type Conversion | You write the conversion |
| Strong Typing | No silent text/number mixing |
| Truthy / Falsy | Implicit conversion to bool |
| Numeric tower | int, float, complex order |
| Type Casting | Another name for explicit conversion |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can predict result types of mixed arithmetic.
- [ ] I know what Python will not convert.
- [ ] I can explain coercion.
