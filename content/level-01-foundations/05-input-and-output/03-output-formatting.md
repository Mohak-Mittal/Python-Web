---
title: "Output Formatting"
type: python-concept
level: 1
topic: 5
tags: [output-formatting]
---

## 1. What is it?

**Output formatting means controlling how values look when they are displayed: alignment, number of decimals, width, padding and more.**

Python has three main ways:

1. **f-strings** (modern, recommended): `f"{name} is {age}"`
2. **`str.format()`**: `"{} is {}".format(name, age)`
3. **Percent formatting** (old style): `"%s is %d" % (name, age)`

---

## 2. Why does it exist?

Raw values are often hard to read. Good formatting makes tables neat, money correct (two decimals), and messages clear.

---

## 3. When should I use it?

Use formatting when you show prices, percentages, tables, reports, logs or any text that mixes words and values.

---

## 4. How does it work?

### Same result in three styles

```python
name, age, gpa = "Asha", 20, 8.456

print(f"{name} is {age} with GPA {gpa:.1f}")
print("{} is {} with GPA {:.1f}".format(name, age, gpa))
print("%s is %d with GPA %.1f" % (name, age, gpa))
```

Output (all three):

```text
Asha is 20 with GPA 8.5
```

### Common format tricks

```python
n = 1234567.891
print(f"{n:,.2f}")        # 1,234,567.89
print(f"{0.256:.1%}")     # 25.6%
print(f"{42:05d}")        # 00042
print(f"{255:b} {255:x} {255:o}")   # 11111111 ff 377
print(f"{'hi':>6}|{'hi':<6}|{'hi':^6}|")
```

Output:

```text
    hi|hi    |  hi  |
```

### Table example

```python
items = [("Pen", 10.5), ("Notebook", 45), ("Bag", 899.99)]
for name, price in items:
    print(f"{name:<10}{price:>10.2f}")
```

Output:

```text
Pen            10.50
Notebook       45.00
Bag           899.99
```

### Which to use?

Use **f-strings** for new code. Know the others to read older code.

---

## 5. Syntax and rules

```text
f"text {value:format_spec}"
"text {}".format(value)
"text %s" % value
```

---

## 6. Parameters and return values

See the Format Specifications note for the full `format_spec` mini-language.

---

## 7. My practical examples

### Example 1: Receipt

```python
total = 1234.5
print(f"Total: ₹{total:,.2f}")
```

### Example 2: Percentage

```python
done, all_tasks = 7, 9
print(f"Progress: {done / all_tasks:.0%}")
```

### Example 3: Aligned columns

```python
for n in (1, 22, 333):
    print(f"{n:>5} | {n * n:>7}")
```

### Example 4: Practice

Print the squares and cubes of 1 to 5 in a neat table with a header.

---

## 8. Common mistakes

### Mistake 1: Using `+` and `str()` everywhere

f-strings are shorter and clearer.

### Mistake 2: Mixing format styles in one string

Pick one.

### Mistake 3: Wrong type code

`f"{3.5:d}"` raises `ValueError`.

---

## 9. Edge cases

### 1. Braces in f-strings

Use `{{` and `}}` for literal braces.

### 2. Locale

`,` uses a comma; other separators need other tools.

### 3. Rounding

`f"{2.675:.2f}"` gives `2.67` because of float representation.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| F-Strings | Modern formatting |
| str.format() | Method-based formatting |
| Percent Formatting | Old style |
| Format Specifications | The mini-language |
| Alignment / Padding / Width | Layout controls |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can format output in all three styles.
- [ ] I can build a neat table.
- [ ] I prefer f-strings.
