---
title: "Installing Packages"
type: python-concept
level: 1
topic: 1
tags: [pip, packages]
---

## 1. What is it?

**Installing packages means adding external Python software to your Python environment so that you can use its functionality in your programs.**

Python comes with many built-in features and modules, but sometimes you need additional functionality.

For example:

- NumPy helps with numerical calculations.
- Pandas helps with data manipulation and analysis.
- Matplotlib helps create graphs and visualizations.
- Seaborn helps create statistical visualizations.
- Streamlit helps build interactive web applications.
- Requests helps communicate with web APIs.

These packages are not all included in a standard Python installation. You need to install them before using them.

### What is a package?

A package is a collection of Python modules organized together.

For example, Pandas provides functionality for:

- Working with tables.
- Reading CSV files.
- Reading Excel files.
- Cleaning datasets.
- Filtering data.
- Grouping and aggregating information.

Instead of writing all this functionality yourself, you can install Pandas and reuse its existing code.

### Where do Python packages come from?

Python has a central package repository called **PyPI (Python Package Index)**.

Official website:

https://pypi.org/

PyPI contains thousands of third-party Python projects that developers can publish and install.

### Important terminology

| Term | Meaning |
|---|---|
| Package | Reusable Python software distributed for installation |
| Module | A Python file containing reusable code |
| Library | A collection of reusable programming functionality |
| PyPI | Python Package Index, a repository of Python packages |
| pip | A package installer for Python |
| Dependency | Another package required by a package or application |
| Wheel | A built distribution format for Python packages |
| Source Distribution | A package distributed as source code |

---

## 2. Why does it exist?

Installing packages allows developers to use existing solutions instead of building every feature from scratch.

Imagine you want to analyse a sales dataset containing 100,000 rows.

Without an appropriate library, you would have to write a lot of code to handle:

- Reading the file.
- Organizing rows and columns.
- Filtering records.
- Handling missing values.
- Calculating statistics.

With Pandas, many of these tasks become much easier.

### Main purposes

1. **Save development time:** Reuse functionality created by other developers.
2. **Extend Python:** Add features that are not included in the standard library.
3. **Improve productivity:** Solve complex problems with less code.
4. **Use specialized tools:** Work with data science, automation, AI, web development and more.
5. **Avoid reinventing the wheel:** Use established solutions instead of implementing everything yourself.

### Real-world example

Suppose you want to calculate the average sales value from a dataset.

Using basic Python:

```python
sales = [1000, 2000, 3000, 4000]

average = sum(sales) / len(sales)

print(average)
```

Using NumPy:

```python
import numpy as np

sales = [1000, 2000, 3000, 4000]

average = np.mean(sales)

print(average)
```

Both approaches work.

However, NumPy provides many additional numerical operations that become useful when working with larger and more complex datasets.

---

## 3. When should I use it?

Install a package when your project requires functionality that is not available in Python's built-in features or existing project dependencies.

### Common situations

| Requirement | Package |
|---|---|
| Numerical calculations | NumPy |
| Data analysis | Pandas |
| Data visualization | Matplotlib |
| Statistical visualization | Seaborn |
| Interactive dashboards | Streamlit |
| HTTP requests | Requests |
| Excel operations | OpenPyXL |
| Machine learning | Scikit-learn |
| Deep learning | PyTorch |
| Database operations | SQLAlchemy |

### When should you NOT install a package?

- When Python already provides the functionality you need.
- When you only need a simple calculation.
- When the package is unnecessary for your project.
- When you do not trust the package's source.
- When the package is incompatible with your Python version.

### Standard library vs external packages

Python already includes a collection of modules called the **standard library**.

Examples:

```python
import os
import sys
import math
import random
import datetime
```

You do not normally need to install these modules separately.

External packages, such as Pandas, generally need to be installed.

**Remember:** Not every import requires a package installation.

---

## 4. How does it work?

Let's understand what happens when you install a package.

Suppose you want to install Pandas.

### Step 1: Open a terminal

You can use:

- Command Prompt.
- PowerShell.
- VS Code terminal.
- Another compatible terminal.

### Step 2: Execute the installation command

