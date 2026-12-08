---
title: "Command-Line Arguments"
type: python-concept
level: 1
topic: 1
tags: [python-arguments]
---

## 1. What is it?

Command-Line Arguments are values that we provide to a Python program when executing it through a command-line interface (CLI), such as Command Prompt, PowerShell or Terminal.

These arguments allow us to provide information to a program without modifying its source code or manually entering the information after the program starts.

### Example

Normally, we execute a Python program like this:

```bash
python app.py
```

But we can also provide additional information:

```bash
python app.py Mohak 21
```

Here:

- `python` tells the computer to execute the Python interpreter.
- `app.py` is the Python script being executed.
- `Mohak` is the first command-line argument.
- `21` is the second command-line argument.

The Python program can receive and process these additional values.

### Simple definition

Command-Line Arguments are values passed to a program when it is started through a command line.

---

## 2. Why does it exist?

Command-Line Arguments exist to make programs more flexible, reusable and easier to control.

Without command-line arguments, we might need to modify our Python code every time we want to provide different input values.

With command-line arguments, the same program can work with different information every time it runs.

### Important reasons

1. **Flexibility:** Provide different values without changing the source code.
2. **Automation:** Execute programs with predefined values using scripts.
3. **Reusability:** Use the same program for different tasks.
4. **Efficiency:** Avoid manually entering repetitive information.
5. **Integration:** Allow other programs and tools to execute Python programs with specific values.

### Real-world examples

| Application | Command-line arguments |
|---|---|
| Student Management | Student name and roll number |
| Calculator | Two numbers and an operation |
| Data Analysis | Dataset filename |
| File Management | Source and destination paths |
| Backup Software | Folder to back up |
| Automation | Task name and configuration |

---

## 3. When should I use it?

Use Command-Line Arguments when you want to provide information to your program before or during its execution.

### Common situations

**1. When processing files**

```bash
python analysis.py sales.csv
```

The program receives the filename of the dataset it needs to process.

**2. When creating automation scripts**

```bash
python backup.py documents
```

The program receives the folder name it needs to back up.

**3. When building command-line applications**

```bash
python calculator.py 10 20
```

The program receives two numbers to perform a calculation.

**4. When running the same program with different inputs**

```bash
python student.py Mohak
python student.py Rahul
python student.py Aman
```

The same Python program can process different student names.

### When should I avoid it?

- When the application requires a complex graphical interface.
- When the user needs to enter a large amount of interactive information.
- When a more advanced argument-parsing system is needed for many options and configurations.

---

## 4. How does it work?

Python provides a built-in module called `sys`.

Inside this module, Python provides a special variable called:

```python
sys.argv
```

It contains the command-line arguments passed to the Python program.

### Example 1: Understanding sys.argv

Create a Python file named `app.py`.

```python
import sys

print(sys.argv)
```

Execute it through your terminal:

```bash
python app.py Mohak 21
```

**Output:**

```python
['app.py', 'Mohak', '21']
```

Notice that Python stores the arguments inside a list.

### Understanding the list indexes

| Expression | Value |
|---|---|
| `sys.argv[0]` | `app.py` |
| `sys.argv[1]` | `Mohak` |
| `sys.argv[2]` | `21` |

Important:

- Index `0` contains the script name or its invocation path.
- Index `1` contains the first supplied argument.
- Index `2` contains the second supplied argument.
- Index `3` contains the third supplied argument.

### Example 2: Accessing individual arguments

```python
import sys

name = sys.argv[1]
age = sys.argv[2]

print("Name:", name)
print("Age:", age)
```

Run:

```bash
python app.py Mohak 21
```

Output:

```text
Name: Mohak
Age: 21
```

### Example 3: Processing arguments using a loop

```python
import sys

for argument in sys.argv:
    print(argument)
```

Run:

```bash
python app.py Mohak 21 India
```

Output:

```text
app.py
Mohak
21
India
```

The loop processes every element present in the `sys.argv` list.

### Important: Arguments are strings

Even if you provide a number through the command line, Python receives it as a string.

Example:

```python
import sys

age = sys.argv[1]

print(type(age))
```

Run:

```bash
python app.py 21
```

Output:

```text
<class 'str'>
```

If you want to perform mathematical operations, convert the value into the required data type.

```python
import sys

age = int(sys.argv[1])

print(age + 5)
```

Run:

```bash
python app.py 21
```

Output:

```text
26
```

---

## 5. Syntax and rules

### Basic syntax

```python
import sys

sys.argv
```

### Important rules

**Rule 1: Import the sys module**

You need to import `sys` before accessing `sys.argv`.

```python
import sys
```

**Rule 2: sys.argv is a list**

Arguments are stored in a Python list.

```python
print(sys.argv)
```

**Rule 3: Index 0 represents the script invocation**

```python
sys.argv[0]
```

**Rule 4: Arguments begin at index 1**

```python
sys.argv[1]
```

**Rule 5: All command-line arguments are strings**

Convert them when necessary.

```python
number = int(sys.argv[1])
```

**Rule 6: The order of arguments matters**

```bash
python app.py Mohak 21
```

Here, the first supplied argument is `Mohak`, and the second is `21`.

**Rule 7: Spaces inside an argument**

If you want to provide a value containing spaces, enclose it in quotation marks.

```bash
python app.py "Mohak Mittal"
```

Python receives `Mohak Mittal` as one argument.

### Argument count

You can use:

```python
len(sys.argv)
```

