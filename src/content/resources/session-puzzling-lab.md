---
title: "Session Puzzling Lab"
kind: Practice lab
description: "A deliberately vulnerable PHP portal where separate workflows share session variables. The goal is to reach the admin user's profile page."
link: https://github.com/chmakorkrich/session-puzzling-demo
image: ./images/session-puzzling-lab.webp
imageAlt: "The lab's start page, SecureAuth Portal, with buttons to log in, create an account and reset the password"
order: 3
---

You need PHP 7.4 or later. Run it on your own machine only, because it is vulnerable on purpose.

```bash
git clone https://github.com/chmakorkrich/session-puzzling-demo
cd session-puzzling-demo
php -S localhost:8080
```

Then open `http://localhost:8080`.
