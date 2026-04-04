/**
 * Tourism Certificate Viewer
 * Opens certificate PDF/image in a modal when clicking on certificate number
 */

document.addEventListener('DOMContentLoaded', function() {
    initCertificateViewer();
});

// Also initialize after Odoo loads dynamically
if (typeof odoo !== 'undefined') {
    document.addEventListener('DOMContentLoaded', function() {
        setTimeout(initCertificateViewer, 500);
    });
}

function initCertificateViewer() {
    // Find all certificate links
    var certLinks = document.querySelectorAll('.tourism-cert-link');
    
    certLinks.forEach(function(link) {
        // Remove existing listeners to prevent duplicates
        link.removeEventListener('click', handleCertClick);
        link.addEventListener('click', handleCertClick);
    });
}

function handleCertClick(e) {
    e.preventDefault();
    e.stopPropagation();
    
    var link = e.currentTarget;
    var certUrl = link.getAttribute('data-cert-url');
    var certName = link.getAttribute('data-cert-name') || 'certificate';
    var certNumber = link.getAttribute('data-cert-number') || '';
    
    if (!certUrl) {
        console.error('No certificate URL found');
        return;
    }
    
    openCertificateModal(certUrl, certName, certNumber);
}

function openCertificateModal(url, filename, certNumber) {
    // Get file extension
    var ext = filename.split('.').pop().toLowerCase();
    var isImage = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'bmp'].includes(ext);
    
    // Create modal overlay
    var overlay = document.createElement('div');
    overlay.className = 'cert-modal-overlay';
    overlay.id = 'cert-modal-overlay';
    
    // Create modal content
    var modalHtml = '<div class="cert-modal-content">';
    modalHtml += '<div class="cert-modal-header">';
    modalHtml += '<span class="cert-modal-title">شهادة الاعتماد السياحي' + (certNumber ? ' - ' + certNumber : '') + '</span>';
    modalHtml += '<button class="cert-modal-close" onclick="closeCertificateModal()">&times;</button>';
    modalHtml += '</div>';
    
    if (isImage) {
        modalHtml += '<div style="padding: 20px; text-align: center; background: #f5f5f5;">';
        modalHtml += '<img src="' + url + '" class="cert-modal-image" alt="شهادة الاعتماد" onerror="this.onerror=null; this.src=\'/web/static/img/placeholder.png\'; this.alt=\'خطأ في تحميل الصورة\';">';
        modalHtml += '</div>';
    } else {
        // PDF or other document
        modalHtml += '<iframe src="' + url + '" class="cert-modal-iframe"></iframe>';
    }
    
    modalHtml += '</div>';
    
    overlay.innerHTML = modalHtml;
    
    // Close on overlay click
    overlay.addEventListener('click', function(e) {
        if (e.target === overlay) {
            closeCertificateModal();
        }
    });
    
    // Close on ESC key
    document.addEventListener('keydown', handleEscKey);
    
    // Add to body
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';
}

function closeCertificateModal() {
    var overlay = document.getElementById('cert-modal-overlay');
    if (overlay) {
        overlay.remove();
        document.body.style.overflow = '';
        document.removeEventListener('keydown', handleEscKey);
    }
}

function handleEscKey(e) {
    if (e.key === 'Escape') {
        closeCertificateModal();
    }
}

// Make functions globally available
window.openCertificateModal = openCertificateModal;
window.closeCertificateModal = closeCertificateModal;
