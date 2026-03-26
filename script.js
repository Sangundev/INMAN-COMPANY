/**
 * NORS DIGITAL SECURITY SYSTEM
 */

const SECURITY_MSG = "⚠️ Dữ liệu đã được bảo vệ bởi NORS DIGITAL";

// Hàm hiển thị thông báo
function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    
    toast.className = 'toast';
    toast.innerHTML = `<span>${message}</span>`;

    container.appendChild(toast);

    // Hiện toast
    setTimeout(() => toast.classList.add('show'), 100);

    // Tự động xóa
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 500);
    }, 3000);
}

// 1. Vô hiệu hóa Chuột phải
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    showToast(SECURITY_MSG);
});

// 2. Vô hiệu hóa Phím tắt (F12, Ctrl+U, Ctrl+Shift+I, etc.)
document.addEventListener('keydown', (e) => {
    const isCtrl = e.ctrlKey || e.metaKey;
    const isShift = e.shiftKey;
    const key = e.key.toLowerCase();

    const isInspect = (isCtrl && isShift && (key === 'i' || key === 'j' || key === 'c'));
    const isViewSource = (isCtrl && key === 'u');
    const isSave = (isCtrl && key === 's');
    const isPrint = (isCtrl && key === 'p');
    const isF12 = (e.key === 'F12');

    if (isInspect || isViewSource || isSave || isPrint || isF12) {
        e.preventDefault();
        showToast(SECURITY_MSG);
        return false;
    }
});

// 3. Chống Debugger (Tự động xóa Console liên tục)
setInterval(() => {
    console.clear();
}, 1000);

console.log('%cNORS DIGITAL SECURITY ACTIVE', 'color: #ff3333; font-size: 20px; font-weight: bold;');