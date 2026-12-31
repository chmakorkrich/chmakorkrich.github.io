---
title: "HTB CWEE experience"
date: 2026-12-02
category: Certifications
description: "បទពិសោធន៍របស់ខ្ញុំ HTB Certified Web Exploitation Expert (CWEE)"
tags:
  - CWEE
  - HackTheBox
  - web security
  - offensive security
  - certification
cover: ./images/cover/HTB-CWEE.png
coverPosition: right
---

## i killed one of the strongest boss in the cyber journey

ខ្ញុំទើបតែទទួលបានលទ្ធផលប្រលង **HTB Certified Web Exploitation Expert (CWEE)** ជាប់នៅថ្ងៃទី **៣ ខែវិច្ឆិកា ឆ្នាំ ២០២៦** ជាមួយពិន្ទុ **100/100**។ This is a very excited feeling ព្រោះនៅចុងអត្ថបទ CPTS របស់ខ្ញុំ ខ្ញុំធ្លាប់សរសេរថា៖

> គោលដៅបន្ទាប់របស់ខ្ញុំគឺ Certified Web Exploitation Expert xD។

ថ្ងៃនេះ ខ្ញុំអាចនិយាយបានថាគោលដៅនោះបានសម្រេចហើយ។

![me vs cwee](./images/cwee-vs-me.png)

ដូចអារម្មណ៍វៃឈ្នះ Erlang នៅក្នុងហ្កេម Black Myth: Wukong ហាហាហា។ 
 

`Disclaimer៖ ខ្ញុំមិនមែនជាអ្នកជំនាញដែលដឹងគ្រប់យ៉ាងទេ។ អ្វីដែលខ្ញុំសរសេរនៅទីនេះ គឺផ្អែកលើបទពិសោធន៍ផ្ទាល់ខ្លួនរបស់ខ្ញុំ។ វិធីដែលដំណើរការសម្រាប់ខ្ញុំ អាចមិនសមស្របសម្រាប់មនុស្សគ្រប់គ្នាទេ។ ប៉ុន្តែប្រហែលជាអាចជា Experience ល្អដែលបានអាន។`


> ចំណាប់អារម្មណ៍ខ្ញុំផ្ទាល់ទៅលើ CWEE គឺថាវាពិតជាបង្រៀនខ្ញុំបានច្រើន គ្រាន់តែខ្ញុំរៀនមិនចេះ។​​ Concept ដែល Hackthebox យកមកដាក់ក្នុង Module ពិតជាល្អ ទោះបីជា Modules ខ្លះមិនមានការ Update តាំងពីឆ្នាំ 2024 ក្ដីក៍វានៅតែជាចំណុចចាប់ផ្ដើមល្អ ដោយសារតែ Hackthebox មិនមែនគ្រាន់តែបង្រៀនយើងអំពី Vulnerability នោះទេ គឺគេបង្រៀនពី Core Concept របស់ Vulnerability ដើម្បីអាចធ្វើអោយយើងអាចប្រើប្រាស់ចំណេះដឹងទាំងនោះទៅ បន្តការស្រាវជ្រាវទាក់ទងនឹង Vulnerability នោះ។ បើនិយាយអោយស្រួលស្ដាប់ ដូចជាទ្វាដែលបើកផ្លូវអោយយើង ចេះស្រាវជ្រាវ និង​ ស្វែងយល់អំពី Vulnerability ផ្សេងៗ។

---

## ខ្លីៗពី CWEE