```powershell
py -m pip install pandas
```

This tells Python to run the `pip` module and install Pandas.

### Step 3: pip finds the package

pip searches the configured package indexes, usually PyPI.

It identifies the requested package and its available distribution.

### Step 4: pip checks dependencies

Some packages require other packages to work.

For example, Pandas depends on packages such as NumPy and other supporting components.

pip checks and installs the required dependencies when necessary.

### Step 5: Package files are installed

The package is installed into the Python environment associated with the Python interpreter running pip.

The package is usually placed inside a directory called `site-packages`.

Example structure:

```text
Python Environment/
│
├── Scripts/
│
├── Lib/
│   └── site-packages/
│       │
│       ├── pandas/
│       ├── numpy/
│       └── matplotlib/
│
└── pyvenv.cfg
```

This is an illustrative environment structure; exact locations vary by operating system and installation.

### Step 6: Import and use the package

After installation, you can use it in Python.

```python
import pandas as pd

data = {
    "Name": ["Aman", "Rahul", "Mohak"],
    "Marks": [85, 90, 95]
}

df = pd.DataFrame(data)

print(df)
```

### Complete installation flow

```text
Open Terminal
      |
      v
Run pip install command
      |
      v
pip contacts package index
      |
      v
Find requested package
      |
      v
Resolve dependencies
      |
      v
Download package files
      |
      v
Install into Python environment
      |
      v
Import package in Python
      |
      v
Use its functionality
```

### What is site-packages?

`site-packages` is a directory where Python installations commonly store third-party packages.

When you install Pandas, its files are generally placed in a `site-packages` directory belonging to the selected Python environment.

You can find the location using:

```python
import site

print(site.getsitepackages())
```

Note: This function may behave differently in some environments, including certain virtual environments.

---

## 5. Syntax and rules

The most common way to install Python packages is through pip.

### 1. Basic installation

```powershell
py -m pip install package_name
```

Example:

```powershell
py -m pip install pandas
```

### 2. Install multiple packages

```powershell
py -m pip install numpy pandas matplotlib seaborn
```

This installs multiple packages in one command.

### 3. Install a specific version

```powershell
py -m pip install pandas==2.2.3
```

The `==` operator requests a specific version.

Other useful version specifiers include:

| Operator | Meaning | Example |
|---|---|---|
| `==` | Exactly this version | `pandas==2.2.3` |
| `>=` | This version or newer | `pandas>=2.2` |
| `<=` | This version or older | `pandas<=3.0` |
| `>` | Newer than this version | `pandas>2.0` |
| `<` | Older than this version | `pandas<3.0` |
| `!=` | Exclude this version | `pandas!=2.2.0` |

### 4. Install a specific version range

```powershell
py -m pip install "pandas>=2.2,<3.0"
```

This requests a version that satisfies both conditions.

### 5. Upgrade a package

```powershell
py -m pip install --upgrade pandas
```

This asks pip to upgrade Pandas to a newer compatible version available from the configured package index.

### 6. Install a package for a particular Python version

If you have multiple Python versions installed:

```powershell
py -3.14 -m pip install pandas
```

This runs pip through Python 3.14.

It helps ensure that the package is installed into the intended Python installation.

### 7. Check installed packages

```powershell
py -m pip list
```

This displays packages installed in the selected environment.

### 8. Check a particular package

```powershell
py -m pip show pandas
```

This displays information such as:

- Package name.
- Version.
- Installation location.
- Dependencies.

### 9. Check whether pip is available

```powershell
py -m pip --version
```

### 10. Install packages from a requirements file

Suppose you have a file named `requirements.txt`:

```text
pandas
numpy
matplotlib
seaborn
```

Install everything listed in it:

```powershell
py -m pip install -r requirements.txt
```

This is particularly useful when setting up an existing project.

### 11. Install a package using a requirements file with versions

```text
pandas==2.2.3
numpy==2.1.3
matplotlib==3.9.2
```

These are example version pins. Actual compatible versions should be selected for your project and Python environment.

### 12. Import after installation

Installation happens in the terminal.

Importing happens inside Python code.

Terminal:

