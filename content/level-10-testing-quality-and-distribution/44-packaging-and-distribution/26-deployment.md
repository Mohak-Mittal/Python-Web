---
title: "Deployment"
type: python-concept
level: 10
topic: 44
tags: []
---

## 1. What is it?
**Deployment is getting your program running where users or servers can use it: a package, a container, a bundle or a service.**

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY src/ ./src/
CMD ["python", "-m", "myapp"]
```

---

## 2. Why does it exist?
Options: publish to PyPI for libraries and CLIs, build Docker images for services, use PyInstaller or `shiv`/`zipapp` for single-file apps, or serverless packaging.

---

## 4. How does it work?
Pin dependencies, run as a non-root user, keep secrets out of the image (use environment variables or a secrets manager), and add health checks and logging.
> ⚠️ **Watch out:** never bake passwords into images or repositories.

---

## 8. Common mistakes
### Mistake 1: Deploying "whatever is on my laptop"
Build from a clean checkout in CI.

---

## 10. Related concepts
- Publishing Packages
- Secure Configuration
- Lock Files

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
