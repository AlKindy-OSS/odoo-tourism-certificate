# -*- coding: utf-8 -*-

from odoo import models, fields


class ProductTemplate(models.Model):
    _inherit = 'product.template'

    tourism_certificate_number = fields.Char(
        string='رقم اعتماد البرنامج السياحي',
        help='رقم الاعتماد الصادر من هيئة السياحة',
    )
    
    tourism_certificate_pdf = fields.Binary(
        string='ملف الاعتماد',
        help='ملف PDF أو صورة للاعتماد',
    )
    
    tourism_certificate_pdf_name = fields.Char(
        string='اسم الملف',
    )
