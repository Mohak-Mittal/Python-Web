---
title: "Modulus Operator (%)"
type: python-operator
level: 1
topic: 4
tags: [modulus-operator]
---

## 1. What is it?

**The `%` operator (modulus) gives the remainder after division.**

```python
print(17 % 5)    # 2   (17 = 3*5 + 2)
print(10 % 2)    # 0
```

---

## 2. Why does it exist?

Remainders are useful for cycles and checks: even/odd, every Nth item, clock arithmetic, wrapping around.

---

## 3. When should I use it?

Use `%` to:

- Test if a number is even/odd or divisible by another.
- Wrap around (0 to N-1).
- Pick every Nth item.
- Get the last digit.

---

## 4. How does it work?

### Basics

```python
print(9 % 4)     # 1
print(8 % 4)     # 0
print(3 % 7)     # 3  (smaller number stays)
```

### Even or odd

```python
n = 15
print("even" if n % 2 == 0 else "odd")
```

### Wrap around

```python
hour = 22
print((hour + 5) % 24)     # 3
```

### Negative numbers

The result has the **same sign as the divisor**:

```python
print(-7 % 3)      # 2
print(7 % -3)      # -2
```

### Floats

```python
print(7.5 % 2)     # 1.5
```

### Other use of `%`

On strings, `%` formats text (old style): `"%d items" % 5`.

---

## 5. Syntax and rules

```text
a % b
```

---

## 6. Parameters and return values

`b` must not be zero. The result satisfies `a == (a // b) * b + a % b`.

---

## 7. My practical examples

### Example 1: FizzBuzz

```python
for n in range(1, 16):
    if n % 15 == 0:
        print("FizzBuzz")
    elif n % 3 == 0:
        print("Fizz")
    elif n % 5 == 0:
        print("Buzz")
    else:
        print(n)
```

### Example 2: Cyclic list

```python
days = ["Mon", "Tue", "Wed"]
for i in range(7):
    print(days[i % len(days)], end=" ")
```

Output:

```text
Mon Tue Wed Mon Tue Wed Mon 
```

### Example 3: Last digit

```python
print(4829 % 10)
```

### Example 4: Practice

Check if a year is a leap year using `%`.

---

## 8. Common mistakes

### Mistake 1: Using `%` with zero

`x % 0` raises `ZeroDivisionError`.

### Mistake 2: Assuming negative results behave like C

In Python the sign follows the divisor.

### Mistake 3: Mixing it with percent

`%` is not "percentage".

---

## 9. Edge cases

### 1. Float remainders are approximate

`0.3 % 0.1` is not exactly 0.

### 2. `math.fmod` differs for negatives

It keeps the sign of the dividend.

### 3. String formatting

`"%s" % value` is a different job of the same symbol.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| // Floor Division | Pairs with `%` |
| divmod() | Both results |
| Percent Formatting | Old-style text formatting |
| math.fmod() | C-style remainder |
| __mod__ | Special method |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `%` for divisibility and wrapping.
- [ ] I know the negative-number rule.
- [ ] I can write FizzBuzz.
