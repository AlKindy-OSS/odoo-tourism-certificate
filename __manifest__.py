# -*- coding: utf-8 -*-
{
    'name': 'اعتماد البرنامج السياحي',
    'version': '19.0.1.0.0',
    'category': 'Customizations',
    'summary': 'إضافة حقول اعتماد البرنامج السياحي للمنتجات',
    'description': """
        Tourism Certificate - اعتماد البرنامج السياحي
        ==============================================
        
        هذا التطبيق يضيف:
        - رقم اعتماد البرنامج السياحي
        - ملف PDF/صورة للاعتماد
        - عرض المعلومات في صفحة المنتج على الموقع
        - عند الضغط على الرقم يظهر الملف في نافذة
    """,
    'author': 'Kindi',
    'website': 'https://kindi.sa',
    'depends': ['product', 'website_sale'],
    'data': [
        'views/product_template_views.xml',
        'views/website_sale_templates.xml',
    ],
    'assets': {
        'web.assets_frontend': [
            'tourism_certificate/static/src/css/certificate.css',
            'tourism_certificate/static/src/js/certificate_viewer.js',
        ],
    },
    'installable': True,
    'application': False,
    'auto_install': False,
    'license': 'LGPL-3',
}
