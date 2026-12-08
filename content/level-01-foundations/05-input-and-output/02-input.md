---
title: "input()"
type: python-function
level: 1
topic: 5
tags: [input]
---

## 1. What is it?

**`input()` is the built-in function that reads a line of text typed by the user.**

```python
name = input("What is your name? ")
print("Hello,", name)
```

Whatever the user types is returned as a **string** (`str`), even if they type digits.

---

## 2. Why does it exist?

Programs become interactive when they can ask questions and use the answers.

---

## 3. When should I use it?

Use `input()` for console programs, quizzes, menus, and quick tests where a user types data.

---

## 4. How does it work?

### How it works

1. Python shows the prompt text.
2. The program waits.
3. The user types and presses Enter.
4. The text (without the new line) is returned.

### Always a string

```python
age = input("Age: ")
print(type(age))          # <class 'str'>
```

### Convert for maths

```python
age = int(input("Age: "))
price = float(input("Price: "))
print(age + 1, price * 2)
```

### Multiple values on one line

```python
a, b = input("Two numbers: ").split()
print(int(a) + int(b))
```

or

```python
nums = list(map(int, input("Numbers: ").split()))
print(sum(nums))
```

### Validate input

```python
while True:
    text = input("Enter a number: ")
    try:
        number = int(text)
        break
    except ValueError:
        print("That is not a number. Try again.")
```

### End of input

If input ends (Ctrl + D / Ctrl + Z), `input()` raises `EOFError`.

---

## 5. Syntax and rules

```text
input(prompt="")
```

---

## 6. Parameters and return values

| Parameter | Meaning |
|---|---|
| `prompt` | Optional text shown before waiting |

Returns the typed text as `str` without the trailing new line.

---

## 7. My practical examples

### Example 1: Greeting

```python
name = input("Your name: ").strip()
print(f"Welcome, {name.title()}!")
```

### Example 2: Simple calculator

```python
a = float(input("First: "))
b = float(input("Second: "))
print("Sum:", a + b)
```

### Example 3: Menu

```python
choice = input("1) Start  2) Quit: ")
if choice == "1":
    print("Starting...")
else:
    print("Bye")
```

### Example 4: Practice

Ask for the user's birth year and print their age (use the current year).

---

## 8. Common mistakes

### Mistake 1: Forgetting to convert

`input("5") + 1` raises `TypeError`.

### Mistake 2: Not handling bad input

`int("abc")` raises `ValueError`.

### Mistake 3: Forgetting to strip spaces

`" yes "` is not equal to `"yes"`.

---

## 9. Edge cases

### 1. `input()` returns an empty string for just Enter

Check for it.

### 2. Not suitable for passwords

Use `getpass.getpass()` to hide typing.

### 3. Python 2 had `raw_input`

Do not use `input` as in Python 2 (it evaluated code).

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| print() | Output counterpart |
| int() / float() | Convert input |
| split() | Divide input into parts |
| getpass | Hidden password input |
| EOFError | Raised when input ends |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can read and convert input.
- [ ] I can validate input with try/except.
- [ ] I know input always returns text.
