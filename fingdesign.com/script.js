document.addEventListener('DOMContentLoaded', () => {
    const burgerMenu = document.querySelector('.burger-menu');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links a');

    // バーガーメニューのクリックイベント
    burgerMenu.addEventListener('click', () => {
        burgerMenu.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // メニューリンクのクリックイベント
    links.forEach(link => {
        link.addEventListener('click', () => {
            burgerMenu.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // 制作実績のスクロールインジケーター
    const worksGrid = document.querySelector('.works-grid');
    const leftIndicator = document.querySelector('.scroll-indicator.left');
    const rightIndicator = document.querySelector('.scroll-indicator.right');

    if (worksGrid && leftIndicator && rightIndicator) {
        // スクロール位置に応じてインジケーターの表示/非表示を制御
        const updateScrollIndicators = () => {
            const isAtStart = worksGrid.scrollLeft === 0;
            const isAtEnd = worksGrid.scrollLeft + worksGrid.clientWidth >= worksGrid.scrollWidth;

            leftIndicator.classList.toggle('hidden', isAtStart);
            rightIndicator.classList.toggle('hidden', isAtEnd);
        };

        // 左矢印クリック
        leftIndicator.addEventListener('click', () => {
            worksGrid.scrollBy({
                left: -400,
                behavior: 'smooth'
            });
        });

        // 右矢印クリック
        rightIndicator.addEventListener('click', () => {
            worksGrid.scrollBy({
                left: 400,
                behavior: 'smooth'
            });
        });

        // スクロールイベント
        worksGrid.addEventListener('scroll', updateScrollIndicators);

        // 初期状態の設定
        updateScrollIndicators();
    }

    // スクロールアニメーション機能
    const initScrollAnimations = () => {
        // Intersection Observer APIを使用してパフォーマンスを最適化
        const observerOptions = {
            threshold: 0.1, // 要素の10%が表示されたら発火
            rootMargin: '0px 0px -50px 0px' // 下から50px手前で発火
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                    // 一度アニメーションが発火したら監視を停止
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // アニメーション対象の要素を取得
        const animateElements = document.querySelectorAll('.scroll-animate, .scroll-animate-left, .scroll-animate-right, .scroll-animate-scale');
        
        // 各要素を監視対象に追加
        animateElements.forEach(element => {
            observer.observe(element);
        });
    };

    // スクロールアニメーションを初期化
    initScrollAnimations();
}); 