---
title: "Separation of Concerns"
type: python-concept
level: 10
topic: 43
tags: []
---

## 1. What is it?
**Separation of concerns means each part of the program handles one kind of job: input, logic, storage, display.**

```python
# Logic: pure and easy to test
def apply_discount(price, percent):
    return round(price * (1 - percent / 100), 2)

# I/O: separate
def main():
    price = 80.0
    print(f"Pay: {apply_discount(price, 25)}")

main()
```

```text
Pay: 60.0
```

---

## 2. Why does it exist?
When logic doesn't touch the keyboard, files or network, you can test it with plain function calls and reuse it elsewhere.

---

## 4. How does it work?
Typical layers: presentation (UI/CLI), business logic, data access. Dependencies point inward: logic shouldn't import the UI.
> 🧠 **Remember:** calculate in one place, print in another.

---

## 8. Common mistakes
### Mistake 1: A function that reads input, calculates and prints
It can't be tested without a keyboard.

---

## 10. Related concepts
- Modularity
- Code Maintainability
- Unit Testing

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
