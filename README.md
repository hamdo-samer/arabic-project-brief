# ملخّص مشروعك · Arabic Project Brief

صفحة عربية متجاوبة لتنظيم طلب مشروع برمجي. يختار الزائر نوع المشروع، ويكتب الفكرة، ثم يراجع ملخّصًا يمكن تنزيله كملف نصي على جهازه. الاسم والبريد الإلكتروني اختياريان.

![واجهة المشروع](docs/preview.png)

## التشغيل

    python -m http.server 8080 --bind 127.0.0.1

افتح [الصفحة المحلية](http://127.0.0.1:8080). اختر نوع المشروع واكتب ثمانية أحرف على الأقل. اضغط على معاينة الملخّص ثم نزّل النص. إذا عدّلت أي حقل تختفي النسخة القديمة حتى تنشئ المعاينة مرة أخرى.

## Privacy and design

The form builds a plain-text brief in the browser. It uses no API key, analytics, external fonts or backend. Editing the form invalidates the preview. Only the download action writes the brief to disk. The template includes right-to-left layout, keyboard focus styling and reduced-motion support.
