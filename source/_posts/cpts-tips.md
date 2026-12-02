---
title: "CPTS - How i prepare and win it."
date: 2026-04-05
author: chmakorkrich
lang: km
categories: [Certifications]
description: "អ្វីដែលខ្ញុំបានធ្វើពេលត្រៀមប្រឡង CPTS រួមទាំងការហាត់ធ្វើ labs និងសរសេររបាយការណ៍។"
tags:
  - CPTS
  - certification
  - HackTheBox
  - penetration testing
cover: /assets/img/cover/HTB-CPTS.png
---

## មុនចាប់ផ្ដើម

បើអ្នកកំពុងរៀន CPTS ប្រហែលជាកំពុងចាប់ផ្ដើម ឬជាប់គាំងត្រង់ណាមួយ។ ខ្ញុំចង់ចែករំលែកអ្វីដែលខ្ញុំបានធ្វើពិតៗ៖ អ្វីមានប្រយោជន៍ អ្វីមិនសូវជួយ និងអ្វីដែលខ្ញុំចង់ដឹងមុនចូលប្រឡង។

<img src="/assets/img/images/motivate1.jpeg" alt="Motivation" width="250">
---

## អ្វីដែលខ្ញុំធ្វើមុនប្រឡង

ខ្ញុំមិនមានវិធីសាស្ត្រពិសេសអ្វីទេ។ ខ្ញុំអាន blog មើលវីដេអូ ហើយរៀនពីបទពិសោធន៍របស់អ្នកដែលធ្លាប់ប្រឡងមុន។ It is a good learning approach to read others' mistakes and learn from them.

អ្វីដែលជួយខ្ញុំ គឺការរៀនជាប់លាប់ និងយកចិត្តទុកដាក់លើ resource នីមួយៗ។

**ត្រៀមខ្លួនស្រាវជ្រាវភ្លាមៗពេលជួបអ្វីថ្មី។** ក្នុងការប្រឡង អ្នកទំនងជានឹងជួប technique ដែលមិនធ្លាប់ឃើញ។ កុំភ័យ។ ការស្វែងយល់អ្វីថ្មីបានលឿន និងសម្របវិធីសាស្ត្រ ជាជំនាញសំខាន់របស់ pentester។ 

---

## ដំណាក់កាលទី ១៖ HTB Academy — ៤ ទៅ ៥ ខែ

