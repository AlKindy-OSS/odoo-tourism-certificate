# ❓ الأسئلة الشائعة (FAQ)

## 📂 التخزين والملفات

### س: وين بالضبط يتخزن الملف؟
**ج:** الملف يُحفظ في مجلد على السيرفر:
```
/opt/odoo/.local/share/Odoo/filestore/[اسم_قاعدة_البيانات]/
```
مثلاً إذا قاعدة بياناتك اسمها `mycompany_db`:
```
/opt/odoo/.local/share/Odoo/filestore/mycompany_db/4a/4a7f2e9b...
```

### س: هل الملف يتخزن في قاعدة البيانات نفسها؟
**ج:** لا، الملف الفعلي يُخزن على القرص الصلب (filestore)، لكن معلومات الملف (الاسم، الحجم، المسار) تُحفظ في قاعدة البيانات في جدول اسمه `ir_attachment`.

### س: كم الحد الأقصى لحجم الملف؟
**ج:** 
- الافتراضي في Odoo: لا يوجد حد أقصى محدد
- لكن يُنصح أن لا يتجاوز 10-20 MB للملف الواحد
- يمكن تعديل الحد في إعدادات nginx أو Apache إذا لزم

### س: إذا حذفت المنتج، ايش يصير للملف؟
**ج:** عادة يُحذف تلقائياً مع حذف المنتج، لكن في بعض الحالات قد يبقى في filestore. استخدم أمر التنظيف:
```python
env['ir.attachment']._gc_filestore()
```

---

## 🔍 الوصول والعرض

### س: كيف أوصل للملف من واجهة الإدارة؟
**ج:** ثلاث طرق:
1. اضغط على أيقونة 📎 أعلى صفحة المنتج
2. اضغط زر "عرض المرفق" في تبويب الاعتماد
3. إذا عندك Documents، روح: Documents > اعتمادات البرامج السياحية

### س: العميل في الموقع، كيف يشوف الشهادة؟
**ج:** الشهادة تظهر تلقائياً في صفحة المنتج في موضعين:
- تحت عنوان المنتج مباشرة
- في قسم المعلومات الإضافية
لما يضغط على الرقم، يفتح أو يحمّل الـ PDF.

### س: أقدر أخفي الاعتماد عن بعض المنتجات؟
**ج:** نعم، ببساطة لا تدخل رقم اعتماد لهذا المنتج، وما راح يظهر شي في الموقع.

---

## 🔐 الأمان والصلاحيات

### س: من يقدر يشوف الملفات؟
**ج:** 
- **في الإدارة**: حسب صلاحيات Odoo (عادة موظفين المبيعات والمدراء)
- **في الموقع**: كل الزوار يقدرون يشوفون ويحملون الملفات للمنتجات المنشورة

### س: كيف أخلي الشهادة خاصة؟
**ج:** تحتاج تعدل قواعد الأمان في Odoo، أو تستخدم الخاصية:
```python
attachment.public = False  # يخلي الملف مو متاح للعموم
```

### س: الملفات مشفرة؟
**ج:** لا، Odoo بشكل افتراضي ما يشفر الملفات في filestore. لكن تقدر تضيف تشفير على مستوى:
- القرص الصلب (disk encryption)
- نظام الملفات (filesystem encryption)
- أو تطوير ميزة تشفير مخصصة

---

## 🔄 النسخ الاحتياطي

### س: لما أسوي backup للقاعدة، الملفات تنحفظ؟
**ج:** نعم! لما تسوي backup من واجهة Odoo (Settings > Database > Backup)، الملف الناتج يشمل:
- قاعدة البيانات (.sql)
- **جميع ملفات filestore**

### س: كيف أرجع الملفات من backup؟
**ج:** لما تستعيد (restore) قاعدة البيانات من backup، الملفات ترجع تلقائياً لمجلد filestore.

---

## 🛠️ التكامل مع Documents

### س: ايش الفرق بين المرفقات (Attachments) و Documents؟
**ج:**
- **المرفقات (ir.attachment)**: نظام Odoo الأساسي لتخزين الملفات، موجود في كل التطبيقات
- **Documents**: تطبيق متقدم (Enterprise فقط) يوفر:
  - تنظيم في مجلدات
  - وسوم (tags)
  - مشاركة روابط
  - workflows
  - معاينة أفضل

### س: محتاج Documents عشان التطبيق يشتغل؟
**ج:** لا أبداً! التطبيق يشتغل بدون Documents. لكن إذا تبغى ميزات إضافية، Documents اختياري.

