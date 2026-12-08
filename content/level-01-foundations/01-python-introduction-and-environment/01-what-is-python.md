---
title: "What is Python?"
type: python-concept
level: 1
topic: 1
tags: [what-is-python]
---

## 1. What is it?

**Python is a popular, high-level programming language that is designed to be easy to read and easy to write.**

A *programming language* is a way of giving instructions to a computer. Python lets you write those instructions in a style that looks close to plain English.

For example:

```python
print("Hello, World!")
```

This one line tells the computer to show the text `Hello, World!` on the screen.

### Key words explained simply

- **High-level:** You do not need to worry about memory addresses or processor details. Python handles them for you.
- **Interpreted:** Python code is run by a program called the interpreter. You do not have to build an `.exe` first.
- **General-purpose:** You can use Python for many kinds of work, not just one.
- **Open source:** It is free to download, use and share.

### Who created it?

Python was created by **Guido van Rossum**, a Dutch programmer. He started it in the late 1980s and released the first public version in 1991. The name comes from the British comedy show *Monty Python's Flying Circus*, not from the snake.

---

## 2. Why does it exist?

Before Python, many popular languages (such as C and C++) were powerful but hard for beginners. You had to write a lot of code, and one small mistake could crash the whole program.

Python was made to fix that. Its goals were:

1. Code should be easy to **read**.
2. Programs should be short and quick to write.
3. Beginners should be able to start fast.
4. The language should still be strong enough for real projects.

Compare the same idea in two languages.

Printing a message in Java:

```java
public class Main {
    public static void main(String[] args) {
        System.out.println("Hello");
    }
}
```

Printing a message in Python:

```python
print("Hello")
```

Same result, far less typing.

---

## 3. When should I use it?

Python is a good choice for:

- Learning programming for the first time.
- Automating boring tasks (renaming files, sending emails, filling spreadsheets).
- Web development (Django, Flask, FastAPI).
- Data analysis and charts (Pandas, Matplotlib).
- Machine learning and AI (scikit-learn, PyTorch, TensorFlow).
- Writing small tools and scripts.
- Testing and quick prototypes.

Python is **not** the best choice when:

- You need the absolute fastest speed (for example, a game engine core).
- You are writing code for tiny hardware with very little memory.
- You are building a native mobile app (other tools are more common).

Even then, Python is often used *together with* other languages.

---

## 4. How does it work?

When you run a Python program, this happens in simple steps:

1. You write code in a text file, usually ending in `.py`.
2. You tell Python to run it: `python hello.py`.
3. The Python interpreter reads your code.
4. It converts the code into a simpler internal form called bytecode.
5. It runs that bytecode and shows you the result.

```text
Your code (.py)  -->  Python interpreter  -->  Output on screen
```

### A tiny complete program

```python
name = "Asha"
age = 20

print("My name is", name)
print("I am", age, "years old")
```

Output:

```text
My name is Asha
I am 20 years old
```

Here `name` and `age` are **variables** (named boxes that hold values), and `print()` is a **function** that shows things on the screen.

---

## 5. Syntax and rules

Python's rules are simple:

1. **Indentation matters.** Python uses spaces at the start of a line to show which code belongs together.
2. **No curly braces or semicolons are needed.** A new line ends a statement.
3. **Case matters.** `Name` and `name` are two different things.
4. **Comments start with `#`.** Python ignores them.

```python
# This is a comment
score = 80

if score >= 50:
    print("Pass")      # this line is indented, so it belongs to the if
else:
    print("Fail")
```

Output:

```text
Pass
```

---

## 6. Parameters and return values

This concept is a language overview, so there are no parameters or return values.

If you want to see which Python you are using, run:

```python
import sys
print(sys.version)
```

This prints the version number and build information as a string.

---

## 7. My practical examples

### Example 1: Hello World

```python
print("Hello, World!")
```

### Example 2: Simple calculator

```python
a = 12
b = 5

print("Sum:", a + b)
print("Difference:", a - b)
print("Product:", a * b)
print("Division:", a / b)
```

Output:

```text
Sum: 17
Difference: 7
Product: 60
Division: 2.4
```

### Example 3: Ask the user for input

```python
name = input("What is your name? ")
print("Nice to meet you,", name)
```

### Example 4: See the Python version

```python
import sys

print(sys.version_info.major, sys.version_info.minor)
```

### Example 5: A short loop

```python
for number in range(1, 4):
    print("Number:", number)
```

Output:

```text
Number: 1
Number: 2
Number: 3
```

---

## 8. Common mistakes

### Mistake 1: Thinking Python is named after the snake

The name comes from the comedy group Monty Python. The snake logo is just a fun symbol.

### Mistake 2: Believing Python is only for beginners

Python is easy to start with, but big companies use it for web servers, science, finance and AI.

### Mistake 3: Mixing Tabs and spaces for indentation

Python can raise an `IndentationError` or `TabError`. Choose spaces (4 per level) and stay consistent.

### Mistake 4: Forgetting that Python is case-sensitive

`Print("Hi")` fails because the correct name is `print`.

### Mistake 5: Thinking Python 2 and Python 3 are the same

Python 2 is retired. Always learn and use Python 3.

---

## 9. Edge cases

### 1. Python is not always slow

Python itself is slower than C for raw number crunching, but many libraries (such as NumPy) use fast C code inside, so real programs can still be quick.

### 2. One language, several implementations

The standard one is CPython, but others exist (PyPy, Jython, IronPython). See [Python Implementations](#/read/level-01-foundations/01-python-introduction-and-environment/05-python-implementations).

### 3. Python files can be run or imported

The same `.py` file can be started directly or loaded as a module by another file.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| Python | The programming language itself |
| Interpreter | The program that reads and runs Python code |
| Script | A `.py` file that you run directly |
| Module | A `.py` file that other code can import |
| Guido van Rossum | Creator of Python |
| CPython | The standard Python interpreter |
| PEP 8 | The official style guide for Python code |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can describe what Python is and who made it.
- [ ] I can write and run a Hello World program.
- [ ] I can name at least three uses of Python.
