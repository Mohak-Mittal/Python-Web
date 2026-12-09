---
title: "Functional Testing"
type: python-concept
level: 10
topic: 42
tags: []
---

## 1. What is it?
**A functional test checks a whole feature from the user's point of view: given this input, the app produces the right output.**

```python
import subprocess, sys
code = "import sys; print(sum(int(x) for x in sys.argv[1:]))"
r = subprocess.run([sys.executable, "-c", code, "2", "3", "4"], capture_output=True, text=True)
assert r.stdout.strip() == "9"
print("CLI works end to end")
```

```text
CLI works end to end
```

---

## 2. Why does it exist?
It treats the program as a black box. Examples: run the command-line tool, call the web endpoint, click through a page.

---

## 4. How does it work?
Functional tests are slower and more fragile than unit tests, so test the main user journeys and leave detail to unit tests.
> 🧠 **Remember:** functional = "does the feature work?"

---

## 8. Common mistakes
### Mistake 1: Testing every detail through the UI
It's slow and flaky; push detail down to unit tests.

---

## 10. Related concepts
- Integration Testing
- Regression Testing
- Test Automation

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