```powershell
py -m pip install numpy
```

Python:

```python
import numpy as np

print(np.array([10, 20, 30]))
```

Do not confuse these two operations.

---

## 6. Parameters and return values

Package installation is usually performed through terminal commands rather than Python functions.

However, the pip command supports useful options.

### A. install

```powershell
py -m pip install [options] package_name
```

Common options:

| Option | Purpose |
|---|---|
| `--upgrade` | Upgrade an installed package |
| `--user` | Install into the current user's Python package location |
| `--no-deps` | Do not install dependencies |
| `--no-cache-dir` | Disable pip's cache |
| `--pre` | Include pre-release versions |
| `-r` | Install packages listed in a requirements file |
| `-U` | Short form of `--upgrade` |

Example:

```powershell
py -m pip install --upgrade numpy
```

### B. pip list

```powershell
py -m pip list
```

Displays installed packages and their versions.

### C. pip show

```powershell
py -m pip show pandas
```

Displays information about a particular installed package.

### D. pip freeze

```powershell
py -m pip freeze
```

Displays installed packages in a requirements-style format.

You can save the output:

```powershell
py -m pip freeze > requirements.txt
```

This creates or overwrites a file named `requirements.txt`.

### E. pip check

```powershell
py -m pip check
```

Checks whether installed packages have compatible dependencies.

### Important distinction

| Command | Purpose |
|---|---|
| `pip install` | Install packages |
| `pip list` | Display installed packages |
| `pip show` | Display package information |
| `pip freeze` | Display installed versions in requirements format |
| `pip check` | Check dependency compatibility |

---

## 7. My practical examples

### Example 1: Install NumPy

Open PowerShell:

```powershell
py -m pip install numpy
```

Create a Python file:

```python
import numpy as np

numbers = np.array([10, 20, 30, 40, 50])

print(numbers)
print("Sum:", np.sum(numbers))
print("Average:", np.mean(numbers))
```

Expected output:

```text
[10 20 30 40 50]
Sum: 150
Average: 30.0
```

### Example 2: Install Pandas

Terminal:

```powershell
py -m pip install pandas
```

Python:

```python
import pandas as pd

data = {
    "Product": ["Laptop", "Mouse", "Keyboard"],
    "Price": [50000, 500, 1500]
}

df = pd.DataFrame(data)

print(df)
```

### Example 3: Install Matplotlib

Terminal:

```powershell
py -m pip install matplotlib
```

Python:

```python
import matplotlib.pyplot as plt

products = ["Laptop", "Mouse", "Keyboard"]
sales = [50, 100, 75]

plt.bar(products, sales)

plt.title("Product Sales")
plt.xlabel("Products")
plt.ylabel("Sales")

plt.show()
```

### Example 4: Install multiple packages

```powershell
py -m pip install numpy pandas matplotlib seaborn openpyxl
```

### Example 5: Create a requirements file

Create a file named:

```text
requirements.txt
```

Add:

```text
numpy
pandas
matplotlib
seaborn
```

Run:

```powershell
py -m pip install -r requirements.txt
```

All listed packages will be installed into the selected environment.

### Example 6: Check whether installation was successful

```powershell
py -m pip show pandas
```

Then run:

```python
import pandas as pd

print(pd.__version__)
```

If the import works and the version is displayed, Pandas is available to that Python interpreter.

---

## 8. Common mistakes

### Mistake 1: Using pip inside a Python file

Incorrect:

```python
pip install pandas
```

This is a terminal command, not Python syntax.

Correct terminal command:

```powershell
py -m pip install pandas
```

Then inside your Python file:

```python
import pandas as pd
```

### Mistake 2: Installing into the wrong Python environment

Suppose you have Python 3.13 and Python 3.14 installed.

You install Pandas using one interpreter but run your program using another.

You may receive:

```text
ModuleNotFoundError: No module named 'pandas'
```

Use the same interpreter for installation and execution.

For example:

```powershell
py -3.14 -m pip install pandas
py -3.14 main.py
```

### Mistake 3: Confusing package names and import names

Sometimes the name used to install a package differs from the name used to import it.

Examples:

