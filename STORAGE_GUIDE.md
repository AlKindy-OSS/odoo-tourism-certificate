# 📂 دليل التخزين والمرفقات - Tourism Certificate Module

## كيف يتم تخزين الملفات؟

### 1️⃣ آلية التخزين الأساسية

عندما ترفع ملف PDF للاعتماد السياحي، يحدث التالي:

```
المستخدم يرفع الملف
    ↓
Odoo يستقبل الملف
    ↓
يُحفظ في: /opt/odoo/.local/share/Odoo/filestore/[database_name]/
    ↓
يُنشأ سجل في جدول ir_attachment
    ↓
الربط بين الملف والمنتج عبر:
  - res_model: 'product.template'
  - res_id: معرف المنتج
  - res_field: 'tourism_certificate_pdf'
```

### 2️⃣ مسار التخزين الفعلي

**في السيرفر:**
```bash
/opt/odoo/.local/share/Odoo/filestore/
└── [database_name]/
    └── [hash_folders]/
        └── [filename_hash]
```

**مثال:**
```
/opt/odoo/.local/share/Odoo/filestore/my_company_db/
└── 4a/
    └── 4a7f2e9b3c1d5e8f9a0b1c2d3e4f5a6b
```

### 3️⃣ جدول ir_attachment

كل ملف له سجل في قاعدة البيانات:

| الحقل | القيمة | الوصف |
|-------|--------|-------|
| name | certificate.pdf | اسم الملف |
| res_model | product.template | نوع السجل المرتبط |
| res_id | 123 | معرف المنتج |
| res_field | tourism_certificate_pdf | اسم الحقل |
| store_fname | 4a/4a7f2e... | مسار الملف في filestore |
| file_size | 245760 | حجم الملف بالبايت |
| mimetype | application/pdf | نوع الملف |

---

## 🔗 طرق الوصول للملفات

### 1. من داخل Odoo (Backend)

#### أ) عبر أيقونة المرفقات
- في أي صفحة منتج، اضغط على أيقونة 📎 في الأعلى
- ستجد قائمة بجميع الملفات المرفقة بهذا المنتج
- يمكنك تحميل، حذف، أو معاينة الملف

#### ب) عبر زر "عرض المرفق"
- في تبويب "اعتماد البرنامج السياحي"
- اضغط على زر "عرض المرفق"
- سيفتح نافذة تفصيلية عن المرفق

#### ج) من تطبيق Documents (إذا كان مثبتاً)
```
Documents → الكل → تصفية بـ:
  - Resource Model: product.template
  - Resource ID: [رقم المنتج]
```

### 2. من الموقع الإلكتروني (Frontend)

#### الطريقة التي صممناها:
```html
<a href="/web/content/product.template/[product_id]/tourism_certificate_pdf/[filename]?download=true">
    تحميل الشهادة
</a>
```

**مثال URL فعلي:**
```
https://yourdomain.com/web/content/product.template/25/tourism_certificate_pdf/certificate.pdf?download=true
```

### 3. عبر API

```python
# الحصول على المرفق
attachment = env['ir.attachment'].search([
    ('res_model', '=', 'product.template'),
    ('res_id', '=', product_id),
    ('res_field', '=', 'tourism_certificate_pdf')
], limit=1)

# قراءة البيانات
file_data = attachment.datas  # base64 encoded
file_name = attachment.name
```

---

## 🔐 الأمان والصلاحيات

### الصلاحيات الافتراضية:
- **موظفو المبيعات**: قراءة وكتابة
- **المدراء**: كامل الصلاحيات
- **الزوار (الموقع)**: قراءة فقط للملفات المرتبطة بمنتجات منشورة

### تخصيص الصلاحيات:
يمكنك إنشاء قواعد أمان مخصصة في ملف:
```python
# security/ir.model.access.csv
# security/tourism_certificate_security.xml
```

---

## 📊 إحصائيات المساحة

### معرفة حجم الملفات المرفوعة:

```sql
-- إجمالي حجم ملفات الاعتماد
SELECT 
    COUNT(*) as total_files,
    SUM(file_size)/1024/1024 as total_size_mb
FROM ir_attachment
WHERE res_model = 'product.template'
  AND res_field = 'tourism_certificate_pdf';
```

