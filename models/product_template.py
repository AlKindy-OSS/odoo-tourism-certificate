# -*- coding: utf-8 -*-

from odoo import models, fields


class ProductTemplate(models.Model):
    _inherit = 'product.template'

    tourism_certificate_number = fields.Char(
        string='Tourism Certificate Number',
        help='Certificate number issued by the Ministry of Tourism',
    )

    tourism_certificate_pdf = fields.Binary(
        string='Certificate File',
        help='PDF file or image of the certificate',
    )

    tourism_certificate_pdf_name = fields.Char(
        string='File Name',
    )
