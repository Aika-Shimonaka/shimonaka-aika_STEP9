<!DOCTYPE html>
<html lang="ja">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>STEP9</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="{{ asset('css/STEP9.css') }}">
</head>
<body>
    <!-- ログイン画面 -->
    <section class="login-section">
        <nav class="navbar navbar-expand-md navbar-light bg-white shadow-sm">
            <div class="container">
                <a class="navbar-brand" href="#">Laravel</a>
                <div class="navbar-nav ms-auto">
                    <a class="nav-link nav-to-login active" href="#login">Login</a>
                    <a class="nav-link nav-to-register" href="#register">Register</a>
                </div>
            </div>
        </nav>

        <main class="auth-main py-4">
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-md-8">
                        <div class="card">
                            <div class="card-header">Login</div>
                            <div class="card-body">
                                <form id="login-form">
                                    <div class="row mb-3">
                                        <label for="email" class="col-md-4 col-form-label text-md-end">Email Address</label>
                                        <div class="col-md-6">
                                            <input id="email" type="email" class="form-control" name="email" required autocomplete="email" autofocus>
                                        </div>
                                    </div>

                                    <div class="row mb-3">
                                        <label for="password" class="col-md-4 col-form-label text-md-end">Password</label>
                                        <div class="col-md-6">
                                            <input id="password" type="password" class="form-control" name="password" required autocomplete="current-password">
                                        </div>
                                    </div>

                                    <div class="row mb-3">
                                        <div class="col-md-6 offset-md-4">
                                            <div class="form-check">
                                                <input class="form-check-input" type="checkbox" name="remember" id="remember">
                                                <label class="form-check-label" for="remember">Remember Me</label>
                                            </div>
                                        </div>
                                    </div>

                                    <div class="row mb-0">
                                        <div class="col-md-8 offset-md-4">
                                            <button type="submit" class="btn btn-primary">Login</button>
                                            <a class="btn btn-link" href="#">Forgot Your Password?</a>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    </section>

    <!-- 新規ユーザ登録画面 -->
    <section class="register-section hidden">
        <nav class="navbar navbar-expand-md navbar-light bg-white shadow-sm">
            <div class="container">
                <a class="navbar-brand" href="#">Laravel</a>
                <div class="navbar-nav ms-auto">
                    <a class="nav-link nav-to-login" href="#login">Login</a>
                    <a class="nav-link nav-to-register active" href="#register">Register</a>
                </div>
            </div>
        </nav>

        <main class="auth-main py-4">
            <div class="container">
                <div class="row justify-content-center">
                    <div class="col-md-8">
                        <div class="card">
                            <div class="card-header">Register</div>
                            <div class="card-body">
                                <form id="register-form">
                                    <div class="row mb-3">
                                        <label for="username" class="col-md-4 col-form-label text-md-end">Name</label>
                                        <div class="col-md-6">
                                            <input id="username" type="text" class="form-control" name="username" required autocomplete="username" autofocus>
                                            <small class="text-muted">（ユーザ名）</small>
                                        </div>
                                    </div>

                                    <div class="row mb-3">
                                        <label for="name-kanji" class="col-md-4 col-form-label text-md-end">名前 (漢字)</label>
                                        <div class="col-md-6">
                                            <input id="name-kanji" type="text" class="form-control" name="name_kanji" required>
                                        </div>
                                    </div>

                                    <div class="row mb-3">
                                        <label for="name-kana" class="col-md-4 col-form-label text-md-end">名前 (カナ)</label>
                                        <div class="col-md-6">
                                            <input id="name-kana" type="text" class="form-control" name="name_kana" required>
                                        </div>
                                    </div>

                                    <div class="row mb-3">
                                        <label for="register-email" class="col-md-4 col-form-label text-md-end">Email Address</label>
                                        <div class="col-md-6">
                                            <input id="register-email" type="email" class="form-control" name="email" required autocomplete="email">
                                        </div>
                                    </div>

                                    <div class="row mb-3">
                                        <label for="register-password" class="col-md-4 col-form-label text-md-end">Password</label>
                                        <div class="col-md-6">
                                            <input id="register-password" type="password" class="form-control" name="password" required autocomplete="new-password">
                                        </div>
                                    </div>

                                    <div class="row mb-3">
                                        <label for="password-confirm" class="col-md-4 col-form-label text-md-end">Confirm Password</label>
                                        <div class="col-md-6">
                                            <input id="password-confirm" type="password" class="form-control" name="password_confirmation" required autocomplete="new-password">
                                        </div>
                                    </div>

                                    <div class="row mb-0">
                                        <div class="col-md-6 offset-md-4">
                                            <button type="submit" class="btn btn-primary">Register</button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    </section>

    <!-- ヘッダー・フッター画面 -->
    <section class="app-section hidden">
        <header class="header">
            <h1 class="header-logo">Cytech EC</h1>
            <div class="header-right">
                <a href="#" class="header-link nav-to-products">Home</a>
                <a href="#" class="header-link nav-to-my-product">マイページ</a>
                <span class="header-user">ログインユーザー：<span id="user-name">TTUU</span></span>
                <button type="button" class="btn-logout">ログアウト</button>
            </div>
        </header>

        <main class="main">
            <div class="product-list-container" id="product-list-view">
                <div class="product-list-header">
                    <h2 class="product-list-title">商品一覧</h2>
                    <button type="button" class="btn-open-create" id="btn-open-create">商品登録</button>
                </div>

                <form id="product-search-form" class="product-search">
                    <input type="text" id="search-name" class="search-input" placeholder="商品名を入力">
                    <div class="price-range">
                        <input type="number" id="search-min-price" class="search-input price-input" placeholder="最低価格" min="0">
                        <span class="price-separator">〜</span>
                        <input type="number" id="search-max-price" class="search-input price-input" placeholder="最高価格" min="0">
                    </div>
                    <button type="submit" class="btn-search">検索</button>
                </form>

                <table class="product-table">
                    <thead>
                        <tr>
                            <th>商品番号</th>
                            <th>商品名</th>
                            <th>商品説明</th>
                            <th>画像</th>
                            <th>料金(¥)</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody id="product-table-body">
                    </tbody>
                </table>
            </div>

            <div class="product-create-container hidden" id="product-create-view">
                <h2 class="product-create-title">商品登録</h2>
                <hr class="product-create-divider">
                <form id="product-create-form" class="product-create-form">
                    <div class="create-field">
                        <label for="create-name" class="create-label">商品名</label>
                        <input type="text" id="create-name" name="name" class="create-input" required>
                    </div>
                    <div class="create-field">
                        <label for="create-price" class="create-label">価格</label>
                        <input type="number" id="create-price" name="price" class="create-input" min="0" required>
                    </div>
                    <div class="create-field">
                        <label for="create-description" class="create-label">商品説明</label>
                        <textarea id="create-description" name="description" class="create-textarea" rows="4" required></textarea>
                    </div>
                    <div class="create-field">
                        <label for="create-stock" class="create-label">在庫数</label>
                        <input type="number" id="create-stock" name="stock" class="create-input" min="0" required>
                    </div>
                    <div class="create-field">
                        <label for="create-image" class="create-label">商品画像</label>
                        <input type="file" id="create-image" class="create-file" accept="image/*">
                    </div>
                    <div class="create-actions">
                        <button type="button" class="btn-back" id="btn-back-create">戻る</button>
                        <button type="submit" class="btn-create-submit">登録</button>
                    </div>
                </form>
            </div>

            <div class="mypage-container hidden" id="mypage-view">
                <h2 class="mypage-title">マイページ</h2>
                <div class="mypage-account-row">
                    <button type="button" class="btn-account-edit" id="btn-account-edit">アカウント編集</button>
                </div>
                <div class="mypage-user-info">
                    <div class="mypage-user-col">
                        <p class="mypage-user-line">ユーザ名：<span id="mypage-user-id"></span></p>
                        <p class="mypage-user-line">Eメール：<span id="mypage-user-email"></span></p>
                    </div>
                    <div class="mypage-user-col">
                        <p class="mypage-user-line">名前：<span id="mypage-user-name">山田太郎</span></p>
                        <p class="mypage-user-line">カナ：<span id="mypage-user-kana">ヤマダタロウ</span></p>
                    </div>
                </div>

                <div class="mypage-section-header">
                    <h3 class="mypage-section-title">＜出品商品＞</h3>
                    <button type="button" class="btn-open-create" id="btn-open-create-from-mypage">新規登録</button>
                </div>
                <table class="mypage-table">
                    <thead>
                        <tr>
                            <th>商品番号</th>
                            <th>商品名</th>
                            <th>商品説明</th>
                            <th>料金(¥)</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody id="mypage-exhibit-body"></tbody>
                </table>

                <h3 class="mypage-section-title purchased-title">＜購入した商品＞</h3>
                <table class="mypage-table">
                    <thead>
                        <tr>
                            <th>商品名</th>
                            <th>商品説明</th>
                            <th>料金(¥)</th>
                            <th>個数</th>
                        </tr>
                    </thead>
                    <tbody id="mypage-purchase-body"></tbody>
                </table>
            </div>

            <div class="account-edit-container hidden" id="account-edit-view">
                <h2 class="account-edit-title">アカウント情報編集</h2>
                <form id="account-edit-form" class="account-edit-form">
                    <div class="account-edit-field">
                        <label for="account-user-id" class="account-edit-label">ユーザ名</label>
                        <input type="text" id="account-user-id" name="userId" class="account-edit-input" required>
                    </div>
                    <div class="account-edit-field">
                        <label for="account-email" class="account-edit-label">Eメール</label>
                        <input type="email" id="account-email" name="email" class="account-edit-input" required>
                    </div>
                    <div class="account-edit-field">
                        <label for="account-name" class="account-edit-label">名前</label>
                        <input type="text" id="account-name" name="name" class="account-edit-input" required>
                    </div>
                    <div class="account-edit-field">
                        <label for="account-kana" class="account-edit-label">カナ</label>
                        <input type="text" id="account-kana" name="kana" class="account-edit-input" required>
                    </div>
                    <div class="account-edit-actions">
                        <button type="button" class="btn-back" id="btn-back-account-edit">戻る</button>
                        <button type="submit" class="btn-account-update">更新</button>
                    </div>
                </form>
            </div>

            <div class="exhibit-detail-container hidden" id="exhibit-detail-view">
                <h2 class="exhibit-detail-title">出品商品詳細</h2>
                <p class="exhibit-detail-info">商品名：<span id="exhibit-name"></span></p>
                <p class="exhibit-detail-info">説明：<span id="exhibit-description"></span></p>
                <div class="exhibit-image-row">
                    <span class="exhibit-image-label">画像：</span>
                    <div class="exhibit-image-box" id="exhibit-image"></div>
                </div>
                <p class="exhibit-detail-info">金額：￥<span id="exhibit-price"></span></p>
                <div class="exhibit-actions">
                    <button type="button" class="btn-edit-product" id="btn-edit-product">編集</button>
                    <button type="button" class="btn-delete-product" id="btn-delete-product">削除する</button>
                    <button type="button" class="btn-back" id="btn-back-exhibit">戻る</button>
                </div>
            </div>

            <div class="product-edit-container hidden" id="product-edit-view">
                <h2 class="product-edit-title">出品商品編集</h2>
                <form id="product-edit-form" class="product-edit-form">
                    <div class="edit-field">
                        <label for="edit-name" class="edit-label">商品名</label>
                        <input type="text" id="edit-name" name="name" class="edit-input" required>
                    </div>
                    <div class="edit-field">
                        <label for="edit-price" class="edit-label">価格</label>
                        <input type="number" id="edit-price" name="price" class="edit-input" min="0" required>
                    </div>
                    <div class="edit-field">
                        <label for="edit-description" class="edit-label">商品説明</label>
                        <textarea id="edit-description" name="description" class="edit-textarea" rows="4" required></textarea>
                    </div>
                    <div class="edit-field">
                        <label for="edit-stock" class="edit-label">在庫数</label>
                        <input type="number" id="edit-stock" name="stock" class="edit-input" min="0" required>
                    </div>
                    <div class="edit-image-row">
                        <label for="edit-image" class="edit-label edit-image-label">商品画像</label>
                        <div class="edit-image-box" id="edit-image-preview"></div>
                        <input type="file" id="edit-image" class="edit-file" accept="image/*">
                    </div>
                    <div class="edit-actions">
                        <button type="button" class="btn-back" id="btn-back-edit">戻る</button>
                        <button type="submit" class="btn-update-product">更新</button>
                    </div>
                </form>
            </div>

            <div class="contact-container hidden" id="contact-view">
                <h2 class="contact-title">お問い合わせフォーム</h2>
                <form id="contact-form" class="contact-form">
                    <div class="contact-field">
                        <label for="contact-name" class="contact-label">名前</label>
                        <input type="text" id="contact-name" name="name" class="contact-input" required>
                    </div>
                    <div class="contact-field">
                        <label for="contact-email" class="contact-label">メールアドレス</label>
                        <input type="email" id="contact-email" name="email" class="contact-input" required>
                    </div>
                    <div class="contact-field">
                        <label for="contact-message" class="contact-label">お問い合わせ内容</label>
                        <textarea id="contact-message" name="message" class="contact-textarea" rows="5" required></textarea>
                    </div>
                    <div class="contact-actions">
                        <button type="submit" class="btn-contact-submit">送信</button>
                        <button type="button" class="btn-back" id="btn-back-contact">戻る</button>
                    </div>
                </form>
            </div>

            <div class="product-detail-container hidden" id="product-detail-view">
                <h2 class="product-detail-title">商品詳細</h2>
                <p class="detail-info">商品名：<span id="detail-name"></span></p>
                <p class="detail-info">説明：<span id="detail-description"></span></p>

                <div class="detail-body">
                    <div class="detail-image-row">
                        <span class="detail-label">画像：</span>
                        <div class="detail-image-box" id="detail-image"></div>
                    </div>
                    <p class="detail-info">金額：￥<span id="detail-price"></span></p>
                    <p class="detail-info">会社：<span id="detail-company"></span></p>
                    <button type="button" class="btn-favorite" id="btn-favorite" aria-label="お気に入り">♥</button>
                    <div class="detail-actions">
                        <button type="button" class="btn-add-cart" id="btn-add-cart">カートに追加する</button>
                        <button type="button" class="btn-back" id="btn-back-detail">戻る</button>
                    </div>
                </div>
            </div>

            <div class="purchase-container hidden" id="purchase-view">
                <h2 class="purchase-title">購入画面</h2>
                <p class="purchase-info">商品名：<span id="purchase-name"></span></p>
                <p class="purchase-info">説明：<span id="purchase-description"></span></p>

                <div class="purchase-body">
                    <div class="purchase-image-row">
                        <div class="purchase-image-box" id="purchase-image"></div>
                    </div>
                    <div class="purchase-form">
                        <input type="number" id="purchase-quantity" class="purchase-quantity" value="1" min="1">
                        <p class="purchase-info">金額：￥<span id="purchase-amount"></span></p>
                        <p class="purchase-info">残り：<span id="purchase-stock"></span></p>
                        <p class="purchase-info">会社：<span id="purchase-company"></span></p>
                        <div class="purchase-actions">
                            <button type="button" class="btn-purchase" id="btn-purchase">購入する</button>
                            <button type="button" class="btn-back" id="btn-back-purchase">戻る</button>
                        </div>
                    </div>
                </div>
            </div>
        </main>

        <footer class="footer">
            <a href="#" class="btn-contact nav-to-contact">お問い合わせ</a>
            <nav class="footer-nav">
                <a href="#" class="footer-link nav-to-products">Home</a>
                <a href="#" class="footer-link nav-to-my-product">マイページ</a>
            </nav>
            <hr class="footer-divider">
            <p class="footer-copyright">© 2024 Company, Inc</p>
        </footer>
    </section>
    <script src="{{ asset('js/STEP9.js') }}"></script>
</body>
</html>
