// 卡片hover交互效果
const workCards = document.querySelectorAll('.work-card');
workCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-5px)';
        card.style.boxShadow = '0 6px 12px rgba(0,0,0,0.2)';
        card.style.transition = 'all 0.3s ease';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
        card.style.boxShadow = 'none';
    });
});

// 照片加载失败时显示默认提示
const avatar = document.querySelector('.avatar');
avatar.addEventListener('error', () => {
    avatar.src = 'https://via.placeholder.com/150?text=张凌赫';
});