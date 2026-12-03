// ページ読み込み完了時に実行
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded');
    
    // 動的背景を初期化
    initHeroBackground();
    
    // ナビゲーションを初期化
    initNavigation();
    
    // 制作実績スクロールを初期化
    initWorksScroll();
});

        // 動的背景の初期化
    function initHeroBackground() {
        console.log('Initializing hero background...');
        
        const canvas = document.getElementById('heroBackground');
        if (!canvas) {
            console.error('Canvas not found');
            return;
        }
        
        console.log('Canvas found:', canvas);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
            console.error('Failed to get canvas context');
            return;
        }
        
        console.log('Canvas context obtained');
        
        // 画面サイズに応じて粒子数を調整する関数を先に定義
        const getParticleCount = () => {
            if (window.innerWidth <= 768) {
                return 45; // スマホ：45個
            } else if (window.innerWidth <= 1024) {
                return 90; // タブレット：90個
            } else {
                return 110; // デスクトップ：110個
            }
        };
        
        // 粒子の配列
        const particles = [];
        const numParticles = getParticleCount();
        
        // hero-bg.pngを読み込み
        window.heroBackgroundImage = new Image();
        window.heroBackgroundImage.onload = function() {
            console.log('Hero background image loaded successfully');
        };
        window.heroBackgroundImage.onerror = function() {
            console.error('Failed to load hero background image');
        };
        window.heroBackgroundImage.src = 'images/hero-bg.png';
    
        // Canvasサイズを設定
        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            console.log('Canvas resized:', canvas.width, 'x', canvas.height);
            
            // リサイズ時に粒子数を再計算
            const newParticleCount = getParticleCount();
            if (newParticleCount !== particles.length) {
                console.log('Adjusting particle count from', particles.length, 'to', newParticleCount);
                
                // 粒子数を調整
                if (newParticleCount > particles.length) {
                    // 粒子を追加
                    for (let i = particles.length; i < newParticleCount; i++) {
                        particles.push({
                            x: Math.random() * canvas.width,
                            y: Math.random() * canvas.height,
                            vx: (Math.random() - 0.5) * 2,
                            vy: (Math.random() - 0.5) * 2,
                            size: Math.random() * 3 + 1,
                            opacity: Math.random() * 0.8 + 0.2
                        });
                    }
                } else {
                    // 粒子を削除
                    particles.splice(newParticleCount);
                }
            }
        }
        
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
    
    // 粒子を作成
    for (let i = 0; i < numParticles; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            size: Math.random() * 3 + 1,
            opacity: Math.random() * 0.8 + 0.2
        });
    }
    
    console.log('Created', particles.length, 'particles');
    
    // アニメーション関数
    function animate() {
        console.log('Animation frame:', canvas.width, 'x', canvas.height);
        
        // 背景をクリア（遠近感のある水色グラデーション - 薄く調整）
        const gradient = ctx.createRadialGradient(
            canvas.width / 2, canvas.height / 2, 0,
            canvas.width / 2, canvas.height / 2, Math.max(canvas.width, canvas.height) / 2
        );
        gradient.addColorStop(0, 'rgba(135, 206, 235, 0.6)');    // 中心：明るい水色（0.9→0.6）
        gradient.addColorStop(0.3, 'rgba(100, 149, 237, 0.4)');  // 中間：コーンフラワーブルー（0.7→0.4）
        gradient.addColorStop(0.7, 'rgba(70, 130, 180, 0.3)');   // 外側：スチールブルー（0.5→0.3）
        gradient.addColorStop(1, 'rgba(25, 25, 112, 0.15)');     // 最外側：ミッドナイトブルー（0.3→0.15）
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // hero-bg.pngを3%の透明度で表示
        if (window.heroBackgroundImage) {
            ctx.save();
            ctx.globalAlpha = 0.03; // 3%の透明度
            
            // 画像のアスペクト比を計算
            const imgAspect = window.heroBackgroundImage.width / window.heroBackgroundImage.height;
            const canvasAspect = canvas.width / canvas.height;
            
            let drawWidth, drawHeight, offsetX, offsetY;
            
            if (imgAspect > canvasAspect) {
                // 画像が横長の場合
                drawHeight = canvas.height;
                drawWidth = drawHeight * imgAspect;
                offsetX = (canvas.width - drawWidth) / 2;
                offsetY = 0;
            } else {
                // 画像が縦長の場合
                drawWidth = canvas.width;
                drawHeight = drawWidth / imgAspect;
                offsetX = 0;
                offsetY = (canvas.height - drawHeight) / 2;
            }
            
            ctx.drawImage(window.heroBackgroundImage, offsetX, offsetY, drawWidth, drawHeight);
            ctx.restore();
        }
        
        // 粒子を描画・移動
        particles.forEach(particle => {
            // 粒子を移動
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            // 境界で反射
            if (particle.x <= 0 || particle.x >= canvas.width) {
                particle.vx = -particle.vx;
            }
            if (particle.y <= 0 || particle.y >= canvas.height) {
                particle.vy = -particle.vy;
            }
            
            // 粒子を描画（水色系のグラデーション）
            ctx.save();
            ctx.globalAlpha = particle.opacity;
            
            const particleGradient = ctx.createRadialGradient(
                particle.x, particle.y, 0,
                particle.x, particle.y, particle.size
            );
            particleGradient.addColorStop(0, 'rgba(255, 255, 255, 0.9)');  // 中心：白
            particleGradient.addColorStop(0.5, 'rgba(135, 206, 235, 0.8)'); // 中間：水色
            particleGradient.addColorStop(1, 'rgba(100, 149, 237, 0.3)');   // 外側：コーンフラワーブルー
            
            ctx.fillStyle = particleGradient;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        });
        
                    // 接続線を描画（水色系）
            ctx.save();
            ctx.strokeStyle = 'rgba(135, 206, 235, 0.6)';
            ctx.lineWidth = 1.5;
            ctx.globalAlpha = 0.4;
        
                    // 接続線の距離を画面サイズに応じて調整
            const connectionDistance = window.innerWidth <= 768 ? 50 : 70;
            
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < connectionDistance) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
        
        ctx.restore();
        
        requestAnimationFrame(animate);
    }
    
            // アニメーション開始
        console.log('Starting animation with', particles.length, 'particles');
        
        // テスト用：シンプルな背景を描画
        ctx.fillStyle = 'rgba(135, 206, 235, 0.8)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        console.log('Test background drawn');
        
        animate();
        console.log('Animation started');
}

