---
title: "ftplib"
type: python-concept
level: 9
topic: 40
tags: []
---

## 1. What is it?
**`ftplib` is an FTP client for listing, uploading and downloading files on FTP servers.**

```python
from ftplib import FTP

with FTP("ftp.example.com") as ftp:
    ftp.login("user", "password")
    print(ftp.nlst())
    with open("report.txt", "wb") as f:
        ftp.retrbinary("RETR report.txt", f.write)
```

---

## 2. Why does it exist?
Used with legacy systems. Plain FTP sends passwords unencrypted.

---

## 4. How does it work?
Use `ftplib.FTP_TLS` for encryption, or prefer SFTP (a third-party library such as `paramiko`) or HTTPS.
> ⚠️ **Watch out:** plain FTP sends credentials in clear text.

---

## 8. Common mistakes
### Mistake 1: Using `FTP` over the internet
Use `FTP_TLS` or SFTP.

---

## 10. Related concepts
- smtplib
- socket
- ssl

---

## 12. Mastery checklist

- [ ] I understand the concept.
- [ ] I can explain it in my own words.
- [ ] I can write code without copying.
- [ ] I understand its edge cases.
- [ ] I can debug mistakes.
- [ ] I can apply it in a practical problem.