ពេលចាប់ផ្ដើម ខ្ញុំ **មិនមានបទពិសោធន៍ pentest ពីមុនទេ**។ ខ្ញុំរៀនពី [HTB Academy CPTS learning path](https://academy.hackthebox.com/path/preview/penetration-tester) ជាចម្បង។

ខ្ញុំចំណាយប្រហែល **៤–៥ ខែ** បញ្ចប់ path នេះ ដោយប្រកាន់ខ្ជាប់ច្បាប់ពីរ៖

**ច្បាប់ទី ១៖ កត់ចំណាំអ្វីដែលរៀន។**
ខ្ញុំមិនត្រឹមចម្លង command ទេ។ ខ្ញុំសរសេរថា *ហេតុអ្វី* វាដំណើរការ គោលគំនិតនៅពីក្រោយវាជាអ្វី ហើយពេលណាគួរប្រើក្នុងការងារពិត។ កំណត់ចំណាំបែបនេះមានប្រយោជន៍ជាងបញ្ជី command សុទ្ធៗ។

ខ្ញុំប្រើ [Obsidian](https://obsidian.md/)។ អ្នកអាចប្រើកម្មវិធីកត់ចំណាំដែលខ្លួនស្រួលប្រើ។

**ច្បាប់ទី ២៖ សាកធ្វើ lab និង skill assessment ដោយខ្លួនឯងមុនមើល hint។**
ខ្ញុំសាកដោះស្រាយដោយខ្លួនឯងសិន ទោះការងារ ២០ នាទីចំណាយដល់ ៣ ម៉ោងក៏ដោយ។ ពេលជាប់គាំង ហើយព្យាយាមរកមូលហេតុ នោះហើយជាពេលរៀនបានច្រើន។

ក្រោយបញ្ចប់ module នីមួយៗ ខ្ញុំសរសេរសង្ខេបវិធីដែលបានប្រើ របៀបគិត tool និងកំហុសដែលបានធ្វើ។ វាក្លាយជាឯកសារយោងសំខាន់ពេលប្រឡង។

> **រំលឹក៖** កុំប្រញាប់បញ្ចប់ Academy path តាមកាលកំណត់។ បើរៀនលឿនពេកដោយមិនយល់ច្បាស់ អ្នកនឹងពិបាកក្នុងពេលប្រឡង ១០ ថ្ងៃ។

---

## ដំណាក់កាលទី ២៖ CPTS Preparation Track — ១ ខែ

HTB មាន **CPTS Preparation Track** ដែលប្រមូល machine សម្រាប់ហាត់ជំនាញពាក់ព័ន្ធនឹងការប្រឡង។ ខ្ញុំចំណាយមួយខែធ្វើទាំង ១៥ machine។

### បញ្ជី machine ក្នុង CPTS Preparation Track

| ល.រ. | Machine | OS | ចំណុចសំខាន់ |
|---|---|---|---|
| 1 | Fluffy | Windows | Active Directory / ស្វែងរកព័ត៌មាន |
| 2 | Jeeves | Windows | បង្កើនសិទ្ធិ / KeePass |
| 3 | Trick | Linux | DNS enumeration / LFI |
| 4 | Postman | Linux | Redis / Webmin CVE |
| 5 | Pov | Windows | SSRF / .NET deserialization |
| 6 | TombWatcher | Windows | Active Directory |
| 7 | Media | Windows | វាយប្រហារ media server |
| 8 | VulnCicada | Windows | Active Directory / LDAP |
| 9 | StreamIO | Windows | SQL injection / LAPS |
| 10 | Voleur | Windows | Active Directory / លួច credential |
| 11 | Administrator | Windows | Active Directory / ACL abuse |
| 12 | Authority | Windows | Active Directory Certificate Services |
| 13 | Craft | Linux | Git / SSTI |
| 14 | Redelegate | Windows | Active Directory delegation |
| 15 | Snoopy | Linux | DNS / Command injection |

### របៀបខ្ញុំធ្វើ machine នីមួយៗ

- **Easy និង Medium៖** ខ្ញុំសាកដោយខ្លួនឯងមុន។ ពេលជាប់គាំងលើគោលគំនិតណាមួយ ខ្ញុំប្រើ LLM ជួយពន្យល់ technique មិនមែនសុំចម្លើយផ្ទាល់ទេ។
- **Hard និង Insane៖** ខ្ញុំមើល walkthrough និងអាន writeup ដើម្បីយល់ថាអ្នកមានបទពិសោធន៍ស្វែងរកតម្រុយ ជ្រើស tool និងដោះស្រាយបញ្ហាយ៉ាងម៉េច។ ជំនួសឱ្យចំណាយរាប់សប្ដាហ៍លើ machine មួយ ខ្ញុំដកយក technique សំខាន់ៗមកកត់ទុក។

គោលដៅខ្ញុំគឺរៀនបានអ្វីមួយពី machine នីមួយៗ ដែលអាចយកទៅប្រើពេលប្រឡង។

---

## ដំណាក់កាលទី ៣៖ Playlist CPTS របស់ IppSec

ខ្ញុំមើល **playlist ត្រៀម CPTS របស់ IppSec** ទន្ទឹមនឹងការធ្វើ Preparation Track។ គាត់ពន្យល់ច្បាស់ និងបង្ហាញរបៀបគិតជាជំហានៗ ដែលមានប្រយោជន៍សម្រាប់ pentest។

ខ្ញុំប្រើវិធីដូចពេលធ្វើ machine៖
- Easy/Medium៖ សាកធ្វើមុន រួចមើលវីដេអូដើម្បីប្រៀបធៀបវិធីរបស់ខ្ញុំ។
- Hard/Insane៖ មើល technique មុន រួចកត់ចំណាំ។

🎬 **Playlist៖** [IppSec’s Unofficial CPTS Playlist](https://www.youtube.com/watch?v=H9FcE_FMZio&list=PLidcsTyj9JXItWpbRtTg6aDEj10_F17x5)

> **គន្លឹះ៖** កុំគ្រាន់តែមើល។ ផ្អាកក្រោយជំហាននីមួយៗ ហើយសួរខ្លួនឯងថា «ខ្ញុំអាចធ្វើជំហាននេះឡើងវិញឥឡូវបានទេ?» បើមិនទាន់បាន សូមមើលម្ដងទៀត។

---

## ដំណាក់កាលទី ៤៖ Pro Labs និងបណ្ដាញដែលមានច្រើន host

ខ្ញុំគិតថា Pro Labs ជួយខ្ញុំច្រើនក្នុងដំណាក់កាលនេះ។

ការប្រឡង CPTS ស្ថិតក្នុងបណ្ដាញខាងក្នុងស្រដៀងបរិស្ថានក្រុមហ៊ុន មាន host និង service ច្រើន ហើយត្រូវ pivot ពីកន្លែងមួយទៅកន្លែងមួយ។ **HTB Pro Labs** ជួយឱ្យខ្ញុំស៊ាំនឹងការងារបែបនេះមុនប្រឡង។

ខ្ញុំទិញ Pro Labs មួយខែ ហើយបញ្ចប់ lab ពីរ៖

- **Dante** — ជួយហាត់ network enumeration, pivoting និងការភ្ជាប់ vulnerability នៅលើ host ច្រើន។
- **Zephyr** — ក្រោយសម្រាក ២–៣ ថ្ងៃ ខ្ញុំបន្តទៅ Zephyr ដើម្បីហាត់ពីចំណេះដឹង Active Directory និង lateral movement បន្ថែម។

Lab ទាំងពីរជួយខ្ញុំស្គាល់សញ្ញានៃ misconfiguration services, software ចាស់ដែលយើងស្គាល់ថា (vulnerable software) និង internal service ដែលមិនបានការពារ។ ខ្ញុំក៏រៀនពិនិត្យបណ្ដាញជាជំហានៗ ជំនួសឱ្យផ្ដោតតែលើ machine មួយ។

> **បើអាច គួរតែសាក Pro Labs។** ទោះហាត់តែមួយខែ ក៏ជួយឱ្យស៊ាំនឹង Network environment ដែលមាន host ច្រើន។

---

## ដំណាក់កាលទី ៥៖ សរសេររបាយការណ៍

CPTS មិនចប់ត្រឹមរក flag ទេ។ ត្រូវប្រគល់ **របាយការណ៍ pentest បែប professional**។ ខ្ញុំធ្លាប់មើលស្រាលផ្នែកនេះ ហើយបានធ្លាក់នៅលើកដំបូង។

អត្ថបទដែលជួយខ្ញុំច្រើនបំផុតសរសេរដោយ **Bruno Rocha Moura**៖
[មគ្គុទ្ទេសក៍សរសេររបាយការណ៍ CPTS](https://www.brunorochamoura.com/posts/cpts-report/)

អត្ថបទនោះពន្យល់រចនាសម្ព័ន្ធរបាយការណ៍ ដូចជា executive summary, findings, evidence និង remediation។ ខ្ញុំណែនាំឱ្យអានមុនចូលប្រឡង។

បើស្គាល់ senior ដែលមានបទពិសោធន៍ សាកសួរពួកគេពីការសរសេររបាយការណ៍។ ខ្ញុំបានទទួលដំបូន្មានពី senior ម្នាក់ ដែលជួយការសរសេរលើកទីពីររបស់ខ្ញុំបានល្អជាងមុនដែលធ្វើអោយខ្ញុំបានជាប់។

### How i prepare report

ខ្ញុំប្រើ **[SysReptor](https://docs.sysreptor.com/)** ដើម្បីកត់ត្រា findings ខណៈកំពុងធ្វើប្រលង។
![Sysreptor](/assets/img/images/sysreptor.png)
**ចំណុចឈប់ពិនិត្យឡើងវិញ៖** ពេលបាន **flag ទី ១២** ខ្ញុំផ្អាកការវាយប្រហារ ហើយផ្ដោតលើរបាយការណ៍។ ខ្ញុំពិនិត្យ findings ទាំងអស់ កែភាសា រៀប screenshot ឱ្យច្បាស់ សរសេរ walkthrough ជាជំហានៗ និងផ្ដល់វិធីកែដែលសមនឹងបរិស្ថាន target។

> ក្រោយបញ្ចប់របាយការណ៍ ខ្ញុំត្រឡប់ទៅរក flag ពីរចុងក្រោយ។ ខ្ញុំមិនចង់នៅតែគិតពីវាក្រោយប្រឡងទេ។

**កត់ត្រាពេលកំពុងធ្វើ។** រាល់ពេលបាន flag ខ្ញុំកត់ vulnerability ជំហានធ្វើឡើងវិញ និង evidence ដូចជា screenshot, command និង output ភ្លាមៗ។ បើចាំដល់ថ្ងៃចុងក្រោយ ព័ត៌មានលម្អិតងាយភ្លេច។

---

## Things to remember

បើសង្ខេបឱ្យខ្លី៖

1. **រៀន Academy path ឱ្យច្បាស់** — កុំរំលង module ឬប្រញាប់ពេក។
2. **កត់មូលហេតុដែល technique ដំណើរការ** មិនមែនតែជំហានប្រើវា។
3. **សាក lab ដោយខ្លួនឯងមុន** ទើបរកជំនួយ។
4. **ហាត់ CPTS Preparation Track** ដើម្បីសាកជំនាញដែលបានរៀន។
5. **មើល IppSec** ជាពិសេស technique ដែលមិនសូវស្គាល់។
6. **ហាត់ Pro Labs** — យ៉ាងតិច Dante; បើអាច បន្ត Zephyr។
7. **រៀនសរសេររបាយការណ៍មុនប្រឡង**។
8. **កត់របាយការណ៍បណ្ដើរៗពេលរកឃើញ**។
9. **ហាត់ស្រាវជ្រាវរឿងថ្មីឱ្យលឿន** ព្រោះការប្រឡងអាចមានអ្វីដែលមិនធ្លាប់ឃើញ។


---


### references និង tools
ពេលប្រឡង ឯកសារយោងដែលរៀបចំល្អអាចសន្សំពេលបានច្រើន។ ខាងក្រោមជាអ្វីដែលខ្ញុំប្រើញឹកញាប់៖
#### references និង cheatsheet
1. [thehacker.recipes](https://www.thehacker.recipes/) — ឯកសារយោងសម្រាប់ Active Directory attacks, Kerberos និង Windows privilege escalation។
2. [HackTricks](https://book.hacktricks.wiki/) — Wiki ដែលគ្របដណ្ដប់ technique ជាច្រើន។ ពេលជាប់គាំង ខ្ញុំតែងស្វែងរកនៅទីនេះ។
3. [GTFOBins](https://gtfobins.github.io/) — ជួយរកវិធីប្រើ binary លើ Linux សម្រាប់ privilege escalation។
4. [Nalchhen’s CWEE Cheatsheet](https://nalchhen.com/posts/cwes-cheatsheet/) — Cheatsheet របស់មិត្តខ្ញុំ ដែលមានផ្នែក web application attack ច្រើន។ CPTS មិនមែនមានតែ Active Directory ទេ។

#### Tools
ខ្ញុំស៊ាំនឹង Linux ដូច្នេះភាគច្រើនប្រើ tool លើ Linux។ ប៉ុន្តែក្នុងករណីខ្លះ Windows tool ចាំបាច់ ឬធ្វើការបានប្រសើរជាង។

Tool ដែលខ្ញុំត្រៀមទុកមាន៖
- **Nmap** — ស្វែងរក host, port និង service។
- **fping** — ping sweep លើ IP range។
- **BloodHound.py** — បង្ហាញ attack path ក្នុង Active Directory។ គួរហាត់ប្រើមុនប្រឡង។
- **Impacket** — Tool សម្រាប់ប្រើ Windows protocol ពី Linux ដូចជា SMB, Kerberos និង DCOM។
- **NetExec** — សម្រាប់ credential testing, SMB enumeration និង lateral movement លើ host ច្រើន។
- **Evil-WinRM** — ចូលគ្រប់គ្រង Windows តាម WinRM។
- **Ligolo-ng** — Tool ដែលខ្ញុំចូលចិត្តសម្រាប់ pivoting និង tunneling។ អ្នកខ្លះអាចចូលចិត្ត chisel ជាង។
- **Ffuf** — Fuzzing directory និង parameter លើ web។
- **bloodyAD** — ប្រើ AD permissions និង ACLs ពី Linux សម្រាប់ privilege escalation។

អ្នកមិនចាំបាច់ប្រើ tool ដូចខ្ញុំគ្រប់មុខទេ។ ជ្រើសអ្វីដែលស៊ាំ ហើយហាត់ប្រើវាមុនប្រឡង។


## Lastly

CPTS ពិបាក។ ក្នុង ១០ ថ្ងៃ អ្នកត្រូវធ្វើ enumeration, exploitation, privilege escalation, Active Directory attacks, lateral movement, pivoting និង reporting។ រៀនតែប៉ុន្មានថ្ងៃមុនប្រឡងមិនគ្រប់ទេ។

បើហាត់ជាប់លាប់អស់ជាច្រើនខែ អ្នកនឹងមានមូលដ្ឋានសម្រាប់ដោះស្រាយអ្វីដែលជួបក្នុងការប្រឡង។

<img src="/assets/img/images/motivate.jpeg" alt="Motivation" width="300">

សូមសំណាងល្អ។ អ្នកអាចធ្វើបាន។
