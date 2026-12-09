---
title: "Test-Driven Development"
type: python-concept
level: 10
topic: 42
tags: []
---

## 1. What is it?
**TDD means writing a failing test first, then the smallest code to pass it, then cleaning up: red, green, refactor.**

```python
# 1. RED: write the test first
def test_fizzbuzz():
    assert fizzbuzz(3) == "Fizz"
    assert fizzbuzz(5) == "Buzz"
    assert fizzbuzz(15) == "FizzBuzz"
    assert fizzbuzz(7) == "7"

# 2. GREEN: simplest code that passes
def fizzbuzz(n):
    if n % 15 == 0: return "FizzBuzz"
    if n % 3 == 0: return "Fizz"
    if n % 5 == 0: return "Buzz"
    return str(n)

test_fizzbuzz()
print("green")
```

```text
green
```

---

## 2. Why does it exist?
It shapes design (code that is easy to test is usually well structured) and gives immediate feedback. It suits well-defined logic more than exploratory work.

---

## 4. How does it work?
Keep cycles tiny: one failing test, a few lines, run again. Refactor only when green.
> 🧠 **Remember:** red, green, refactor.

---

## 8. Common mistakes
### Mistake 1: Writing many tests before any code
Take small steps.

---

## 10. Related concepts
- Unit Testing
- Test Cases
- Test Automation

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
