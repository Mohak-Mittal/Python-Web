---
title: "Test Fixtures"
type: python-concept
level: 10
topic: 42
tags: []
---

## 1. What is it?
**A fixture is the setup and cleanup around tests: `setUp`/`tearDown` per test, `setUpClass`/`tearDownClass` per class.**

```python
import unittest, io, tempfile, os

class TestFile(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp()
        self.path = os.path.join(self.dir, "a.txt")
        open(self.path, "w").write("hi")
    def tearDown(self):
        os.remove(self.path); os.rmdir(self.dir)
    def test_read(self):
        self.assertEqual(open(self.path).read(), "hi")

res = unittest.TextTestRunner(stream=io.StringIO()).run(unittest.defaultTestLoader.loadTestsFromTestCase(TestFile))
print(res.wasSuccessful())
```

```text
True
```

---

## 2. Why does it exist?
Fresh state per test keeps tests independent. `addCleanup(func)` registers cleanup right where you create the resource.

---

## 4. How does it work?
In pytest, fixtures are functions marked `@pytest.fixture` that tests receive as arguments.
> 💡 **Tip:** `self.addCleanup` still runs if `setUp` fails halfway.

---

## 8. Common mistakes
### Mistake 1: Sharing mutable state between tests
Create it in `setUp`, not at class level.

---

## 10. Related concepts
- Test Cases
- Test Suites
- pytest

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
