---
title: "Installing Python"
type: python-concept
level: 1
topic: 1
tags: []
---

## 1. What is it?

Installing Python means setting up the Python programming language on your computer so that you can write, execute, and test Python programs.

When you install Python, your computer gets the essential components required to work with Python, such as:

| Component | Purpose |
|---|---|
| Python Interpreter | Executes Python code. |
| Standard Library | Provides built-in modules for common tasks. |
| pip | Installs additional Python packages. |
| IDLE | Provides a basic Python editor and interactive shell. |
| Python Launcher (Windows) | Helps select and launch installed Python versions. |

**Important:** Installing Python does not mean installing a code editor.

Python and code editors are separate things.

For example:

- Python is the software that executes your code.
- VS Code is an editor where you write your code.
- IDLE is a basic editor and interactive shell included with many Python installations.

## 2. Why does it exist?

A computer cannot directly understand Python source code as instructions for its processor.

It needs a Python implementation that can process and execute that code.

Installing Python makes this possible.

You need Python installed to:

1. Execute `.py` files.
2. Run Python commands in a terminal.
3. Use Python libraries such as NumPy, Pandas, and Matplotlib.
4. Build applications and automation scripts.
5. Work with data analysis, machine learning, and artificial intelligence.
6. Practice Python programming on your computer.

Without a suitable Python interpreter, you cannot normally execute Python programs locally.

## 3. When should I use it?

You should install Python when:

- You are starting to learn Python.
- You want to execute Python programs on your computer.
- You want to build desktop applications or automation tools.
- You want to perform data analysis using Pandas and NumPy.
- You want to work with frameworks and external libraries.
- You need to run Python projects locally.

You may not need to install Python separately when:

- You are using an online Python environment such as Google Colab.
- You are using a cloud platform that already provides Python.
- Python is already installed and configured on your computer.

**Remember:** You generally need only one suitable Python installation to get started. You do not need to reinstall Python every time you start a new project.

## 4. How does it work?

Let's understand the installation process using Windows.

### Step 1: Download Python

Visit the official Python website:

https://www.python.org/downloads/

You will find the latest stable Python release available for your operating system.

Download the Windows installer.

<text>Official download page</text>

### Step 2: Run the installer

Open the downloaded installer.

You will see installation options.

Important options include:

| Option | Purpose |
|---|---|
| Install Now | Installs Python using the default settings. |
| Customize Installation | Allows you to choose installation components and settings. |
| Add Python to PATH | Makes Python easier to launch from the terminal. |
| Install Launcher | Installs the Python Launcher, which helps manage Python versions. |

**Important: Enable "Add Python to PATH" when available.**

This makes it easier to execute Python commands from Command Prompt or PowerShell.

### Step 3: Complete installation

Click Install Now or configure the installation according to your requirements.

Wait until the installation finishes.

### Step 4: Verify installation

Open Command Prompt or PowerShell.

Run:

```powershell
python --version
```

You should see output similar to:

```text
Python 3.14.x
```

The exact version depends on the release you installed.

You can also try:

```powershell
py --version
```

The `py` command uses the Python Launcher on Windows.

### Step 5: Check pip

Run:

```powershell
py -m pip --version
```

This checks whether pip is available for the Python installation selected by `py`.

### Step 6: Run your first Python command

In the terminal, enter:

```powershell
py
```

You should enter the Python interactive shell.

Now write:

```python
print("Python is successfully installed!")
```

Output:

```text
Python is successfully installed!
```

To exit the interactive shell:

```python
exit()
```

You have now verified that Python can execute code.

### Understanding the installation process

```text
Download Python
      |
      v
Run Installer
      |
      v
Install Python Components
      |
      v
Configure PATH (optional but recommended)
      |
      v
Open Terminal
      |
      v
Verify Python Version
      |
      v
Execute Python Code
```

## 5. Syntax and rules

Installing Python does not have Python programming syntax. It is a software installation and configuration process.

However, there are important terminal commands you should understand.

### A. Check Python version

```powershell
python --version
```

or:

```powershell
py --version
```

