---
title: "Literals"
type: python-concept
level: 1
topic: 2
tags: [literals]
---

## 1. What is it?

**A literal is a fixed value written directly in the code.**

```python
42            # integer literal
3.14          # float literal
"hello"       # string literal
True          # boolean literal
None          # None literal
[1, 2, 3]     # list literal
```

You type it exactly as the value, no calculation needed.

---

## 2. Why does it exist?

Literals are how you put actual data into a program. Everything starts with literals: numbers you choose, text you write, lists you build.

---

## 3. When should I use it?

You use literals every time you:

- Give a variable its first value.
- Pass a fixed value to a function.
- Write a message with `print("...")`.

---

## 4. How does it work?

### Types of literals

| Kind | Examples |
|---|---|
| Integer | `10`, `-5`, `0`, `1_000_000` |
| Binary / octal / hex | `0b1010`, `0o17`, `0xFF` |
| Float | `3.14`, `2.5e3`, `.5` |
| Complex | `3 + 4j` |
| String | `'hi'`, `"hi"`, `'''multi'''` |
| Bytes | `b"abc"` |
| Boolean | `True`, `False` |
| None | `None` |
| List | `[1, 2]` |
| Tuple | `(1, 2)` |
| Dict | `{"a": 1}` |
| Set | `{1, 2}` |

### Special number forms

```python
print(0b1010)       # binary -> 10
print(0o17)         # octal  -> 15
print(0xFF)         # hex    -> 255
print(2.5e3)        # scientific -> 2500.0
print(1_000_000)    # underscores for readability
```

Output:

```text
10
15
255
2500.0
1000000
```

### String literal styles

```python
a = 'single'
b = "double"
c = '''triple
quoted'''
d = r"raw\text"          # backslash kept as is
e = f"value = {1 + 1}"   # f-string
```

---

## 5. Syntax and rules

Rules:

1. Strings need matching quotes.
2. Numbers may use `_` between digits.
3. Use prefixes for special strings: `r`, `b`, `f`, `u`.
4. `True`, `False` and `None` have capital first letters.

---

## 6. Parameters and return values

Not applicable. A literal is not a function, but you can find its type with `type(literal)`.

---

## 7. My practical examples

### Example 1: Check types of literals

```python
print(type(10))
print(type(3.5))
print(type("hi"))
print(type([1]))
print(type(None))
```

Output:

```text
<class 'int'>
<class 'float'>
<class 'str'>
<class 'list'>
<class 'NoneType'>
```

### Example 2: Different number bases

```python
print(0xFF, 0b11, 0o10)
```

Output:

```text
255 3 8
```

### Example 3: Raw string for a Windows path

```python
path = r"C:\new\table"
print(path)
```

Output:

```text
C:\new\table
```

### Example 4: Practice

Write one literal of every type from the table above and print its type.

---

## 8. Common mistakes

### Mistake 1: Leading zeros in numbers

`007` is invalid for integers in Python 3. Write `7` or use quotes.

### Mistake 2: Forgetting quotes

`name = Asha` looks for a variable called `Asha`.

### Mistake 3: Mixing quote types

`'hello"` is a syntax error.

---

## 9. Edge cases

### 1. Adjacent strings join

`"ab" "cd"` is `"abcd"`.

### 2. Negative numbers are expressions

`-5` is the unary minus applied to the literal `5`.

### 3. Mutable literals create new objects each time

`[]` evaluated twice gives two different lists.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Constant | A named fixed value |
| Escape Sequences | Special characters in strings |
| f-string | Formatted string literal |
| int / float / str | Types of common literals |
| Expression | A literal is the simplest expression |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can write literals of all basic types.
- [ ] I can write numbers in binary, octal and hex.
- [ ] I can use raw and f-strings.
