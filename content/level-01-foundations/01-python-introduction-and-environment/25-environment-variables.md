---
title: "Environment Variables"
type: python-concept
level: 1
topic: 1
tags: [environment-variables]
---

## 1. What is it?

**Environment variables are named values stored by the operating system that programs can access while running.**

They are used to provide information and configuration to applications without writing that information directly inside the program's source code.

Think of them as settings that your operating system provides to programs.

For example, your computer might have environment variables such as:

| Variable | Purpose |
|---|---|
| `PATH` | Locations where the operating system searches for executable programs |
| `TEMP` | Location used for temporary files |
| `USERNAME` | Current user's account name |
| `HOME` | Commonly used home-directory location on Linux and macOS |
| `PYTHONPATH` | Additional locations where Python can search for modules |

You can also create your own environment variables.

For example:

```text
APP_NAME = Hospital Management System
APP_MODE = development
```

Python can read these values and use them in your application.

### Environment variable vs Python variable

These are two different things.

**Python variable:**

```python
name = "Mohak"
```

This variable exists inside your Python program.

**Environment variable:**

```text
APP_NAME = Hospital Management System
```

This value is stored in the process environment and can be accessed by Python or other programs.

---

## 2. Why does it exist?

Environment variables exist to make software configurable without changing its source code.

Imagine you build a hospital management application.

You want the application to connect to a database.

During development, you might use:

```text
Database: localhost
```

After deploying your application, the database might be located on another server.

Without environment variables, you might need to edit your Python code every time the database configuration changes.

With environment variables, you can keep the configuration outside the source code.

### Main purposes

1. **Configuration management:** Store application settings outside your code.
2. **Security:** Avoid hardcoding sensitive values such as API keys and passwords in source files.
3. **Portability:** Run the same application in different environments.
4. **Deployment:** Configure applications on different computers and servers.
5. **Automation:** Pass settings to scripts without modifying their code.

### Real-world example

Imagine your application has three environments:

| Setting | Development | Testing | Production |
|---|---|---|---|
| APP_MODE | development | testing | production |
| Database | Local database | Test database | Live database |
| Debug mode | True | True | False |

Your Python code can remain the same. Only the environment configuration changes.

---

## 3. When should I use it?

Use environment variables when your application needs configuration that may change depending on where or how it runs.

### Common situations

**1. API keys**

When connecting to an external service, you may receive an API key.

Instead of writing it directly into your Python file:

```python
api_key = "MY_SECRET_API_KEY"
```

You can store it in an environment variable and retrieve it when needed.

**2. Database credentials**

```text
DB_HOST = localhost
DB_USER = admin
DB_PASSWORD = your_password
```

**3. Application settings**

```text
APP_MODE = development
DEBUG = True
```

**4. File locations**

```text
DATA_FOLDER = C:\Hospital\Data
```

**5. Different deployment environments**

The same application may run on your laptop, a testing server, and a production server.

Environment variables allow each environment to provide its own configuration.

### When should I NOT use it?

- For ordinary temporary calculations.
- For values used only inside one function.
- For large amounts of application data.
- For storing passwords in an unprotected or publicly accessible location.

Environment variables help reduce accidental exposure of secrets, but they are not a secure vault. Processes with sufficient access may be able to read them.

---

## 4. How does it work?

Let's understand the process step by step.

### Step 1: The operating system stores environment variables

Your operating system maintains environment variables for processes.

For example, on Windows, you might have:

```text
APP_NAME = Hospital System
APP_MODE = development
```

### Step 2: A program starts

When you launch a Python program, the operating system provides the process with an environment.

The program can access the environment variables it receives.

### Step 3: Python reads the environment

Python provides a built-in module called `os`.

The `os` module allows you to interact with operating-system features.

You can access environment variables using:

```python
import os

print(os.environ)
```

This displays the environment mapping available to your process. Be careful: it may contain sensitive information, so do not publish its complete output.

### Step 4: Retrieve a particular value

```python
import os

username = os.getenv("USERNAME")

print(username)
```

Python retrieves the value of the `USERNAME` environment variable.

### Complete flow

```text
Operating System
       |
       v
Environment Variables
       |
       v
Python Program Starts
       |
       v
Python Reads Variables
       |
       v
Program Uses Configuration
```

### Important: Environment variables are usually inherited

When one process starts another process, the child process normally receives a copy of the parent's environment.

For example:

```text
Windows
   |
   v
Terminal / PowerShell
   |
   v
Python Program
```

Python can access the environment values provided to it by the terminal.

Changing an environment variable inside a Python program does not normally change the parent terminal's environment.

---

## 5. Syntax and rules

Python uses the `os` module to work with environment variables.

### 1. Import the os module

```python
import os
```

`os` is part of Python's standard library. You do not need to install it separately.

### 2. Read an environment variable using os.getenv()

