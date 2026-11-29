---
title: "ដោះស្រាយបញ្ហា Copy ក្នុង Image Toolkit សម្រាប់ Obsidian"
date: 2026-06-10
author: YUN Mony
lang: km
categories: [fixing,obsidian's plugin]
description: "របៀបខ្ញុំរកមូលហេតុ និងកែបញ្ហា copy រូបភាពក្នុង Image Toolkit។"
tags:
  - fixing obsidian's plugin
image:
  path: /assets/img/cover/image-toolkit.jpeg
  alt: "Image Toolkit Issue"
---

## ដោះស្រាយបញ្ហា Copy ក្នុង Image Toolkit

### បញ្ហា
![](/assets/img/images/image-toolkit1.webp)
ខ្ញុំប្រើ Obsidian ជាមួយ plugin Image Toolkit (v1.4.3)។ ថ្មីៗនេះ ប៊ូតុង copy
ឈប់ដំណើរការ។ រាល់ពេលចុច វាបង្ហាញ `Fail to copy the image!`។ មុខងារ zoom,
rotate និង flip នៅដំណើរការធម្មតា។ Plugin មិនបាន update អស់ ៩ ខែហើយ
ដូច្នេះខ្ញុំចាប់ផ្ដើមរកមូលហេតុពីការផ្លាស់ប្ដូរផ្សេងទៀត។

### ស្វែងរកមូលហេតុ
ខ្ញុំចាប់ផ្ដើមមើល source code។

ក្នុង GitHub repository របស់ plugin ខ្ញុំរកឃើញ method `copyImage`។ វាធ្វើដូចនេះ៖
![](/assets/img/images/image-toolkit2.webp)
1. បង្កើត `Image` element ថ្មី។
2. កំណត់ `image.crossOrigin = 'anonymous'` ដើម្បីសុំ image តាម CORS ហើយបដិសេធ
   ប្រសិនបើ response គ្មាន CORS header ដែលត្រូវការ។
3. ចម្លង `src` ពីរូបដែលកំពុងបង្ហាញទៅ element ថ្មី។
4. ពេល load រួច គូររូបលើ `<canvas>`។
5. ប្រើ `canvas.toBlob()` ដើម្បីទទួលទិន្នន័យរូបជា Blob។
6. ប្រើ `navigator.clipboard.write()` ដើម្បីចម្លង Blob ទៅ clipboard។

ខ្ញុំចាប់អារម្មណ៍លើ `crossOrigin = 'anonymous'`។ វាមានប្រយោជន៍សម្រាប់រូបពី
គេហទំព័រខាងក្រៅ ប៉ុន្តែរូបភាគច្រើនរបស់ខ្ញុំស្ថិតក្នុង vault ផ្ទាល់។ ខ្ញុំសាក
ពិនិត្យថា setting នេះកំពុងរារាំងការចម្លងរូប local ឬអត់។

រូបភាគច្រើនរបស់ខ្ញុំរក្សាទុកក្នុងម៉ាស៊ីន ដូច្នេះខ្ញុំចង់កែតែចំណុចដែលបង្កបញ្ហា។

### មូលហេតុ

**របៀប Obsidian ផ្ដល់ local resource បានផ្លាស់ប្ដូរ។** កំណែចាស់ផ្ដល់រូបក្នុង vault
តាម `file://` ឬ path ផ្ទាល់។ នៅជុំវិញកំណែ 1.8.x វាចាប់ផ្ដើមប្រើ protocol
`app://obsidian.md/` សម្រាប់ resource ទាំងនេះ។ Protocol នេះមិនផ្ដល់
CORS header ដែល `crossOrigin` ទាមទារ។ លទ្ធផលអាចជា៖

- Browser អនុវត្តលក្ខខណ្ឌ CORS ព្រោះមាន `crossOrigin = 'anonymous'`។
- រូបអាច load មិនបាន ឬ
- canvas ត្រូវបានកំណត់ថា `tainted` ដោយ browser។
- `canvas.toBlob()` អាចផ្ដល់ `null` ជំនួស Blob។
- `new ClipboardItem({"image/png": null})` បង្ក error ហើយ
  plugin បង្ហាញ `Fail to copy the image!`។

Plugin នៅដដែល ប៉ុន្តែការផ្លាស់ប្ដូររបស់ Obsidian ធ្វើឱ្យការសន្មតថា
`crossOrigin = 'anonymous'` សុវត្ថិភាពសម្រាប់រូបគ្រប់ប្រភេទ លែងត្រឹមត្រូវ។

### វិធីកែ

ខ្ញុំកែ `copyImage` ក្នុង `main.js` ពីរចំណុច៖

#### 1. ដក `crossOrigin` ចេញ
```js
// BEFORE:
let image = new Image();
image.crossOrigin = 'anonymous';
image.src = imgEle.src;

// AFTER:
let image = new Image();
image.src = imgEle.src;
```
Image Toolkit ប្រើតែលើ desktop (`isDesktopOnly: true`) ហើយរូបក្នុង vault
ជារូប local។ ករណីនេះមិនត្រូវការ CORS ទេ។

បើចង់បន្តគាំទ្ររូបពីគេហទំព័រខាងក្រៅ អាចកែ function ទាំងមូលដូចខាងក្រោម។
```js
    static copyImage(imgEle, width, height) {
        let image = new Image();
        if (imgEle.src.startsWith('https://') || imgEle.src.startsWith('http://')) {
            image.crossOrigin = 'anonymous';
        }
        image.src = imgEle.src;
        image.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = image.naturalWidth;
            canvas.height = image.naturalHeight;
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#fff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(image, 0, 0);
            canvas.toBlob((blob) => {
                if (!blob) {
                    new obsidian.Notice(t("COPY_IMAGE_ERROR"));
                    return;
                }
                navigator.clipboard.write([new ClipboardItem({ "image/png": blob })])
                    .then(() => {
                    new obsidian.Notice(t("COPY_IMAGE_SUCCESS"));
                })
                    .catch(() => {
                    new obsidian.Notice(t("COPY_IMAGE_ERROR"));
                });
            });
        };
        image.onerror = () => {
            new obsidian.Notice(t("COPY_IMAGE_ERROR"));
        };
    }
```
#### 2. ពិនិត្យ Blob មុនប្រើ
ទោះដក `crossOrigin` ហើយ ក៏គួរតែពិនិត្យករណី `toBlob()`
ផ្ដល់ `null` មកវិញ៖

```js
// BEFORE:
canvas.toBlob((blob) => {
    navigator.clipboard.write([new ClipboardItem({"image/png": blob})])
    ...
});

// AFTER:
canvas.toBlob((blob) => {
    if (!blob) {
        new Notice("Fail to copy the image!");
        return;
    }
    navigator.clipboard.write([new ClipboardItem({"image/png": blob})])
    ...
});
```
ខ្ញុំក៏ប្ដូរ `image.width`/`image.height` ទៅ `image.naturalWidth`/
`image.naturalHeight` ដើម្បីកំណត់ទំហំ canvas ឱ្យត្រឹមត្រូវជាងមុន និងដក
`__awaiter` wrapper ដែលមិនចាំបាច់ជុំវិញ `toBlob` callback។
### លទ្ធផល

ក្រោយកែ ខ្ញុំអាច copy រូបបានវិញ។ បើអ្នកជួបបញ្ហាដូចគ្នា សាកបើក
`.obsidian/plugins/obsidian-image-toolkit/main.js` រក `copyImage` ដកបន្ទាត់
`crossOrigin` និងបន្ថែមការពិនិត្យ Blob មុនប្រើ។ រួច save ហើយ restart
Obsidian។

#### សាកល្បង
ប៊ូតុង copy ដំណើរការវិញ។
![](/assets/img/images/image-toolkit3.webp)
នេះជា output ពី `wl-copy` ក្រោយខ្ញុំចម្លងរូប៖
![](/assets/img/images/image-toolkit4.webp)
