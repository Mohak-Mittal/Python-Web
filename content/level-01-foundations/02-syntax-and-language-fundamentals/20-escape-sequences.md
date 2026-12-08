---
title: "Escape Sequences"
type: python-concept
level: 1
topic: 2
tags: [escape-sequences]
---

## 1. What is it?

**An escape sequence is a backslash `\` followed by a character that has a special meaning inside a string.**

Examples:

```python
print("Line 1\nLine 2")
```

Output:

```text
Line 1
Line 2
```

`\n` means "start a new line," even though you typed two characters.

---

## 2. Why does it exist?

Some characters are hard or impossible to type directly inside a string: a new line, a tab, or the same quote that ends the string. Escape sequences solve this.

---

## 3. When should I use it?

Use escape sequences when you need:

- New lines (`\n`) and tabs (`\t`).
- A quote inside a string of the same quote type.
- A real backslash.
- Special Unicode characters.

---

## 4. How does it work?

### Common escape sequences

| Sequence | Meaning |
|---|---|
| `\n` | New line |
| `\t` | Tab |
| `\\` | One backslash |
| `\'` | Single quote |
| `\"` | Double quote |
| `\r` | Carriage return |
| `\b` | Backspace |
| `\0` | Null character |
| `\xhh` | Character from hex code, e.g. `\x41` is `A` |
| `\uXXXX` | Unicode character, e.g. `\u00e9` is `é` |
| `\N{name}` | Unicode by name |

### Example in use

```python
print("Name:\tAsha")
print("She said \"Hello\"")
print("C:\\Users\\Asha")
```

Output:

```text
Name:	Asha
She said "Hello"
C:\Users\Asha
```

### Raw strings switch escapes off

```python
print(r"Line 1\nLine 2")
```

Output:

```text
Line 1\nLine 2
```

---

## 5. Syntax and rules

Rules:

1. An escape sequence starts with `\`.
2. Inside normal strings, `\n` is one character (new line).
3. In raw strings (`r"..."`), the backslash stays as a normal character.
4. An unknown escape such as `\d` is kept but gives a warning in new Python versions. Use a raw string for it.

---

## 6. Parameters and return values

Not applicable.

---

## 7. My practical examples

### Example 1: Multi-line output

```python
print("Item\tPrice")
print("Pen\t10")
print("Book\t250")
```

### Example 2: Quotes inside strings

```python
print('It\'s a nice day')
print("He said \"Hi\"")
print("It's easy to use the other quote type")
```

### Example 3: Unicode escapes

```python
print("\u2764")
print("caf\u00e9")
```

Output:

```text
❤
café
```

### Example 4: Practice

Print a small table with tabs and a note that includes a backslash and a double quote.

---

## 8. Common mistakes

### Mistake 1: Forgetting to double backslashes in Windows paths

`"C:\new"` contains a new-line. Use `r"C:\new"` or `"C:\\new"`.

### Mistake 2: Thinking `\n` is two characters

It is one character.

### Mistake 3: Using `\` at the end of a normal string

A trailing backslash escapes the closing quote. Use `\\` or a raw string.

---

## 9. Edge cases

### 1. `len("\n")` is 1

`len(r"\n")` is 2.

### 2. A raw string cannot end with a single backslash

`r"abc\"` is a syntax error.

### 3. Regular expressions

Use raw strings for patterns: `r"\d+"`.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| String literal | Text written in quotes |
| Raw string | String where backslashes are normal characters |
| Unicode | Universal character set |
| print() | Shows text |
| Regular expression | Pattern language that often needs raw strings |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can use `\n`, `\t`, `\\`, `\'` and `\"`.
- [ ] I can use raw strings.
- [ ] I can write Unicode escapes.