| Installation name | Import name |
|---|---|
| `Pillow` | `PIL` |
| `scikit-learn` | `sklearn` |
| `beautifulsoup4` | `bs4` |
| `opencv-python` | `cv2` |

Example:

```powershell
py -m pip install Pillow
```

Python:

```python
from PIL import Image
```

### Mistake 4: Assuming every package is compatible

Some packages may not support your Python version or operating system.

Check package compatibility before installation.

### Mistake 5: Installing packages globally for every project

Installing everything into one shared Python installation can create dependency conflicts.

Virtual environments help isolate project dependencies.

We will study this in the upcoming Virtual Environments concept.

### Mistake 6: Installing unnecessary packages

Every additional dependency creates something else that may require maintenance or updates.

Install only what your project actually needs.

### Mistake 7: Confusing `pip install` with `import`

`pip install` downloads and installs a package.

`import` makes the installed module available to your Python program.

They perform different jobs.

---

## 9. Edge cases

### 1. Package already installed

If you run:

```powershell
py -m pip install pandas
```

and Pandas is already installed at a compatible version, pip may report that the requirement is already satisfied.

You do not need to reinstall it.

### 2. Package installation fails

An installation may fail because of:

- Network problems.
- Incorrect package names.
- Unsupported Python versions.
- Missing compatible distributions.
- Build-tool requirements.
- Dependency conflicts.

Read the error message before trying random fixes.

### 3. No compatible version available

A package may not provide a compatible release for your Python version or operating system.

You may need another package version or a different environment.

### 4. Dependency conflicts

Suppose Package A requires one version of a dependency while Package B requires an incompatible version.

Installing both can result in dependency conflicts.

Use compatible package versions and isolated environments.

### 5. Pre-release packages

Some packages publish development or pre-release versions.

You can request them using:

```powershell
py -m pip install --pre package_name
```

Pre-release software may contain bugs and should be used deliberately.

### 6. Internet connection

Installing from PyPI normally requires internet access unless the required package files are already available locally or through a configured package index.

### 7. Package installation does not guarantee successful imports

A package can install successfully but still fail when imported because of incompatible dependencies, missing system libraries, or other runtime issues.

### 8. Package names are not always unique or trustworthy

Before installing an unfamiliar package, check its official project page, publisher, documentation, and reputation.

Avoid installing packages just because their names look similar to popular libraries.

---

## 10. Related concepts

| Concept | Meaning |
|---|---|
| pip | Python package installer |
| PyPI | Python Package Index |
| Package | Reusable Python software |
| Module | Python file containing reusable code |
| Library | Collection of reusable programming functionality |
| Dependency | Software required by another package |
| site-packages | Common location for installed Python packages |
| requirements.txt | File listing project dependencies |
| Virtual Environment | Isolated Python environment |
| Wheel | Built Python distribution format |
| Source Distribution | Package distributed as source code |
| Package Version | Identifies a particular release |
| Import | Makes a module available in Python code |
| Standard Library | Modules included with Python |
| Dependency Conflict | Incompatible package requirements |

### Important distinction: pip vs PyPI

These are not the same thing.

| pip | PyPI |
|---|---|
| Package installer | Package repository |
| Downloads and installs packages | Hosts published package distributions |
| A tool you run | A service you access |

Think of PyPI as a library containing books and pip as the service that retrieves and installs them.

### Important distinction: Installation vs Import

```powershell
py -m pip install pandas
```

This installs Pandas.

```python
import pandas
```

This imports Pandas into your Python program.

Installing and importing are two separate operations.

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
- [ ] I understand what Python packages are.
- [ ] I understand the difference between pip and PyPI.
- [ ] I can install a package using `py -m pip install`.
- [ ] I can install multiple packages.
- [ ] I can install a specific package version.
- [ ] I can upgrade an installed package.
- [ ] I can check installed packages using `pip list`.
- [ ] I can inspect package information using `pip show`.
- [ ] I understand `requirements.txt`.
- [ ] I understand the difference between installing and importing.
- [ ] I can recognize a Python environment mismatch.
- [ ] I understand why package compatibility matters.

**---