Displays the Python version selected by the command.

### B. Find Python executable location

```powershell
where.exe python
```

Displays the locations of Python executables found through PATH.

You can also use:

```powershell
py -0p
```

Lists Python installations detected by the Windows Python Launcher, including their paths.

### C. Launch Python

```powershell
python
```

or:

```powershell
py
```

Starts the interactive Python shell.

### D. Run a Python file

Suppose you have a file named `hello.py`.

Run:

```powershell
py hello.py
```

This executes the Python file.

### E. Select a specific Python version

If multiple versions are installed, you can select one:

```powershell
py -3.14
```

To execute a file using that version:

```powershell
py -3.14 hello.py
```

### Important rules

1. Download Python from the official website whenever possible.
2. Choose a stable release rather than an experimental pre-release for normal learning and development.
3. Check your Python version after installation.
4. Keep track of which Python installation your terminal is using.
5. Do not confuse Python installation with package installation.
6. Do not reinstall Python just because a particular package fails to install.

### Python installation vs package installation

| Python installation | Package installation |
|---|---|
| Installs the Python environment. | Adds additional functionality to Python. |
| Usually done through the Python installer. | Usually done using pip. |
| Provides the interpreter. | Provides libraries such as NumPy and Pandas. |
| Example: Installing Python 3.14. | Example: `py -m pip install numpy`. |

## 6. Parameters and return values

Installing Python is not a Python function, so it does not have parameters or return values.

However, some installation-related commands accept options.

| Command | Purpose |
|---|---|
| `python --version` | Displays the Python version. |
| `py --version` | Displays the version selected by the launcher. |
| `py -0p` | Lists detected Python installations and their paths. |
| `where.exe python` | Shows Python executables found through PATH. |
| `py -3.14` | Launches Python 3.14, if installed. |
| `py -m pip --version` | Displays pip information for the selected interpreter. |

These are terminal commands, not Python functions.

## 7. My practical examples

### Example 1: Verify Python installation

Open PowerShell and execute:

```powershell
python --version
```

Then execute:

```powershell
py --version
```

Compare the outputs.

### Example 2: Check Python installation locations

```powershell
py -0p
```

Observe how many Python installations are detected.

### Example 3: Execute a Python file

Create a file called `installation_test.py`.

Write:

```python
print("Welcome to Python!")
print("Installation successful.")
print("I am ready to learn Python.")
```

Save the file.

Open PowerShell in the folder containing the file and execute:

```powershell
py installation_test.py
```

Expected output:

```text
Welcome to Python!
Installation successful.
I am ready to learn Python.
```

### Example 4: Verify pip

Execute:

```powershell
py -m pip --version
```

Check whether pip is available and note which Python installation it belongs to.

### My practice assignment

Complete these tasks without copying the commands from this note:

- [ ] Find your installed Python version.
- [ ] Find the location of your Python executable.
- [ ] Check whether pip is installed.
- [ ] Open the Python interactive shell.
- [ ] Execute a Python statement inside the shell.
- [ ] Create and execute a `.py` file.
- [ ] Find out whether your computer has multiple Python versions installed.

## 8. Common mistakes

### Mistake 1: Forgetting to add Python to PATH

**Problem:** You install Python but `python` is not recognized in the terminal.

**Reason:** Windows cannot find the Python executable through the PATH environment variable.

**Solution:**

- Try `py --version`.
- If the Python Launcher works, you can use `py` instead.
- Otherwise, configure PATH through Windows environment variables or modify the Python installation.

### Mistake 2: Installing Python from an unreliable website

**Problem:** You download an installer from an unknown website.

**Reason:** Unofficial installers may be modified, outdated, or unsafe.

**Solution:** Download Python from:

https://www.python.org/downloads/

### Mistake 3: Confusing Python with pip

**Problem:** You think installing pip means installing Python.

**Reason:** They have different responsibilities.

**Solution:**

- Python executes Python code.
- pip installs Python packages.

### Mistake 4: Having multiple Python versions

**Problem:** You install multiple versions and do not know which one is running.

