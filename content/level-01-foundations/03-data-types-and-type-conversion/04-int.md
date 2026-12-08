---
title: "int"
type: python-concept
level: 1
topic: 3
tags: [int]
---

## 1. What is it?

**`int` is the data type for whole numbers (positive, negative or zero) with no decimal point.**

```python
age = 25
temperature = -4
zero = 0
big = 12345678901234567890
```

In Python, an `int` can be as large as your memory allows. There is no overflow.

---

## 2. Why does it exist?

Integers are used for counting, indexing, looping and anything that is a whole quantity. Python's integers have unlimited size, so you never lose digits in calculations.

---

## 3. When should I use it?

Use `int` for:

- Counts (number of students).
- Positions and indexes.
- Loop counters.
- IDs and years.

Use `float` for measurements with decimals (height, price with paise) or `decimal` for exact money.

---

## 4. How does it work?

### Writing integers

```python
a = 1_000_000          # underscores make it readable
b = 0b1010             # binary  -> 10
c = 0o17               # octal   -> 15
d = 0xFF               # hex     -> 255
```

### Operations

```python
print(7 + 2)     # 9
print(7 - 2)     # 5
print(7 * 2)     # 14
print(7 / 2)     # 3.5 (true division gives float)
print(7 // 2)    # 3   (floor division)
print(7 % 2)     # 1   (remainder)
print(7 ** 2)    # 49  (power)
```

### Unlimited size

```python
print(2 ** 100)
```

Output:

```text
1267650600228229401496703205376
```

### Useful tools

```python
print(abs(-5))             # 5
print(divmod(17, 5))       # (3, 2)
print((255).bit_length())  # 8
print(int("42"))           # 42
print(int("101", 2))       # 5 (binary text to int)
```

---

## 5. Syntax and rules

```text
int(x=0)
int(text, base=10)
```

Rules:

1. `int(3.9)` gives `3` (it cuts off the decimal part, it does not round).
2. `int("12")` works; `int("12.5")` raises `ValueError`.
3. `int(True)` is `1`.

---

## 6. Parameters and return values

| Call | Result |
|---|---|
| `int()` | `0` |
| `int(7.8)` | `7` |
| `int("15")` | `15` |
| `int("ff", 16)` | `255` |
| `int("1010", 2)` | `10` |

---

## 7. My practical examples

### Example 1: Even or odd

```python
n = 17
print("even" if n % 2 == 0 else "odd")
```

### Example 2: Sum of digits

```python
number = 4821
total = 0
while number > 0:
    total += number % 10
    number //= 10
print(total)
```

Output:

```text
15
```

### Example 3: Convert user input

```python
text = "250"
price = int(text)
print(price + 50)
```

### Example 4: Practice

Convert the binary text `"1101"` to a number and back using `bin()`.

---

## 8. Common mistakes

### Mistake 1: Using `int("3.5")`

It raises `ValueError`. Use `int(float("3.5"))`.

### Mistake 2: Expecting `int()` to round

`int(2.9)` is `2`. Use `round(2.9)` to round.

### Mistake 3: Leading zeros

`int("007")` works (gives 7), but the literal `007` is a syntax error.

---

## 9. Edge cases

### 1. Division gives float

`10 / 2` is `5.0`, not `5`.

### 2. Floor division with negatives

`-7 // 2` is `-4`.

### 3. Very large ints are slower

Huge numbers use more memory and time.

### 4. Limit on text-to-int digits

Python limits converting extremely long digit strings to protect against denial-of-service. The limit can be changed with `sys.set_int_max_str_digits`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| float | Numbers with decimals |
| bool | Subclass of int |
| Arithmetic Operators | `+ - * / // % **` |
| Type Conversion | `int()` and others |
| Decimal | Exact decimal numbers |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use all integer operators.
- [ ] I can convert between text and int.
- [ ] I know `int()` truncates, `round()` rounds.
