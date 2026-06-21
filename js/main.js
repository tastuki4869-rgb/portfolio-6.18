/**
 * ポートフォリオ 共通JavaScript
 * 
 * 主に「お問い合わせフォームの入力チェック（バリデーション）」と
 * 「スクロールに応じたメニュー下線のアクティブ表示」を制御します。
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 0. ハンバーガーメニューの開閉制御 ---
    // スマホ表示時のみ表示される三本線のボタンです
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('header nav');

    if (hamburger && nav) {
        // ハンバーガーボタンをクリックしたときの処理
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('is-open'); // ×マークに切り替え
            nav.classList.toggle('nav-open');      // メニューの展開・折り畳み
        });

        // メニューのリンクをクリックしたらメニューを閉じる
        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('is-open');
                nav.classList.remove('nav-open');
            });
        });

        // メニュー外（画面の他の部分）をタップしたらメニューを閉じる
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !nav.contains(e.target)) {
                hamburger.classList.remove('is-open');
                nav.classList.remove('nav-open');
            }
        });
    }
    
    // --- 1. スクロール監視によるナビゲーションメニューのアクティブ化 ---
    // トップページ（index.html）内のセクションと、ヘッダー内のナビゲーションリンクを取得します
    const sections = document.querySelectorAll('main section');
    const navLinks = document.querySelectorAll('header nav ul li a');

    // index.htmlでのみ実行されるように、セクションが存在するかチェックします
    if (sections.length > 0 && navLinks.length > 0) {
        
        // 交差監視（Intersection Observer）の設定
        // 画面の中央付近（上部20%〜下部60%の範囲）にセクションが入ったことを検知します
        const observerOptions = {
            root: null,
            rootMargin: '-20% 0px -60% 0px',
            threshold: 0
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                // セクションが画面内に入ってきた場合の処理
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    
                    // 全てのナビゲーションリンクから「active（現在地）」クラスを一旦消去します
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        
                        // 現在のセクションのIDと、リンク先のアンカー（#id または index.html#id）が一致する場合にactiveを付与
                        const href = link.getAttribute('href');
                        if (href === `index.html#${id}` || href === `#${id}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        }, observerOptions);

        // 全てのセクションを監視対象として登録します
        sections.forEach(section => {
            observer.observe(section);
        });
    }


    // --- 2. お問い合わせフォームのバリデーション（入力値の簡易検証） ---
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        const nameInput = document.getElementById('user-name');
        const emailInput = document.getElementById('user-email');
        const messageInput = document.getElementById('user-message');
        const successBanner = document.getElementById('success-banner');

        contactForm.addEventListener('submit', (e) => {
            // 標準の送信処理（サーバーへのデータ送信と画面遷移）を一時的に停止します
            e.preventDefault();

            // エラー表示をすべてクリアします
            let hasError = false;
            resetFormErrors();

            // お名前の入力値チェック（空白を取り除いた上で空っぽか確認）
            if (nameInput.value.trim() === '') {
                showError(nameInput, 'error-name');
                hasError = true;
            }

            // メールアドレスの入力値チェック
            const emailValue = emailInput.value.trim();
            // 一般的な電子メールアドレスの形式チェック用正規表現（パターン）
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (emailValue === '') {
                showError(emailInput, 'error-email', 'メールアドレスを入力してください。');
                hasError = true;
            } else if (!emailRegex.test(emailValue)) {
                showError(emailInput, 'error-email', '有効なメールアドレスの形式（例: name@example.com）で入力してください。');
                hasError = true;
            }

            // お問い合わせ内容の入力値チェック
            if (messageInput.value.trim() === '') {
                showError(messageInput, 'error-message');
                hasError = true;
            }

            // 入力項目に一切エラーが無い場合
            if (!hasError) {
                // デモ用の送信完了バナーを表示します
                successBanner.style.display = 'block';
                
                // 完了メッセージが見えるように画面をスムーズにスクロールさせます
                successBanner.scrollIntoView({ behavior: 'smooth', block: 'center' });

                // フォーム内のテキスト入力欄をすべて空っぽにリセットします
                contactForm.reset();
            }
        });

        // フォーム内のエラー表示（赤線やメッセージ）をクリアする関数
        function resetFormErrors() {
            const inputs = [nameInput, emailInput, messageInput];
            inputs.forEach(input => {
                input.classList.remove('is-invalid');
            });
            const errorMsgs = document.querySelectorAll('.error-message');
            errorMsgs.forEach(msg => {
                msg.style.display = 'none';
            });
        }

        // 指定の入力欄に対してエラー表示（赤枠とメッセージ表示）を行う関数
        function showError(input, errorId, customMsg = null) {
            input.classList.add('is-invalid'); // 赤枠用のCSSクラスを付与
            const errorElement = document.getElementById(errorId);
            if (errorElement) {
                if (customMsg) {
                    errorElement.textContent = customMsg; // カスタムのエラー文言があれば適用
                }
                errorElement.style.display = 'block'; // エラーテキストを表示状態にする
            }
        }
    }
});