**Reason:** Different commands or PATH entries may point to different installations.

**Solution:**

```powershell
py -0p
```

Use a specific version when necessary:

```powershell
py -3.14
```

### Mistake 5: Using the wrong terminal command

**Problem:** You enter a Python statement directly into PowerShell.

For example:

```powershell
print("Hello")
```

**Reason:** `print()` is Python syntax, not a PowerShell command.

**Solution:** First enter the Python shell using:

```powershell
py
```

Then execute:

```python
print("Hello")
```

### Mistake 6: Reinstalling Python unnecessarily

**Problem:** You reinstall Python whenever a package or project encounters an error.

**Reason:** Many errors are caused by incorrect package versions, environments, PATH settings, or project configurations.

**Solution:** Identify the actual cause before reinstalling Python.

## 9. Edge cases

### Case 1: Python is installed but the command does not work

Python may be installed correctly, but PATH may not be configured.

Try:

```powershell
py --version
```

If this works, the Python Launcher can locate an installation even if `python` cannot.

### Case 2: Microsoft Store opens when you type Python

Windows may have an App Execution Alias enabled for Python.

This can redirect the command to the Microsoft Store instead of your intended installation.

Check Windows Settings:

**Settings → Apps → Advanced app settings → App execution aliases**

Review the Python-related aliases.

### Case 3: Multiple Python versions are installed

For example:

- Python 3.12
- Python 3.13
- Python 3.14

You can check detected installations using:

```powershell
py -0p
```

And select a specific version:

```powershell
py -3.14
```

### Case 4: Python works in one terminal but not another

Different terminals may have different PATH configurations or may have been opened before environment variables were updated.

Close and reopen the terminal, then verify again.

### Case 5: Python installation succeeds but pip is unavailable

Try:

```powershell
py -m ensurepip --upgrade
```

This attempts to install or upgrade pip using the selected Python installation's bundled resources.

### Case 6: A package does not support your Python version

Not every external package supports every Python release immediately.

For example, a package may support Python 3.13 but not yet support Python 3.14.

Check package compatibility before changing your Python installation.

## 10. Related concepts

| Concept | Relationship |
|---|---|
| [Python Version Compatibility](#/read/level-01-foundations/01-python-introduction-and-environment/11-python-version-compatibility) | Helps determine which Python version is suitable for your projects. |
| [Python Interpreter](#/read/level-01-foundations/01-python-introduction-and-environment/13-python-interpreter) | The component that executes Python code. |
| [Python Launcher](#/read/level-01-foundations/01-python-introduction-and-environment/31-python-version-management) | Helps select Python versions on Windows. |
| [Python PATH](#/read/level-01-foundations/01-python-introduction-and-environment/25-environment-variables) | Allows Windows to locate Python executables. |
| [Command-Line Execution](#/read/level-01-foundations/01-python-introduction-and-environment/23-command-line-execution) | Teaches how to execute Python programs through a terminal. |
| [IDLE](#/read/level-01-foundations/01-python-introduction-and-environment/21-idle) | A basic editor and interactive shell included with many Python installations. |
| [pip](#/read/level-01-foundations/01-python-introduction-and-environment/28-pip) | The package installer commonly used with Python. |
| [Installing Packages](#/read/level-01-foundations/01-python-introduction-and-environment/29-installing-packages) | Explains how to install external Python libraries. |
| [Virtual Environments](#/read/level-01-foundations/01-python-introduction-and-environment/26-virtual-environments) | Allows projects to maintain separate Python package environments. |

---

## 12. Mastery checklist

- [ ] I understand what installing Python means.
- [ ] I can explain why Python needs to be installed.
- [ ] I know the official Python download website.
- [ ] I understand the important installer options.
- [ ] I understand what Add Python to PATH does.
- [ ] I can verify my Python installation.
- [ ] I can check the Python executable location.
- [ ] I can identify multiple Python installations.
- [ ] I understand the difference between Python and pip.
- [ ] I can execute a Python file through PowerShell.
- [ ] I understand common installation problems.
- [ ] I can troubleshoot basic Python installation issues.
