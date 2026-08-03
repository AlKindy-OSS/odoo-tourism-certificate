# -*- coding: utf-8 -*-
{
    'name': 'Tourism Certificate',
    'version': '19.0.1.0.0',
    'category': 'Website/Website',
    'summary': 'Display tourism program certificates on product pages',
    'description': """
Tourism Certificate - اعتماد البرنامج السياحي
==============================================

This module adds tourism program certification fields to products
and displays them on the website product page.

Features:
- Tourism certificate number field on products
- PDF/image upload for certificate file
- Certificate display on website product page
- Modal viewer for certificate files (PDF and images)
- Bilingual support (Arabic & English)

هذا التطبيق يضيف:
- رقم اعتماد البرنامج السياحي
- ملف PDF/صورة للاعتماد
- عرض المعلومات في صفحة المنتج على الموقع
- عند الضغط على الرقم يظهر الملف في نافذة
- دعم ثنائي اللغة (عربي وإنجليزي)
    """,
    'author': 'AlKindy — مؤسسة مغامرة السفر للسياحة',
    'website': 'https://alkindy.tech',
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
    'images': ['static/description/banner.png'],
    'installable': True,
    'application': True,
    'auto_install': False,
    'license': 'LGPL-3',
}