### س: كيف أفعّل التكامل مع Documents؟
**ج:** راجع قسم "التكامل الاختياري" في ملف README.md

---

## 🔧 المشاكل الشائعة

### س: رفعت الملف بس ما يظهر في الموقع
**الحل:**
1. تأكد إنك حفظت المنتج بعد رفع الملف
2. تأكد إن رقم الاعتماد مدخل
3. امسح cache المتصفح (Ctrl+F5)
4. تحقق من الصلاحيات

### س: رابط التحميل يعطي خطأ 404
**الحل:**
1. تأكد إن الملف موجود فعلاً في المرفقات
2. تحقق من الـ URL format
3. جرّب تفتح الملف من واجهة الإدارة أولاً

### س: الملف يتحمل بطيء
**الأسباب المحتملة:**
- حجم الملف كبير (> 5MB)
- السيرفر بعيد جغرافياً
- bandwidth محدود

**الحلول:**
- ضغط الـ PDF
- استخدام CDN
- ترقية السيرفر

### س: filestore صار حجمه كبير
**الحل:**
```bash
# نظّف الملفات اليتيمة
./odoo-bin shell -d database_name
>>> env['ir.attachment']._gc_filestore()

# أو احذف الملفات القديمة
>>> old_attachments = env['ir.attachment'].search([
...     ('create_date', '<', '2023-01-01'),
...     ('res_model', '=', 'product.template')
... ])
>>> old_attachments.unlink()
```

---

## 💻 للمطورين

### س: كيف أوصل للملف برمجياً؟
**ج:**
```python
# الطريقة 1: من المنتج
product = env['product.template'].browse(product_id)
attachment = product.tourism_certificate_attachment_id
file_base64 = attachment.datas
file_bytes = base64.b64decode(file_base64)

# الطريقة 2: مباشرة من ir.attachment
attachment = env['ir.attachment'].search([
    ('res_model', '=', 'product.template'),
    ('res_id', '=', product_id),
    ('res_field', '=', 'tourism_certificate_pdf')
], limit=1)
```

### س: كيف أرفع ملف برمجياً؟
**ج:**
```python
import base64

with open('certificate.pdf', 'rb') as f:
    file_data = base64.b64encode(f.read())

product.write({
    'tourism_certificate_pdf': file_data,
    'tourism_certificate_pdf_name': 'certificate.pdf'
})
```

### س: كيف أعدل مسار التخزين؟
**ج:** في ملف الإعدادات (`odoo.conf`):
```ini
[options]
data_dir = /custom/path/to/filestore
```

---

## 📊 الإحصائيات والتقارير

### س: كيف أعرف كم شهادة عندي؟
**ج:**
```python
count = env['ir.attachment'].search_count([
    ('res_model', '=', 'product.template'),
    ('res_field', '=', 'tourism_certificate_pdf')
])
```

### س: كيف أحسب إجمالي المساحة المستخدمة؟
**ج:**
```sql
SELECT 
    COUNT(*) as total_certificates,
    SUM(file_size)/1024/1024 as total_size_mb
FROM ir_attachment
WHERE res_model = 'product.template'
  AND res_field = 'tourism_certificate_pdf';
```

---

## 🌐 الاستضافة والنشر

### س: التطبيق يشتغل على Odoo.sh؟
**ج:** نعم، بدون مشاكل. filestore مدارة تلقائياً على Odoo.sh.

### س: يشتغل على Docker؟
**ج:** نعم، لكن تأكد من:
- عمل volume mapping لمجلد filestore
- الـ permissions صحيحة

مثال:
```yaml
volumes:
  - odoo-data:/var/lib/odoo
  - ./filestore:/opt/odoo/.local/share/Odoo/filestore
```

### س: محتاج إعدادات خاصة في nginx؟
**ج:** يُفضل زيادة حد رفع الملفات:
```nginx
client_max_body_size 20M;
```

---

## 📞 الدعم

### س: عندي مشكلة مو موجودة هنا
**ج:** 
1. راجع ملف STORAGE_GUIDE.md للتفاصيل التقنية
2. راجع logs Odoo: `/var/log/odoo/odoo-server.log`
3. تواصل مع فريق التطوير

### س: أبغى تطوير مخصص
**ج:** التطبيق open source ومرن، تقدر تعدله حسب احتياجاتك أو تتواصل مع المطورين.

---

**آخر تحديث:** نوفمبر 2024
**الإصدار:** 1.0
**التوافق:** Odoo 14.0+
