---
title: "Percent Formatting"
type: python-concept
level: 1
topic: 5
tags: [percent-formatting]
---

## 1. What is it?

**Percent formatting is the oldest string formatting style in Python. It uses the `%` operator with format codes such as `%s`, `%d` and `%f`.**

```python
name = "Asha"
age = 20
print("%s is %d years old" % (name, age))
```

Output:

```text
Asha is 20 years old
```

---

## 2. Why does it exist?

It came from the C language's `printf`. You will meet it in older code and in the `logging` module, so it is worth understanding even though f-strings are preferred today.

---

## 3. When should I use it?

Read and maintain old code, use `logging` calls (`logging.info("User %s", name)`), and make short quick formats if you like the style.

---

## 4. How does it work?

### Common codes

| Code | Meaning | Example |
|---|---|---|
| `%s` | String (uses `str()`) | `"%s" % 5` → `5` |
| `%d` | Integer | `"%d" % 3.9` → `3` |
| `%f` | Float (6 decimals) | `"%f" % 2.5` → `2.500000` |
| `%.2f` | Float with 2 decimals | `"%.2f" % 2.5` → `2.50` |
| `%5d` | Width 5, right-aligned | `"%5d" % 42` → `   42` |
| `%-5d` | Width 5, left-aligned | `"%-5d|" % 42` → `42   |` |
| `%05d` | Zero-padded | `"%05d" % 42` → `00042` |
| `%x` | Hex | `"%x" % 255` → `ff` |
| `%e` | Scientific | `"%e" % 12345.6789` |
| `%r` | `repr()` | `"%r" % "hi"` → `'hi'` |
| `%%` | Literal percent | `"100%%" % ()` |

### Several values: use a tuple

```python
print("%s scored %d (%.1f%%)" % ("Asha", 45, 90.0))
```

Output:

```text
Asha scored 45 (90.0%)
```

### Named values with a dictionary

```python
data = {"name": "Ravi", "marks": 88}
print("%(name)s got %(marks)d" % data)
```

### One value

```python
print("Hello, %s!" % "world")
```

With one value the tuple is optional, but a tuple value must be wrapped: `"%s" % (my_tuple,)`.

---

## 5. Syntax and rules

```text
"text %code" % value
"text %code %code" % (value1, value2)
"text %(key)code" % dictionary
```

---

## 6. Parameters and return values

Format code form: `%[flags][width][.precision]type`.

Flags: `-` (left), `0` (zero pad), `+` (show sign), space.

---

## 7. My practical examples

### Example 1: Table row

```python
print("%-10s %6.2f" % ("Notebook", 45))
```

### Example 2: Padding

```python
for i in (1, 22, 333):
    print("%05d" % i)
```

### Example 3: Logging style

```python
import logging

logging.warning("Disk %s is %d%% full", "C:", 93)
```

### Example 4: Practice

Convert `print("Name: " + name + ", Age: " + str(age))` into percent style, then into an f-string.

---

## 8. Common mistakes

### Mistake 1: Wrong number of values

`"%s %s" % ("a",)` raises `TypeError`.

### Mistake 2: Passing a tuple as a single value

Use `(my_tuple,)`.

### Mistake 3: Forgetting `%%` for a real percent sign

`"50%"` alone fails.

---

## 9. Edge cases

### 1. `%d` with a float truncates

`"%d" % 3.99` is `3`.

### 2. `%s` works on everything

It calls `str()`.

### 3. Less flexible and less safe than f-strings

Prefer f-strings for new code.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| str.format() | Newer style |
| F-Strings | Modern style |
| Format Specifications | Rules for width and precision |
| logging | Uses percent style lazily |
| printf | The C function that inspired it |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read and write percent-formatted strings.
- [ ] I can use width, precision and padding.
- [ ] I know when logging uses this style.
