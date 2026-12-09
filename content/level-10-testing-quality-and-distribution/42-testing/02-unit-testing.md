---
title: "Unit Testing"
type: python-concept
level: 10
topic: 42
tags: []
---

## 1. What is it?
**A unit test checks one small piece of code (a function or class) in isolation.**

```python
import unittest

def is_even(n): return n % 2 == 0

class TestIsEven(unittest.TestCase):
    def test_even(self): self.assertTrue(is_even(4))
    def test_odd(self): self.assertFalse(is_even(7))
    def test_zero(self): self.assertTrue(is_even(0))

r = unittest.TextTestRunner(stream=__import__("io").StringIO()).run(unittest.defaultTestLoader.loadTestsFromTestCase(TestIsEven))
print(r.testsRun, r.wasSuccessful())
```

```text
3 True
```

---

## 2. Why does it exist?
Unit tests are fast and pinpoint failures. Replace slow parts (database, network) with fakes so only your logic is tested.

---

## 4. How does it work?
The "test pyramid": many unit tests, fewer integration tests, very few end-to-end tests.
> 💡 **Tip:** if a unit test needs the internet, it isn't a unit test.

---

## 8. Common mistakes
### Mistake 1: Testing implementation details
Test behavior so refactoring doesn't break tests.

---

## 10. Related concepts
- Integration Testing
- Test Cases
- Mocking

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