```python
import os

value = os.getenv("APP_NAME")

print(value)
```

If `APP_NAME` exists, Python returns its value.

If it does not exist, Python returns `None` by default.

### 3. Read a variable using os.environ

```python
import os

value = os.environ["APP_NAME"]

print(value)
```

Important difference:

- `os.getenv("APP_NAME")` returns `None` if the variable is missing, unless you provide a default.
- `os.environ["APP_NAME"]` raises `KeyError` if the variable is missing.

### 4. Provide a default value

```python
import os

app_mode = os.getenv("APP_MODE", "development")

print(app_mode)
```

If `APP_MODE` does not exist, Python uses `"development"`.

### 5. Create or modify an environment variable

```python
import os

os.environ["APP_NAME"] = "Hospital Management System"

print(os.getenv("APP_NAME"))
```

This creates or changes the variable in the current Python process's environment.

**Important:** This change does not automatically become a permanent Windows environment variable.

### 6. Delete an environment variable

```python
import os

os.environ.pop("APP_NAME", None)
```

This removes `APP_NAME` from the current process environment if it exists.

### 7. Environment variable values are strings

```python
import os

os.environ["APP_PORT"] = "5000"

port = os.getenv("APP_PORT")

print(type(port))
```

Output:

```text
<class 'str'>
```

Even if a value looks like a number or Boolean, environment variables are represented as strings.

Convert them when necessary:

```python
import os

port = int(os.getenv("APP_PORT", "5000"))

debug = os.getenv("DEBUG", "False").lower() == "true"
```

---

## 6. Parameters and return values

### A. os.getenv()

Syntax:

```python
os.getenv(key, default=None)
```

| Parameter | Meaning |
|---|---|
| `key` | Name of the environment variable |
| `default` | Value returned when the variable does not exist |

**Return value:** A string containing the environment variable's value, or the default value if it is missing.

Example:

```python
import os

result = os.getenv("APP_NAME", "My Application")

print(result)
```

### B. os.environ

`os.environ` is a mapping representing the current process environment.

Example:

```python
import os

os.environ["CITY"] = "Barnala"

print(os.environ["CITY"])
```

You can use it to:

- Read environment variables.
- Create environment variables.
- Modify environment variables.
- Delete environment variables.

### C. os.environ.get()

Syntax:

```python
os.environ.get(key, default=None)
```

It works similarly to `os.getenv()`.

Example:

```python
import os

city = os.environ.get("CITY", "Unknown")

print(city)
```

### Quick comparison

| Operation | Behaviour |
|---|---|
| `os.getenv("X")` | Returns value or `None` |
| `os.getenv("X", "abc")` | Returns value or `"abc"` |
| `os.environ["X"]` | Returns value or raises `KeyError` |
| `os.environ.get("X")` | Returns value or `None` |
| `os.environ["X"] = "abc"` | Creates or modifies the variable |
| `os.environ.pop("X", None)` | Removes the variable if present |

---

## 7. My practical examples

### Example 1: Read an existing environment variable

```python
import os

username = os.getenv("USERNAME")

print("Current user:", username)
```

Run this on Windows.

You should normally see your Windows account name.

### Example 2: Create your own environment variable

```python
import os

os.environ["STUDENT_NAME"] = "Mohak"

print(os.getenv("STUDENT_NAME"))
```

Output:

```text
Mohak
```

### Example 3: Use a default value

```python
import os

app_name = os.getenv("APP_NAME", "Smart Hospital")

print("Application:", app_name)
```

If `APP_NAME` is not set, the program uses `"Smart Hospital"`.

### Example 4: Convert environment variable values

```python
import os

os.environ["APP_PORT"] = "8080"
os.environ["DEBUG"] = "True"

port = int(os.getenv("APP_PORT", "5000"))
debug = os.getenv("DEBUG", "False").lower() == "true"

print("Port:", port)
print("Debug:", debug)
```

Output:

```text
Port: 8080
Debug: True
```

### Example 5: Use environment variables in a real application

Imagine you are building your Smart Hospital Management System.

```python
import os

app_name = os.getenv("APP_NAME", "Smart Hospital")
app_mode = os.getenv("APP_MODE", "development")

print("Application:", app_name)
print("Mode:", app_mode)

if app_mode == "development":
    print("Development settings enabled")
else:
    print("Normal application settings enabled")
```

This allows you to configure the application without changing its Python source code.

### Example 6: Create a temporary environment variable in PowerShell

Open PowerShell and execute:

```powershell
$env:APP_NAME = "Smart Hospital"
$env:APP_MODE = "development"
python main.py
```

Inside `main.py`:

```python
import os

print(os.getenv("APP_NAME"))
print(os.getenv("APP_MODE"))
```

Expected output:

```text
Smart Hospital
development
```

These PowerShell variables are available to processes launched from that PowerShell session. They do not automatically become permanent system-wide settings.