[HTB Certified Web Exploitation Expert](https://academy.hackthebox.com/preview/certifications/htb-certified-web-exploitation-expert) គឺជាវិញ្ញាបនបត្រកម្រិតខ្ពស់របស់ Hack The Box ដែលផ្ដោតលើ web application security, black-box និង white-box penetration testing ព្រមទាំង secure coding។ មុននឹងអាចប្រឡងបាន យើងត្រូវបញ្ចប់ **Senior Web Penetration Tester job-role path** ឱ្យបាន 100% ជាមុនសិន។

ការប្រឡង CWEE មានរយៈពេល ១០ ថ្ងៃ ហើយតម្រូវឱ្យយើង Submit របាយការណ៍បច្ចេកទេសក្នុងទម្រង់ Markdown ភ្ជាប់ជាមួយឯកសារពាក់ព័ន្ធ ដូចជា PoC scripts បើសិនជាមាន។ 

កាលពី CPTS បង្រៀនខ្ញុំពីរបៀបមើល Network Infrastructure តមកដល់ CWEE វាបង្រៀនខ្ញុំមើល web application បានសុីជម្រៅ៖ ចាប់ពី HTTP request មួយ រហូតដល់ application logic, framework, source code, database query, parser និងរបៀបដែល component ធ្វើការជាមួយគ្នា។

---

## ហេតុអ្វីខ្ញុំជ្រើសរើស CWEE បន្ទាប់ពី CPTS?

Web security ជាផ្នែកដែលខ្ញុំធ្វើការលើវាជារៀងរាល់ថ្ងៃនិងជារបស់ដែលខ្ញុំចូលចិត្តដូចគ្នា។ បន្ទាប់ពី CPTS ខ្ញុំចង់អភិវឌ្ឃជំនាញ web pentesting របស់ខ្ញុំបន្ថែមដើម្បីបន្តពង្រីកការស្គាល់ទៅលើ Advanced Vulnerabilities និង Techniques ថ្មីៗ។

ហេតុផលមួយទៀត គឺខ្ញុំចង់ឈ្នះជាមួយខ្លួនឯង។ CPTS ធ្លាប់បង្រៀនខ្ញុំថា practical exam មិនវាស់តែចំនួន command ដែលយើងចាំបានទេ។ វាវាស់ការអត់ធ្មត់ ការស្រាវជ្រាវ ការរៀបចំពេលវេលា និងសមត្ថភាពបន្តតេស្តឆ្លងកាត់ trial and error process ដើម្បីសម្រេចបាននូវ exploit មួយអោយ working។ ខ្ញុំចង់ដឹងថា ខ្ញុំអាចយក mindset នោះមកប្រើលើ web exploitation កម្រិតខ្ពស់បានដល់ណា។

---

## How i prepare for it

### ១. បញ្ចប់ Senior Web Penetration Tester path
![](./images/cwee-finished.png)
ខ្ញុំចាយពេលរៀនលើ Path CWEE រយៈពេលរៀងយូរដែរដោយសារខ្ញុំមិន Rush អោយតាសចប់ទេ។ Module ខ្លះត្រូវអានម្ដងហើយម្ដងទៀត ទើបយល់ថា vulnerability កើតឡើងនៅកន្លែងណា ហេតុអ្វី payload មួយដំណើរការ និងហេតុអ្វី payload មួយទៀតបរាជ័យ។ ខ្ញុំចំណាយពេលច្រើនខ្លាំងទៅលើការអាន Modules និង Practice Lab សារឡើងវិញជាច្រើនលើក។ ព្រោះរបស់ខ្លះយើងមើលលើកទី 1 អាចនឹងមិនទាន់យល់ប៉ុន្តែពេលមកមើលលើកទី 2 អាចឆាប់ចាប់បានជាង និងយល់បានថែម។

ពេលធ្វើ lab ឬ skill assessment ខ្ញុំព្យាយាមធ្វើដោយខ្លួនឯង ដោយមិនពឹងលើ walkthrough solution។ ការជាប់គាំងគឺជារឿងល្អ ដោយសារតែបង្រៀនយើងអោយយល់អំពីការអត់ធ្មត់ ប៉ុន្តែការព្យាយាម interpret error, request និង response ដោយខ្លួនឯង គឺជាផ្នែកដែលធ្វើឱ្យចំណេះដឹងនៅជាប់យូរ នៅពេលដែលយើងអាចដោះស្រាយវាបានដោយខ្លួនឯង។  

ខ្ញុំមិនអាចចាំ technique និង payload ទាំងអស់បានទេ ហើយក៏មិនចាំបាច់ដែរ បើតាមគំនិតរបស់ខ្ញុំ។ អ្វីដែលសំខាន់ជាងគេ គឺយល់ core concept។ ពេលយល់ថា data មកពីណា ត្រូវបាន transform យ៉ាងម៉េច ហើយទៅដល់ dangerous sink ណាមួយ យើងអាចស្រាវជ្រាវ syntax ឬបង្កើត payload ដែលសមនឹង context នោះបាន។ ល្មមមកដល់ពេលសរសេរអត្ថបទនេះអាចថាខ្ញុំបានភ្លេចរបស់មួយចំនួនដែលធ្លាប់បានរៀនបាត់ទៅហើយ។ 

### ២. Note តាមគោលដៅ មិនមែនតាមឈ្មោះ vulnerability តែមួយមុខ

ខ្ញុំប្រើ **Obsidian** ជា second brain ជាកន្លែងសម្រាប់ខ្ញុំ note។ ប៉ុន្តែសម្រាប់ CWEE ខ្ញុំរៀបចំ notes មិនត្រឹមតែជា SQL injection, XSS, SSRF ឬ deserialization ទេ។ ខ្ញុំក៏រៀបចំវាតាមគោលដៅនៃការវាយតម្លៃដូចជា៖

- Information gathering
- Authentication bypass
- Privilege escalation
- Data exfiltration
- Local file read
- Remote code execution

ការរៀបចំបែបនេះជួយខ្ញុំពេលជាប់គាំង។ ជំនួសឱ្យសួរថា «តើនៅទីនេះមាន vulnerability អ្វី?» ខ្ញុំអាចសួរថា «តើ​ vulnerabillity នេះអាចជួយអោយខ្ញុំធ្វើអ្វីបាន?»

ក្នុង note នីមួយៗ ខ្ញុំព្យាយាមកត់៖

- Root cause របស់ vulnerability
- Source, transformation និង sink
- លក្ខខណ្ឌដែលត្រូវមានមុន exploit
- វិធី verify ដោយមិនផ្អែកលើការ guessing 
- Payload ឬ script reusable គឺសំខាន់ 
- ករណីដែល exploit បរាជ័យ និងមូលហេតុ
- Remediation ដែលដោះស្រាយ root cause ពិតប្រាកដ

### ៣. Practice review source code
ជាក់ស្ដែងខ្ញុំគ្មានចំណេះដឹងផ្នែក programming and development ច្រើនទេ។ យ៉ាងណាមិញ White-box testing គឺជាផ្នែកដែល CWEE ផ្ដោតលើវាខ្លាំង។ ពេលឃើញ Source code project ទាំងមូលមួយអាចធ្វើឱ្យយើងមានអារម្មណ៍ថាមិនដឹងត្រូវចាប់ផ្ដើមពីណា។ ខ្ញុំរៀនបំបែកវាជាផ្នែកតូចៗ៖

1. ស្វែងរក entry points ដូចជា routes, controllers, API handlers ជាដើម។
2. កំណត់កន្លែងដែល application ទទួល input ពី user។
3. តាមដាន data flow ទៅ database, file system, template, shell, serializer ឬ external service។
4. ពិនិត្យ authentication និង authorization នៅគ្រប់ជំហាន មិនមែនមើលតែ login page ទេ។
5. ស្វែងរក assumptions ដែល developer ទុកចិត្ត ប៉ុន្តែ attacker អាចបំបែកបាន។ ឧទាហរណ៍៖ Validation មិនគ្រប់គ្រាន់ អាច Bypass បាន។

នៅក្នុង Module Intro to Whitebox Pentesting មានបង្រៀនអំពី Process នៃការធ្វើ Whitebox assessment និងវិធីសាស្ត្រក្នុងការធ្វើ Code review ជាដើម។ ចំណែកឯ Module ដែលទាក់ទងនឹង Vulnerability ដែលសឹងតែមិនអាចរកបានតាមរយៈ Black-box approach ឬគេហៅថា (harder to find) គឺមានបង្ហាញពីរបៀបក្នុងការកំណត់រកនៅក្នុង Code តាមវិធីសាស្ត្រផ្សេងៗ តាមរយៈការធ្វើ white-box assessment។

ខ្ញុំហ្វឹកហាត់ធ្វើ code review លើ application ដែលសរសេរដោយភាសា និង framework ផ្សេងៗ ព្រោះយើងមិនអាចដឹងថា target ទាំងអស់ប្រើ technology ដូចគ្នា ឬ ដែលយើងស្គាល់ឡើយ។ គោលដៅ​ក្នុងការ Code Review មិនមែនចាំបាច់តល់តែយើងចេះដូច software developer និងយល់គ្រប់ភាសាទេ ប៉ុន្តែត្រូវអាចយល់ structure, ស្វែងរក security-sensitive code និងបង្កើត hypothesis ដែលអាច test បាន។

### ៤. ការសរសេរ script និង PoC ដោយខ្លួនឯង

Technique កម្រិតខ្ពស់មួយចំនួនមិនអាចដោះស្រាយបានដោយ copy-paste payload ឬ automated tools ឡើយ។ ពេលខ្លះត្រូវធ្វើ request ច្រើនដង គ្រប់គ្រង state ប្រៀបធៀប response បង្កើត token ឬបម្លែង data ទៅតាម format ជាក់លាក់។

មានខ្លះទៀតត្រូវប្រើប្រាស់ custom payload ដើម្បីអោយ working បាន។​ ឧទាហរណ៍; advanced SQLi ត្រូវការការ bypass validation ដូច្នេះ running SQLmap មិនអាចទៅ exploit vulnerability នោះបានទេ។

នៅក្នុង Modules របស់ CWEE ក្នុង Module ខ្លះគេមានបង្ហាញពី Reusable PoC script ដែលយើងអាចយកវាទៅប្រើការបាននៅពេលក្រោយ។ បើសិនជាអាចយើងព្យាយាមឆ្នៃ script ដោយខ្លួនឯងបន្ថែម ដូចជាបង្កើន speed ក្នុងការធ្វើ blind injection ដោយប្រើប្រាស់ threads។ ខ្ញុំបានប្រើ AI ដើម្បីជួយសរសេរ Python script តូចៗសម្រាប់ធ្វើការងារដែលធ្វើដដែលៗ និងធ្វើឱ្យលទ្ធផលអាច reproduce បាន។ ការសរសេរ PoC ដោយខ្លួនឯងបានឱ្យខ្ញុំយល់ exploit រាងលម្អិត។ បើ script មិនដំណើរការ ខ្ញុំត្រូវដឹងថា request មួយណាខុស state មួយណាបាត់ ឬ assumption មួយណាមិនត្រឹមត្រូវ។

Best way to write automated script៖ ការសរសេរ Script គួរតែជា function-based ឧទារហណ៍ login() function សរសេរ login process, headers payload ផ្ទុក Headers ដែលចាំបាច់, ការបែងចែកវាជា function បែបនោះធ្វើអោយយើងងាយស្រួលសរសេរនិងយល់អំពីដំណើរការរបស់វា។ 


### ៥. ការគិត exploit chain

ការរកឃើញ vulnerability មួយ មិនមានន័យថាការងារចប់ទេ។ Finding មួយអាចមាន impact ទាបនៅពេលឈរតែឯង ប៉ុន្តែអាចក្លាយជាផ្លូវសំខាន់ពេលភ្ជាប់ជាមួយ finding ផ្សេងៗដើម្បីទទួល high impact។ 

ខ្ញុំហាត់សួរខ្លួនឯងជាបន្តបន្ទាប់ថា៖

- Finding នេះឱ្យ data ឬ capability អ្វីដល់ខ្ញុំ?
- Data នោះអាចប្រើនៅ component ផ្សេងទៀតបានទេ?
- មាន trust boundary ណាដែលខ្ញុំអាចឆ្លងកាត់?
- តើខ្ញុំបានបញ្ជាក់ impact ពិតប្រាកដហើយឬនៅ?

បើសិនជាយើងរកឃើញ Stored XSS ដោយគ្រាន់តែ alert(1) នោះ Impact របស់ Finding នោះអាចស្ថិតក្នុងកម្រិត Low តែប៉ុន្នោះ ដោយឡែកបើសិនយើងព្យាយាម Escalating Impact របស់ Finding ដោយការរកមើល possibilities ក្នុងការធ្វើអោយ Finding នោះឈានដល់ការបង្កើតជា Phishing Redirect, ឬ Account takeover បាននោះ Finding នោះនឹងផ្លាស់ប្ដូរពី Low ទៅកាន់កម្រិតធ្ងន់ធ្ងរ ដូចជា High ជាដើម។

ពេលខ្លះយើងដឹងអំពីការ Chaining Vulnerabilities ក៍អាចជាអត្ថប្រយោជន៍ល្អមួយ។ ឧទារណ៍៖ យើងរកឃើញ IDOR vulnerability នៅលើប្រព័ន្ធប៉ុន្តែនៅក្នុង response មិនមានបង្ហាញព័ត៍មានសំខាន់ច្រើនឡើយ ប៉ុន្តែមានផ្ទុកនូវ UUID របស់ records ជាច្រើន។ បន្ទាប់មកយើងរកឃើញ broken authorization vulnerability ដែលយើងអាចកែ record ផ្សេងក្រៅពីរបស់ខ្លួន​ឯងបាន។ ពេលនោះយើងអាចប្រើ IDOR vulnerability ដោយទាញយក UUID របស់ Record user ផ្សេងដើម្បីកែប្រែពេលនោះ finding នោះអាចជាការប៉ះពាល់ធ្ងន់ល្មមមួយ។

---

## ការចាប់ផ្ដើមប្រលង

មុននឹងខ្ញុំចាប់ផ្ដើមប្រលងខ្ញុំបាន Complete CWEE preparation track ផងដែរ​​ ដោយបានការណែនាំពីសិស្សច្បងម្នាក់។
![CWEE preparation track](./images/cwee-tracks.png)

ចំពោះ CWEE preparation track សម្រាប់ខ្ញុំវារាង overkill បន្តិចទាក់ទងនឹង difficulty របស់វា ប៉ុន្តែវាពិតជាជួយបានច្រើន នៅក្នុងការប្រលងផ្ទាល់ បើសិនជាយើងដកស្រង់ techniques ខ្លះៗពីវា។​ 

ទោះខ្ញុំបានរៀន path ចប់ និងធ្វើ lab ជាច្រើន ក៏ខ្ញុំមិនមានអារម្មណ៍ថា ready 100% ដែរ។ នេះប្រហែលជារឿងធម្មតាសម្រាប់ practical exam។ អ្នកតែងតែគិតថាមាន module មួយទៀតត្រូវរំលឹក មាន technique មួយទៀតមិនទាន់ច្បាស់ ឬមាន machine មួយទៀតគួរធ្វើ។

ជាក់ស្ដែងយើងមានពេល 10 ថ្ងៃយើងអាច learn on the fly បាននៅពេលដែលយើងជួបបញ្ហាពិតៗនៅក្នុង exam environment។

អ្វីដែលពិបាកបំផុត មិនមែនតែងតែជាការរក vulnerability ទេ។ ពេលខ្លះវាគឺការសម្រេចថា path ណាគួរបន្ត និង path ណាគួរផ្អាក។ Rabbit hole ដែលមើលទៅ promising អាចសុីពេលជាច្រើនម៉ោង។

ខ្ញុំប្រើ time-boxing លើផ្លូវដែលមិនមាន progress។ បើចំណាយពេលគ្រប់គ្រាន់ហើយនៅតែគ្មានលទ្ធផល ខ្ញុំកត់វាទុកចូលក្នុង Obsidian រួចប្ដូរទៅផ្នែកផ្សេង ហើយត្រឡប់មកវិញពេលមាន context ថ្មីដែលទាក់ទងនឹងវា។ 

ការផ្លាស់ប្ដូរ target មិនមែនជាការបោះបង់អ្វីដែលយើងបានជួបនិងគិតទេ; វាជាការគ្រប់គ្រងពេលវេលា។

ដោយសារតែ Hackthebox មិនមានការ Proctor និងហាមឃាត់ក្នុងការប្រើប្រាស់ AI ឡើយ ដូចនេះយើងអាចប្រើប្រាស់ AI-assist ក្នុងការជួយ Review Code ដើម្បីពន្លឿនការ Analyze របស់យើងផ្ទាល់ដោយកាត់បន្ថយពេលវេលាបានច្រើនខ្លាំងមែនទែន។
![companion](./images/me-and-ai.jpg)

---

## Final thoughts

CWEE គឺជាការប្រឡងមួយដែលពិបាក។ វាបង្រៀនយើងបានច្រើនអំពីការធ្វើ Whitebox assessment ភាគច្រើនវាផ្ដោតលើ Whitebox assessment ច្រើន តែយ៉ាងណាមិញក៍មាន Blackbox asssessment លាយឡំគ្នានៅក្នុងនោះដែរ។ 

ខ្ញុំរៀន technique ថ្មីៗបានច្រើនក្នុង path នេះ។ ប៉ុន្តែ path បានបង្រៀនខ្ញុំពីរបៀបមើលបញ្ហា របៀបបំបែកវាជាផ្នែកតូចៗ របៀប verify assumption និងរបៀបបន្តស្រាវជ្រាវពេលជួបអ្វីដែលមិនធ្លាប់ឃើញ។ នោះជាជំនាញដែលមានតម្លៃជាងការចងចាំមេរៀន ណាមួយ។

ទទួលបាន **100 points** មិនមែនមានន័យថាខ្ញុំដឹងគ្រប់យ៉ាងអំពី web security ទេ។ វាមានន័យថាការខិតខំ ការកត់ចំណាំ ការជាប់គាំង ការសរសេរ script និងការរៀនពីកំហុសទាំងអស់ បាននាំខ្ញុំទៅដល់គោលដៅមួយដែលខ្ញុំចង់បាន។ 

ខ្ញុំចូលចិត្តធ្វើអ្វីគឺធ្វើអោយចប់ចុងចប់ដើម។ តាមពិតទៅយើងអាចយកតែ 90 points គឺអាចមានលទ្ធភាពជាប់ហើយ។ ដោយ Flag ចុងក្រោយគឺរៀង Tricky នៅក្នុងការយកបាន ដូច្នេះខ្ញុំគិតថាទោះបីជា 10 points ប៉ុន្តែវាមានន័យ

This is considered one of my biggest achievement before ending 2026. There are so many things to learn more. Sometimes i can't catch up with the latest technology. However, we cannot know everything we must always keep learning.

អរគុណដែលអានដល់ចប់។ សង្ឃឹមថាអត្ថបទនេះជាបទពិសោធន៍ល្អ។

![](./images/luffy-op.gif)

