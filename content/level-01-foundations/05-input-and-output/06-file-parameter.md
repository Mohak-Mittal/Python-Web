---
title: "file Parameter"
type: python-concept
level: 1
topic: 5
tags: [file-parameter]
---

## 1. What is it?

**`file` is the parameter of `print()` that chooses where the output goes. By default it goes to the screen (`sys.stdout`).**

```python
import sys

print("This is an error", file=sys.stderr)
```

---

## 2. Why does it exist?

Programs can send output to files, error streams, network connections or in-memory buffers, using the same `print()` call.

---

## 3. When should I use it?

Use it to write logs, save results to a text file, send error messages to `stderr`, or capture output in memory.

---

## 4. How does it work?

### Print to a file

```python
with open("report.txt", "w", encoding="utf-8") as f:
    print("Title", file=f)
    print("Line 2", file=f)
```

The file now contains the two lines. The screen shows nothing.

### Error stream

```python
import sys

print("Warning: low memory", file=sys.stderr)
```

`stderr` is separate from normal output, so you can redirect them separately in the terminal.

### In memory

```python
import io

buffer = io.StringIO()
print("captured", file=buffer)
print(buffer.getvalue())
```

### Any object with `write()`

`file` can be any object that has a `.write(string)` method.

```python
class Upper:
    def write(self, text):
        print(text.upper(), end="")

print("hello", file=Upper())
```

Output:

```text
HELLO
```

### Redirect all prints temporarily

```python
import contextlib, io

out = io.StringIO()
with contextlib.redirect_stdout(out):
    print("hidden")
print(out.getvalue().strip())
```

---

## 5. Syntax and rules

```text
print(values, file=open_file_object)
```

The file must be opened in **text** mode with write access.

---

## 6. Parameters and return values

`file` accepts any object with a `write()` method. The default is `sys.stdout`.

---

## 7. My practical examples

### Example 1: Save a table

```python
data = [("Asha", 91), ("Ravi", 84)]
with open("marks.txt", "w", encoding="utf-8") as f:
    for name, mark in data:
        print(name, mark, sep=",", file=f)
```

### Example 2: Errors to stderr

```python
import sys

def fail(msg):
    print("ERROR:", msg, file=sys.stderr)

fail("file not found")
```

### Example 3: Capture output for testing

```python
import io

def greet():
    print("hi")

buf = io.StringIO()
import contextlib
with contextlib.redirect_stdout(buf):
    greet()
print(buf.getvalue() == "hi\n")
```

### Example 4: Practice

Write a program that prints the numbers 1 to 10 into a file, one per line, then reads and shows them.

---

## 8. Common mistakes

### Mistake 1: Passing a filename string

`print("x", file="a.txt")` fails. Pass an opened file object.

### Mistake 2: Forgetting to close the file

Use `with`.

### Mistake 3: Opening the file in `"r"` mode

Cannot write. Use `"w"` or `"a"`.

---

## 9. Edge cases

### 1. Append mode

`"a"` adds to the end instead of overwriting.

### 2. Encoding

Specify `encoding="utf-8"` for non-English text.

### 3. Binary files

`print` needs text mode; use `.write(bytes)` for binary.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| print() | The function |
| open() | Opens files |
| sys.stdout / sys.stderr | Standard streams |
| io.StringIO | In-memory text file |
| File Handling | Later topic |

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can print into a file with `with`.
- [ ] I can send errors to stderr.
- [ ] I can capture printed text in memory.