---

## 8. Common mistakes

### Mistake 1: Forgetting to import os

Incorrect:

```python
print(os.getenv("USERNAME"))
```

Correct:

```python
import os

print(os.getenv("USERNAME"))
```

### Mistake 2: Using the wrong variable name

```python
import os

print(os.getenv("APP_NAM"))
```

If the actual variable is `APP_NAME`, this returns `None`.

Environment variable names must match the names you intend to access. Case sensitivity can vary by operating system.

### Mistake 3: Expecting a missing variable to return an empty string

```python
import os

value = os.getenv("UNKNOWN_VARIABLE")

print(value)
```

Output:

```text
None
```

It does not automatically return `""`.

### Mistake 4: Treating environment variable values as integers

Incorrect:

```python
import os

os.environ["AGE"] = "22"

age = os.getenv("AGE")

print(age + 5)
```

This produces a `TypeError` because `age` is a string.

Correct:

```python
age = int(os.getenv("AGE", "0"))

print(age + 5)
```

### Mistake 5: Assuming Python changes are permanent

```python
import os

os.environ["APP_MODE"] = "production"
```

This changes the current process environment. It does not permanently change Windows settings.

### Mistake 6: Hardcoding secret values

Avoid placing real passwords and API keys directly inside source code, especially in projects uploaded to GitHub.

### Mistake 7: Publishing environment variables

Avoid printing or sharing the entire environment:

```python
print(os.environ)
```

It may expose passwords, access tokens, or other private configuration values.

---

## 9. Edge cases

### 1. Environment variable does not exist

```python
import os

value = os.getenv("NOT_CREATED")

print(value)
```

Output:

```text
None
```

Use a default value when appropriate.

### 2. Empty environment variable

```python
import os

os.environ["APP_NAME"] = ""

print(os.getenv("APP_NAME"))
```

Output is an empty string.

An empty string is different from `None`.

You can check both:

```python
if not os.getenv("APP_NAME"):
    print("APP_NAME is missing or empty")
```

### 3. Number conversion can fail

```python
import os

os.environ["APP_PORT"] = "hello"

port = int(os.getenv("APP_PORT"))
```

This raises `ValueError`.

The value exists, but it cannot be converted into an integer.

### 4. Boolean conversion

Do not use this:

```python
debug = bool(os.getenv("DEBUG"))
```

Why?

Because:

```python
bool("False")
```

returns:

```text
True
```

Any non-empty string is truthy.

Use this instead:

```python
debug = os.getenv("DEBUG", "False").lower() == "true"
```

### 5. Child process inheritance

A child process normally receives a copy of the environment provided by its parent.

Changes made by the child do not automatically flow back into the parent process.

### 6. Environment variable names

Windows environment variable names are generally case-insensitive.

On Linux and macOS, they are generally case-sensitive.

For portable applications, use consistent names such as:

```text
APP_NAME
DATABASE_URL
API_KEY
DEBUG
```

### 7. Environment variables are not a secure storage system

They can be exposed through process inspection, logs, crash reports, or other mechanisms depending on the operating system and application environment.

Use an appropriate secrets manager for sensitive production credentials.

---

## 10. Related concepts

| Concept | Relationship |
|---|---|
| Python Variables | Values stored inside a Python program |
| Operating System | Manages the environment in which programs run |
| `os` Module | Provides access to operating-system functionality |
| `os.getenv()` | Retrieves an environment variable |
| `os.environ` | Mapping of the current process environment |
| PATH | Environment variable used to locate executable programs |
| Command-Line Arguments | Values passed when launching a program |
| Configuration Files | Files used to store application settings |
| `.env` File | Common text-file format for storing environment configuration |
| `python-dotenv` | Third-party package that can load `.env` files |
| Virtual Environment | Isolated Python installation and package environment |
| API Keys | Credentials that applications may retrieve from environment variables |

### Environment Variables vs Command-Line Arguments

These concepts are related but different.

| Environment Variables | Command-Line Arguments |
|---|---|
| Passed through the process environment | Passed as arguments when launching a program |
| Often used for configuration | Often used for specific execution instructions |
| Accessed using `os` | Commonly accessed using `sys.argv` |
| Can be inherited by child processes | Passed explicitly when launching the program |

Example:

```powershell
$env:APP_MODE = "development"
python main.py report.csv
```

Here:

- `APP_MODE` is an environment variable.
- `report.csv` is a command-line argument.

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I can import and use the `os` module.
- [ ] I can read environment variables using `os.getenv()`.
- [ ] I understand `os.environ`.
- [ ] I can create and modify environment variables.
- [ ] I can convert environment variable strings into integers and Booleans.
- [ ] I understand the difference between environment variables and command-line arguments.
- [ ] I understand why environment variables are useful for API keys and application configuration.

**---