This returns the total number of elements in the list, including the script name.

For example:

```bash
python app.py Mohak 21
```

The length will be `3`, not `2`.

---

## 6. Parameters and return values

### Parameters

Command-Line Arguments are not Python function parameters.

They are external values supplied when launching the program.

Python makes them available through `sys.argv`.

### Return values

`sys.argv` is a list variable, not a function.

It does not return a value when called. Instead, you access the list and its elements.

---

## 7. My practical examples

### Example 1: Display a user's name

```python
import sys

name = sys.argv[1]

print("Welcome", name)
```

Command:

```bash
python app.py Mohak
```

Output:

```text
Welcome Mohak
```

### Example 2: Add two numbers

```python
import sys

num1 = int(sys.argv[1])
num2 = int(sys.argv[2])

result = num1 + num2

print("Addition:", result)
```

Command:

```bash
python calculator.py 10 20
```

Output:

```text
Addition: 30
```

### Example 3: Calculate the area of a rectangle

```python
import sys

length = float(sys.argv[1])
width = float(sys.argv[2])

area = length * width

print("Area:", area)
```

Command:

```bash
python rectangle.py 10 5
```

Output:

```text
Area: 50.0
```

### Example 4: Display all supplied arguments

```python
import sys

for i in range(1, len(sys.argv)):
    print("Argument:", sys.argv[i])
```

Command:

```bash
python app.py Python Data Analytics Power BI
```

Output:

```text
Argument: Python
Argument: Data
Argument: Analytics
Argument: Power
Argument: BI
```

---

## 8. Common mistakes

### Mistake 1: Forgetting to import sys

Incorrect:

```python
print(sys.argv)
```

Correct:

```python
import sys

print(sys.argv)
```

### Mistake 2: Accessing an argument that does not exist

Incorrect:

```python
import sys

name = sys.argv[1]
```

If you execute:

```bash
python app.py
```

Python raises:

```text
IndexError: list index out of range
```

Why?

Because only the script name exists in the list.

### Mistake 3: Treating a number as an integer

Incorrect:

```python
import sys

number = sys.argv[1]

print(number + 10)
```

This causes a TypeError because `number` is a string.

Correct:

```python
number = int(sys.argv[1])

print(number + 10)
```

### Mistake 4: Incorrect argument order

If your program expects:

```python
name = sys.argv[1]
age = sys.argv[2]
```

But you execute:

```bash
python app.py 21 Mohak
```

Your variables will contain the wrong information.

### Mistake 5: Forgetting quotation marks around multiple-word arguments

Command:

```bash
python app.py Mohak Mittal
```

This supplies two separate arguments.

If you want one argument:

```bash
python app.py "Mohak Mittal"
```

---

## 9. Edge cases

Edge cases are unusual situations that your program should handle correctly.

### Case 1: No arguments supplied

Command:

```bash
python app.py
```

The list contains only the script invocation.

```python
['app.py']
```

### Case 2: Too few arguments

Command:

```bash
python app.py Mohak
```

If your code tries to access `sys.argv[2]`, an IndexError occurs.

### Case 3: Too many arguments

Command:

```bash
python app.py Mohak 21 India
```

Python accepts all these arguments.

However, your program must decide whether additional arguments should be accepted or rejected.

### Case 4: Empty argument

Command:

```bash
python app.py ""
```

An empty string is still an argument.

### Case 5: Invalid numeric input

Command:

```bash
python app.py hello
```

If your program executes:

```python
number = int(sys.argv[1])
```

Python raises a ValueError because `hello` cannot be converted into an integer.

### Case 6: Negative numbers

Command:

```bash
python calculator.py -10 20
```

Negative numbers can be passed as arguments and converted into integers.

### Case 7: Arguments containing spaces

Command:

```bash
python app.py "Data Analytics"
```

The phrase is received as one argument.

---

## 10. Related concepts

| Concept | Relationship |
|---|---|
| Python Modules | `sys` is a built-in Python module |
| Lists | `sys.argv` stores arguments in a list |
| Indexing | Used to access individual arguments |
| Type Conversion | Converts string arguments into other types |
| Exception Handling | Handles invalid or missing arguments |
| Command-Line Execution | Used to launch programs with arguments |
| Environment Variables | Another way to provide configuration to programs |
| argparse | Advanced argument-parsing module |
| sys.exit() | Used to terminate a program with an exit status |

### Introduction to argparse

Python also provides a module called `argparse`.

It is useful when building more advanced command-line applications.

It supports:

- Named arguments.
- Optional arguments.
- Help messages.
- Default values.
- Type conversion.
- Input validation.

Example:

```python
import argparse

parser = argparse.ArgumentParser()

parser.add_argument("--name")

args = parser.parse_args()

print("Welcome", args.name)
```

Command:

```bash
python app.py --name Mohak
```

Output:

```text
Welcome Mohak
```

You will study advanced argument parsing separately when you reach that topic.

---

## 12. Mastery checklist

- [ ] I understand what command-line arguments are.
- [ ] I understand why command-line arguments exist.
- [ ] I can explain how sys.argv works.
- [ ] I understand why sys.argv is a list.
- [ ] I know why indexing starts at 0.
- [ ] I can access individual arguments.
- [ ] I understand that arguments are received as strings.
- [ ] I can convert arguments into integers and floats.
- [ ] I can execute Python programs with arguments.
- [ ] I understand common errors and edge cases.
- [ ] I can build a simple command-line application without copying.

**Mastery status:** Not started
