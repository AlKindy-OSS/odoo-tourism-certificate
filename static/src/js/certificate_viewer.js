/** @odoo-module **/

import publicWidget from "@web/legacy/js/public/public_widget";
import { _t } from "@web/core/l10n/translation";

publicWidget.registry.TourismCertificateViewer = publicWidget.Widget.extend({
    selector: '.tourism-certificate-info',
    events: {
        'click .tourism-cert-link': '_onCertClick',
    },

    /**
     * @override
     */
    start() {
        this._modalOverlay = null;
        this._boundEscHandler = this._onEscKey.bind(this);
        return this._super(...arguments);
    },

    /**
     * @override
     */
    destroy() {
        this._closeModal();
        this._super(...arguments);
    },

    // -------------------------------------------------------------------------
    // Handlers
    // -------------------------------------------------------------------------

    /**
     * Handle click on certificate link - opens modal viewer
     * @param {Event} ev
     */
    _onCertClick(ev) {
        ev.preventDefault();
        ev.stopPropagation();

        const link = ev.currentTarget;
        const certUrl = link.dataset.certUrl;
        const certName = link.dataset.certName || 'certificate';
        const certNumber = link.dataset.certNumber || '';

        if (!certUrl || !certUrl.startsWith('/web/content/')) {
            console.error('Invalid certificate URL');
            return;
        }

        this._openModal(certUrl, certName, certNumber);
    },

    // -------------------------------------------------------------------------
    // Private
    // -------------------------------------------------------------------------

    /**
     * Detect if filename refers to an image
     * @param {string} filename
     * @returns {boolean}
     */
    _isImage(filename) {
        const ext = filename.split('.').pop().toLowerCase();
        return ['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp'].includes(ext);
    },

    /**
     * Build and open the certificate modal using safe DOM APIs
     * @param {string} url
     * @param {string} filename
     * @param {string} certNumber
     */
    _openModal(url, filename, certNumber) {
        // Close any existing modal
        this._closeModal();

        const isImage = this._isImage(filename);

        // Build overlay
        const overlay = document.createElement('div');
        overlay.className = 'cert-modal-overlay';

        // Build modal content container
        const modalContent = document.createElement('div');
        modalContent.className = 'cert-modal-content';

        // Build header
        const header = document.createElement('div');
        header.className = 'cert-modal-header';

        const title = document.createElement('span');
        title.className = 'cert-modal-title';
        title.textContent = certNumber
            ? `${_t("Tourism Certificate")} - ${certNumber}`
            : _t("Tourism Certificate");

        const closeBtn = document.createElement('button');
        closeBtn.className = 'cert-modal-close';
        closeBtn.setAttribute('aria-label', _t("Close"));
        closeBtn.textContent = '\u00D7';
        closeBtn.addEventListener('click', () => this._closeModal());

        header.appendChild(title);
        header.appendChild(closeBtn);
        modalContent.appendChild(header);

        // Build content area
        if (isImage) {
            const imageWrapper = document.createElement('div');
            imageWrapper.className = 'cert-modal-body';

            const img = document.createElement('img');
            img.className = 'cert-modal-image';
            img.alt = _t("Tourism Certificate");
            img.src = url;
            img.addEventListener('error', () => {
                img.alt = _t("Error loading image");
                img.src = '/web/static/img/placeholder.png';
            });

            // Loading spinner
            const spinner = document.createElement('div');
            spinner.className = 'cert-modal-loading';
            spinner.textContent = _t("Loading...");
            imageWrapper.appendChild(spinner);

            img.addEventListener('load', () => {
                spinner.remove();
            });

            imageWrapper.appendChild(img);
            modalContent.appendChild(imageWrapper);
        } else {
            // PDF or other document
            const spinner = document.createElement('div');
            spinner.className = 'cert-modal-loading';
            spinner.textContent = _t("Loading document...");
            modalContent.appendChild(spinner);

            const iframe = document.createElement('iframe');
            iframe.className = 'cert-modal-iframe';
            iframe.title = _t("Tourism Certificate");
            iframe.src = url;
            iframe.addEventListener('load', () => {
                spinner.remove();
            });

            modalContent.appendChild(iframe);
        }

        overlay.appendChild(modalContent);

        // Close on overlay background click
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                this._closeModal();
            }
        });

        // Close on ESC key
        document.addEventListener('keydown', this._boundEscHandler);

        // Add to DOM
        document.body.appendChild(overlay);
        document.body.style.overflow = 'hidden';
        this._modalOverlay = overlay;
    },

    /**
     * Close and clean up the modal
     */
    _closeModal() {
        if (this._modalOverlay) {
            this._modalOverlay.remove();
            this._modalOverlay = null;
            document.body.style.overflow = '';
            document.removeEventListener('keydown', this._boundEscHandler);
        }
    },

    /**
     * Handle ESC key press
     * @param {KeyboardEvent} ev
     */
    _onEscKey(ev) {
        if (ev.key === 'Escape') {
            this._closeModal();
        }
    },
});

export default publicWidget.registry.TourismCertificateViewer;