// ナビゲーションの初期化
function initNavigation() {
    const burgerMenu = document.querySelector('.burger-menu');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links a');

    if (burgerMenu && navLinks) {
        burgerMenu.addEventListener('click', function() {
            burgerMenu.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        links.forEach(function(link) {
            link.addEventListener('click', function() {
                burgerMenu.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }
}

// 制作実績スクロールの初期化
function initWorksScroll() {
    const worksGrid = document.querySelector('.works-grid');
    const leftIndicator = document.querySelector('.scroll-indicator.left');
    const rightIndicator = document.querySelector('.scroll-indicator.right');

    if (worksGrid && leftIndicator && rightIndicator) {
        function updateScrollIndicators() {
            const isAtStart = worksGrid.scrollLeft === 0;
            const isAtEnd = worksGrid.scrollLeft + worksGrid.clientWidth >= worksGrid.scrollWidth;

            leftIndicator.classList.toggle('hidden', isAtStart);
            rightIndicator.classList.toggle('hidden', isAtEnd);
        }

        leftIndicator.addEventListener('click', function() {
            worksGrid.scrollBy({
                left: -400,
                behavior: 'smooth'
            });
        });

        rightIndicator.addEventListener('click', function() {
            worksGrid.scrollBy({
                left: 400,
                behavior: 'smooth'
            });
        });

        worksGrid.addEventListener('scroll', updateScrollIndicators);
        updateScrollIndicators();
    }
}