### عرض في Odoo:

يمكن إضافة تقرير في: **الإعدادات → التقنية → قاعدة البيانات → Attachments**

---

## 🔄 النسخ الاحتياطي

### تضمين الملفات في Backup:

**الطريقة 1: Backup من واجهة Odoo**
- الإعدادات → Database → Backup
- ✅ يشمل filestore تلقائياً

**الطريقة 2: يدوياً من السيرفر**
```bash
# نسخ قاعدة البيانات
pg_dump database_name > backup.sql

# نسخ الملفات
tar -czf filestore_backup.tar.gz /opt/odoo/.local/share/Odoo/filestore/database_name/

# أو نسخ كل شيء دفعة واحدة
odoo-bin --database=database_name --db_host=localhost --backup-format=zip
```

---

## 🧹 الصيانة

### حذف الملفات اليتيمة (بدون ارتباط):

```python
# من Odoo shell
orphan_attachments = env['ir.attachment'].search([
    ('res_model', '=', 'product.template'),
    ('res_field', '=', 'tourism_certificate_pdf'),
    ('res_id', '=', False)
])
orphan_attachments.unlink()
```

### تنظيف filestore:
```bash
# Odoo لديه أداة مدمجة
./odoo-bin shell --database=database_name
>>> env['ir.attachment']._gc_filestore()
```

---

## 🔌 التكامل مع Documents Module

إذا كان لديك **Odoo Documents** مثبت:

### المزايا الإضافية:
1. **التنظيم في مجلدات**
2. **Tags والوسوم**
3. **Workflow التلقائي**
4. **مشاركة روابط خارجية**
5. **معاينة مباشرة للـ PDF**

### كيفية التكامل:

قم بتعديل `__manifest__.py`:
```python
'depends': ['product', 'website_sale', 'documents'],
```

ثم أضف في `models/product_template.py`:
```python
def _create_document_from_certificate(self):
    """إنشاء Document من المرفق تلقائياً"""
    if self.tourism_certificate_attachment_id:
        document_folder = self.env.ref('documents.documents_tourism_folder')
        self.env['documents.document'].create({
            'name': f'اعتماد سياحي - {self.name}',
            'folder_id': document_folder.id,
            'attachment_id': self.tourism_certificate_attachment_id.id,
            'tag_ids': [(6, 0, [self.env.ref('documents.tag_tourism_cert').id])]
        })
```

---

## 💡 نصائح مهمة

### ✅ الممارسات الجيدة:

1. **استخدم أسماء ملفات واضحة**
   ```python
   'tourism_certificate_pdf_name': f"certificate_{product.default_code}_{date}.pdf"
   ```

2. **راقب حجم الملفات**
   - احذف الملفات القديمة عند رفع ملف جديد
   - استخدم ضغط PDF عند الإمكان

3. **النسخ الاحتياطي الدوري**
   - اجعل backup تلقائي يومي/أسبوعي

### ⚠️ تجنب:

1. ❌ تخزين ملفات كبيرة جداً (أكثر من 10MB)
2. ❌ رفع ملفات غير PDF في حقل الـ PDF
3. ❌ نسيان حذف الملفات عند حذف المنتج

---

## 🆘 حل المشاكل

### المشكلة: الملف لا يظهر
**الحل:**
```python
# تحقق من المرفق
product.tourism_certificate_attachment_id
# إذا كان False، ابحث يدوياً:
env['ir.attachment'].search([
    ('res_model', '=', 'product.template'),
    ('res_id', '=', product.id)
])
```

### المشكلة: خطأ في التحميل من الموقع
**الحل:**
- تأكد من الصلاحيات
- تحقق من URL format
- راجع access rights في ir.attachment

---

## 📚 مراجع إضافية

- [Odoo Documentation - Attachments](https://www.odoo.com/documentation/)
- [Filestore Structure](https://www.odoo.com/forum/)
- [Binary Fields Best Practices](https://www.odoo.com/documentation/)

---

**آخر تحديث:** النسخة 1.0 - متوافق مع Odoo 14.0+
