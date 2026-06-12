const PAGES = {
    LOGIN: "login",
    REGISTER: "register",
    APP: "app",
};

const products = [
    { id: 1, name: "鉛筆", description: "描きやすい鉛筆です", detailDescription: "描きやすい鉛筆です。", price: 200, stock: 200, company: "TNG", owner: "user_a", icon: "✏️" },
    { id: 2, name: "ノート", description: "書きやすいノートです", detailDescription: "書きやすいノートです。", price: 350, stock: 150, company: "TNG", owner: "ttuu", icon: "📓" },
    { id: 3, name: "イヤホン", description: "ワイヤレスです", detailDescription: "ワイヤレスのイヤホンです。", price: 1000, stock: 100, company: "TNG", owner: "user_b", icon: "🎧" },
    { id: 4, name: "タブレット", description: "軽量です", detailDescription: "これは最新のタブレットです。", price: 25000, stock: 200, company: "TNG", owner: "user_c", icon: "📱" },
    { id: 5, name: "デスク", description: "昇降できます", detailDescription: "昇降できるデスクです。", price: 30000, stock: 50, company: "TNG", owner: "user_d", icon: "🪑" },
];

const sales = [
    { id: 1, productId: 1, user: "ttuu", quantity: 10, createdAt: "2024-01-10T10:00:00" },
    { id: 2, productId: 3, user: "ttuu", quantity: 1, createdAt: "2024-01-12T10:00:00" },
    { id: 3, productId: 4, user: "ttuu", quantity: 2, createdAt: "2024-01-14T10:00:00" },
    { id: 4, productId: 5, user: "ttuu", quantity: 5, createdAt: "2024-01-16T10:00:00" },
];

const accountProfile = {
    userId: "Cy",
    email: "cy.com",
    name: "山田太郎",
    kana: "ヤマダタロウ",
};

const productListView = document.getElementById("product-list-view");
const productCreateView = document.getElementById("product-create-view");
const mypageView = document.getElementById("mypage-view");
const accountEditView = document.getElementById("account-edit-view");
const exhibitDetailView = document.getElementById("exhibit-detail-view");
const productEditView = document.getElementById("product-edit-view");
const contactView = document.getElementById("contact-view");
const productDetailView = document.getElementById("product-detail-view");
const purchaseView = document.getElementById("purchase-view");
const btnFavorite = document.getElementById("btn-favorite");
const btnBackDetail = document.getElementById("btn-back-detail");
const btnAddCart = document.getElementById("btn-add-cart");
const btnBackPurchase = document.getElementById("btn-back-purchase");
const btnPurchase = document.getElementById("btn-purchase");
const btnOpenCreate = document.getElementById("btn-open-create");
const btnOpenCreateFromMyPage = document.getElementById("btn-open-create-from-mypage");
const btnAccountEdit = document.getElementById("btn-account-edit");
const btnBackCreate = document.getElementById("btn-back-create");
const btnBackAccountEdit = document.getElementById("btn-back-account-edit");
const btnBackExhibit = document.getElementById("btn-back-exhibit");
const btnBackEdit = document.getElementById("btn-back-edit");
const btnBackContact = document.getElementById("btn-back-contact");
const btnEditProduct = document.getElementById("btn-edit-product");
const btnDeleteProduct = document.getElementById("btn-delete-product");
const productCreateForm = document.getElementById("product-create-form");
const productEditForm = document.getElementById("product-edit-form");
const contactForm = document.getElementById("contact-form");
const accountEditForm = document.getElementById("account-edit-form");
const purchaseQuantity = document.getElementById("purchase-quantity");

let currentProductId = null;
let lastSearchFilters = {};

const loginSection = document.querySelector(".login-section");
const registerSection = document.querySelector(".register-section");
const appSection = document.querySelector(".app-section");
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const userNameEl = document.getElementById("user-name");
const logoutBtn = document.querySelector(".btn-logout");

const sections = {
    [PAGES.LOGIN]: loginSection,
    [PAGES.REGISTER]: registerSection,
    [PAGES.APP]: appSection,
};

const titles = {
    [PAGES.LOGIN]: "Login - Laravel",
    [PAGES.REGISTER]: "Register - Laravel",
    [PAGES.APP]: "Cytech EC",
};

function hideAllSections() {
    Object.values(sections).forEach(function (section) {
        if (section) {
            section.classList.add("hidden");
        }
    });
}

function setNavActive(page) {
    document.querySelectorAll(".nav-to-login").forEach(function (link) {
        link.classList.toggle("active", page === PAGES.LOGIN);
    });
    document.querySelectorAll(".nav-to-register").forEach(function (link) {
        link.classList.toggle("active", page === PAGES.REGISTER);
    });
}

function navigateTo(page) {
    hideAllSections();

    const section = sections[page];
    if (!section) {
        return;
    }

    section.classList.remove("hidden");
    document.title = titles[page] || "STEP9";
    window.scrollTo(0, 0);

    if (page === PAGES.LOGIN) {
        setNavActive(PAGES.LOGIN);
        history.replaceState(null, "", "#login");
    } else if (page === PAGES.REGISTER) {
        setNavActive(PAGES.REGISTER);
        history.replaceState(null, "", "#register");
        const usernameInput = document.getElementById("username");
        if (usernameInput) {
            usernameInput.focus();
        }
    } else if (page === PAGES.APP) {
        history.replaceState(null, "", "#app");
    }
}

function showLoginPage() {
    navigateTo(PAGES.LOGIN);
}

function showRegisterPage() {
    navigateTo(PAGES.REGISTER);
}

function getLoggedInUser() {
    return sessionStorage.getItem("userName") || "TTUU";
}

function getFilteredProducts(filters) {
    const currentUser = getLoggedInUser().toLowerCase();

    return products
        .filter(function (product) {
            return product.owner.toLowerCase() !== currentUser;
        })
        .filter(function (product) {
            if (filters.name && !product.name.includes(filters.name)) {
                return false;
            }
            if (filters.minPrice !== null && product.price < filters.minPrice) {
                return false;
            }
            if (filters.maxPrice !== null && product.price > filters.maxPrice) {
                return false;
            }
            return true;
        })
        .sort(function (a, b) {
            return a.id - b.id;
        });
}

function getFavoriteIds() {
    const stored = sessionStorage.getItem("favorites");
    return stored ? JSON.parse(stored) : [];
}

function setFavoriteIds(ids) {
    sessionStorage.setItem("favorites", JSON.stringify(ids));
}

function isFavorite(productId) {
    return getFavoriteIds().includes(Number(productId));
}

function toggleFavorite(productId) {
    const ids = getFavoriteIds();
    const id = Number(productId);
    const index = ids.indexOf(id);

    if (index === -1) {
        ids.push(id);
    } else {
        ids.splice(index, 1);
    }

    setFavoriteIds(ids);
    updateFavoriteButton(id);
}

function updateFavoriteButton(productId) {
    if (!btnFavorite) {
        return;
    }
    btnFavorite.classList.toggle("active", isFavorite(productId));
}

function hideAllAppViews() {
    if (productListView) {
        productListView.classList.add("hidden");
    }
    if (productCreateView) {
        productCreateView.classList.add("hidden");
    }
    if (mypageView) {
        mypageView.classList.add("hidden");
    }
    if (accountEditView) {
        accountEditView.classList.add("hidden");
    }
    if (exhibitDetailView) {
        exhibitDetailView.classList.add("hidden");
    }
    if (productEditView) {
        productEditView.classList.add("hidden");
    }
    if (contactView) {
        contactView.classList.add("hidden");
    }
    if (productDetailView) {
        productDetailView.classList.add("hidden");
    }
    if (purchaseView) {
        purchaseView.classList.add("hidden");
    }
}

function showProductListView() {
    hideAllAppViews();
    if (productListView) {
        productListView.classList.remove("hidden");
    }
    renderProductList(lastSearchFilters);
    history.replaceState(null, "", "#app");
}

function showProductCreateView() {
    hideAllAppViews();
    if (productCreateView) {
        productCreateView.classList.remove("hidden");
    }
    history.replaceState(null, "", "#create");
    window.scrollTo(0, 0);
}

function renderMyPage() {
    const currentUser = getLoggedInUser().toLowerCase();
    const userIdEl = document.getElementById("mypage-user-id");
    const userEmailEl = document.getElementById("mypage-user-email");
    const userNameEl = document.getElementById("mypage-user-name");
    const userKanaEl = document.getElementById("mypage-user-kana");
    if (userIdEl) {
        userIdEl.textContent = accountProfile.userId;
    }
    if (userEmailEl) {
        userEmailEl.textContent = accountProfile.email;
    }
    if (userNameEl) {
        userNameEl.textContent = accountProfile.name;
    }
    if (userKanaEl) {
        userKanaEl.textContent = accountProfile.kana;
    }

    const exhibitTbody = document.getElementById("mypage-exhibit-body");
    if (exhibitTbody) {
        const exhibitProducts = products
            .filter(function (product) {
                return product.owner.toLowerCase() !== currentUser;
            })
            .sort(function (a, b) {
                return a.id - b.id;
            });

        exhibitTbody.innerHTML = exhibitProducts
            .map(function (product) {
                return (
                    "<tr>" +
                    "<td>" + product.id + "</td>" +
                    "<td>" + product.name + "</td>" +
                    "<td>" + product.description + "</td>" +
                    "<td>" + product.price.toLocaleString() + "</td>" +
                    '<td><button type="button" class="btn-my-exhibit-detail" data-id="' + product.id + '">詳細</button></td>' +
                    "</tr>"
                );
            })
            .join("");
    }

    const purchaseTbody = document.getElementById("mypage-purchase-body");
    if (purchaseTbody) {
        const purchaseRows = sales
            .filter(function (sale) {
                return sale.user.toLowerCase() === currentUser;
            })
            .sort(function (a, b) {
                return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
            });

        purchaseTbody.innerHTML = purchaseRows
            .map(function (sale) {
                const product = products.find(function (p) {
                    return p.id === sale.productId;
                });
                if (!product) {
                    return "";
                }
                return (
                    "<tr>" +
                    "<td>" + product.name + "</td>" +
                    "<td>" + product.description + "</td>" +
                    "<td>" + product.price.toLocaleString() + "</td>" +
                    "<td>" + sale.quantity + "</td>" +
                    "</tr>"
                );
            })
            .join("");
    }
}

function showMyPageView() {
    hideAllAppViews();
    renderMyPage();
    if (mypageView) {
        mypageView.classList.remove("hidden");
    }
    history.replaceState(null, "", "#mypage");
    window.scrollTo(0, 0);
}

function showAccountEditView() {
    const accountUserIdInput = document.getElementById("account-user-id");
    const accountEmailInput = document.getElementById("account-email");
    const accountNameInput = document.getElementById("account-name");
    const accountKanaInput = document.getElementById("account-kana");

    if (accountUserIdInput) {
        accountUserIdInput.value = accountProfile.userId;
    }
    if (accountEmailInput) {
        accountEmailInput.value = accountProfile.email;
    }
    if (accountNameInput) {
        accountNameInput.value = accountProfile.name;
    }
    if (accountKanaInput) {
        accountKanaInput.value = accountProfile.kana;
    }

    hideAllAppViews();
    if (accountEditView) {
        accountEditView.classList.remove("hidden");
    }
    history.replaceState(null, "", "#account-edit");
    window.scrollTo(0, 0);
}

function getMyProducts() {
    const currentUser = getLoggedInUser().toLowerCase();
    return products.filter(function (product) {
        return product.owner.toLowerCase() === currentUser;
    });
}

function showExhibitDetailView(productId) {
    const myProducts = getMyProducts();
    let targetProduct = productId
        ? products.find(function (product) {
            return product.id === Number(productId);
        }) || null
        : null;

    if (!targetProduct && myProducts.length > 0) {
        targetProduct = myProducts[myProducts.length - 1];
    }

    if (!targetProduct) {
        alert("出品商品がありません。先に商品登録してください。");
        showProductCreateView();
        return;
    }

    currentProductId = targetProduct.id;
    document.getElementById("exhibit-name").textContent = targetProduct.name;
    document.getElementById("exhibit-description").textContent = targetProduct.detailDescription || targetProduct.description;
    document.getElementById("exhibit-image").textContent = targetProduct.icon;
    document.getElementById("exhibit-price").textContent = targetProduct.price.toLocaleString();

    hideAllAppViews();
    if (exhibitDetailView) {
        exhibitDetailView.classList.remove("hidden");
    }
    history.replaceState(null, "", "#my-product/" + targetProduct.id);
    window.scrollTo(0, 0);
}

function showProductEditView(productId) {
    const product = products.find(function (p) {
        return p.id === Number(productId);
    });

    if (!product) {
        showExhibitDetailView();
        return;
    }

    currentProductId = product.id;
    document.getElementById("edit-name").value = product.name;
    document.getElementById("edit-price").value = product.price;
    document.getElementById("edit-description").value = product.detailDescription || product.description;
    document.getElementById("edit-stock").value = product.stock;
    document.getElementById("edit-image-preview").textContent = product.icon;

    hideAllAppViews();
    if (productEditView) {
        productEditView.classList.remove("hidden");
    }
    history.replaceState(null, "", "#edit/" + product.id);
    window.scrollTo(0, 0);
}

function showContactView() {
    hideAllAppViews();
    if (contactView) {
        contactView.classList.remove("hidden");
    }
    const currentUser = getLoggedInUser();
    const contactNameInput = document.getElementById("contact-name");
    const contactEmailInput = document.getElementById("contact-email");
    if (contactNameInput && !contactNameInput.value.trim()) {
        contactNameInput.value = currentUser;
    }
    if (contactEmailInput && !contactEmailInput.value.trim()) {
        contactEmailInput.value = currentUser + "@example.com";
    }
    history.replaceState(null, "", "#contact");
    window.scrollTo(0, 0);
}

function registerProduct(formData) {
    const newId = products.reduce(function (maxId, product) {
        return Math.max(maxId, product.id);
    }, 0) + 1;
    const currentUser = getLoggedInUser().toLowerCase();
    const name = formData.get("name").toString().trim();
    const price = Number(formData.get("price"));
    const description = formData.get("description").toString().trim();
    const stock = Number(formData.get("stock"));

    products.push({
        id: newId,
        name: name,
        description: description,
        detailDescription: description,
        price: price,
        stock: stock,
        company: "TNG",
        owner: currentUser,
        icon: "📦",
    });

    return newId;
}

function updatePurchaseAmount() {
    const product = products.find(function (p) {
        return p.id === currentProductId;
    });
    if (!product || !purchaseQuantity) {
        return;
    }

    const quantity = Math.max(1, Number(purchaseQuantity.value) || 1);
    purchaseQuantity.value = quantity;
    document.getElementById("purchase-amount").textContent = (product.price * quantity).toLocaleString();
}

function showPurchaseView(productId) {
    const product = products.find(function (p) {
        return p.id === Number(productId);
    });

    if (!product) {
        return;
    }

    currentProductId = product.id;

    document.getElementById("purchase-name").textContent = product.name;
    document.getElementById("purchase-description").textContent = product.detailDescription || product.description;
    document.getElementById("purchase-image").textContent = product.icon;
    document.getElementById("purchase-stock").textContent = product.stock;
    document.getElementById("purchase-company").textContent = product.company || "TNG";

    if (purchaseQuantity) {
        purchaseQuantity.value = 1;
        purchaseQuantity.max = product.stock;
    }

    updatePurchaseAmount();

    hideAllAppViews();
    if (purchaseView) {
        purchaseView.classList.remove("hidden");
    }

    history.replaceState(null, "", "#purchase/" + product.id);
    window.scrollTo(0, 0);
}

function showProductDetail(productId) {
    const product = products.find(function (p) {
        return p.id === Number(productId);
    });

    if (!product) {
        return;
    }

    currentProductId = product.id;

    document.getElementById("detail-name").textContent = product.name;
    document.getElementById("detail-description").textContent = product.detailDescription || product.description;
    document.getElementById("detail-price").textContent = product.price.toLocaleString();
    document.getElementById("detail-company").textContent = product.company || "TNG";
    document.getElementById("detail-image").textContent = product.icon;

    updateFavoriteButton(product.id);

    hideAllAppViews();
    if (productDetailView) {
        productDetailView.classList.remove("hidden");
    }

    history.replaceState(null, "", "#product/" + product.id);
    window.scrollTo(0, 0);
}

function renderProductList(filters) {
    lastSearchFilters = filters || {};
    const tbody = document.getElementById("product-table-body");
    if (!tbody) {
        return;
    }

    const filteredProducts = getFilteredProducts(filters || {});

    tbody.innerHTML = filteredProducts
        .map(function (product) {
            return (
                "<tr>" +
                "<td>" + product.id + "</td>" +
                "<td>" + product.name + "</td>" +
                "<td>" + product.description + "</td>" +
                '<td><div class="product-image">' + product.icon + "</div></td>" +
                "<td>" + product.price.toLocaleString() + "</td>" +
                '<td><button type="button" class="btn-detail" data-id="' + product.id + '">詳細</button></td>' +
                "</tr>"
            );
        })
        .join("");

    if (filteredProducts.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;">該当する商品がありません</td></tr>';
    }
}

function showAppPage(userName) {
    navigateTo(PAGES.APP);
    if (userNameEl) {
        userNameEl.textContent = userName || "TTUU";
    }
    showProductListView();
}

function login(email, remember) {
    const userName = email.split("@")[0] || "TTUU";

    sessionStorage.setItem("loggedIn", "true");
    sessionStorage.setItem("userName", userName);

    if (remember) {
        localStorage.setItem("rememberEmail", email);
    } else {
        localStorage.removeItem("rememberEmail");
    }

    showAppPage(userName);
}

function logout() {
    sessionStorage.removeItem("loggedIn");
    sessionStorage.removeItem("userName");
    showLoginPage();
}

function handleNavClick(e) {
    const link = e.target.closest(".nav-to-login, .nav-to-register");
    if (!link) {
        return;
    }

    e.preventDefault();

    if (link.classList.contains("nav-to-register")) {
        showRegisterPage();
    } else if (link.classList.contains("nav-to-login")) {
        showLoginPage();
    }
}

function handleHashChange() {
    const hash = window.location.hash;

    if (hash === "#register") {
        showRegisterPage();
    } else if (hash === "#login") {
        showLoginPage();
    } else if (hash.indexOf("#purchase/") === 0 && sessionStorage.getItem("loggedIn") === "true") {
        const productId = hash.replace("#purchase/", "");
        navigateTo(PAGES.APP);
        if (userNameEl) {
            userNameEl.textContent = sessionStorage.getItem("userName") || "TTUU";
        }
        showPurchaseView(productId);
    } else if (hash.indexOf("#product/") === 0 && sessionStorage.getItem("loggedIn") === "true") {
        const productId = hash.replace("#product/", "");
        navigateTo(PAGES.APP);
        if (userNameEl) {
            userNameEl.textContent = sessionStorage.getItem("userName") || "TTUU";
        }
        showProductDetail(productId);
    } else if (hash.indexOf("#my-product/") === 0 && sessionStorage.getItem("loggedIn") === "true") {
        const productId = hash.replace("#my-product/", "");
        navigateTo(PAGES.APP);
        if (userNameEl) {
            userNameEl.textContent = sessionStorage.getItem("userName") || "TTUU";
        }
        showExhibitDetailView(productId);
    } else if (hash === "#mypage" && sessionStorage.getItem("loggedIn") === "true") {
        navigateTo(PAGES.APP);
        if (userNameEl) {
            userNameEl.textContent = sessionStorage.getItem("userName") || "TTUU";
        }
        showMyPageView();
    } else if (hash === "#account-edit" && sessionStorage.getItem("loggedIn") === "true") {
        navigateTo(PAGES.APP);
        if (userNameEl) {
            userNameEl.textContent = sessionStorage.getItem("userName") || "TTUU";
        }
        showAccountEditView();
    } else if (hash.indexOf("#edit/") === 0 && sessionStorage.getItem("loggedIn") === "true") {
        const productId = hash.replace("#edit/", "");
        navigateTo(PAGES.APP);
        if (userNameEl) {
            userNameEl.textContent = sessionStorage.getItem("userName") || "TTUU";
        }
        showProductEditView(productId);
    } else if (hash === "#contact" && sessionStorage.getItem("loggedIn") === "true") {
        navigateTo(PAGES.APP);
        if (userNameEl) {
            userNameEl.textContent = sessionStorage.getItem("userName") || "TTUU";
        }
        showContactView();
    } else if (hash === "#create" && sessionStorage.getItem("loggedIn") === "true") {
        navigateTo(PAGES.APP);
        if (userNameEl) {
            userNameEl.textContent = sessionStorage.getItem("userName") || "TTUU";
        }
        showProductCreateView();
    } else if (hash === "#app" && sessionStorage.getItem("loggedIn") === "true") {
        showAppPage(sessionStorage.getItem("userName"));
    }
}

if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = document.getElementById("email").value.trim();
        const remember = document.getElementById("remember").checked;

        if (!email) {
            return;
        }

        login(email, remember);
    });
}

if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const password = document.getElementById("register-password").value;
        const passwordConfirm = document.getElementById("password-confirm").value;

        if (password !== passwordConfirm) {
            alert("パスワードと確認用パスワードが一致しません。");
            return;
        }

        const email = document.getElementById("register-email").value.trim();
        document.getElementById("email").value = email;
        showLoginPage();
    });
}

if (logoutBtn) {
    logoutBtn.addEventListener("click", logout);
}

const productSearchForm = document.getElementById("product-search-form");
if (productSearchForm) {
    productSearchForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name = document.getElementById("search-name").value.trim();
        const minPriceVal = document.getElementById("search-min-price").value;
        const maxPriceVal = document.getElementById("search-max-price").value;

        renderProductList({
            name: name,
            minPrice: minPriceVal !== "" ? Number(minPriceVal) : null,
            maxPrice: maxPriceVal !== "" ? Number(maxPriceVal) : null,
        });
    });
}

if (btnFavorite) {
    btnFavorite.addEventListener("click", function () {
        if (currentProductId !== null) {
            toggleFavorite(currentProductId);
        }
    });
}

if (btnBackDetail) {
    btnBackDetail.addEventListener("click", showProductListView);
}

if (btnAddCart) {
    btnAddCart.addEventListener("click", function () {
        if (currentProductId !== null) {
            showPurchaseView(currentProductId);
        }
    });
}

if (btnBackPurchase) {
    btnBackPurchase.addEventListener("click", function () {
        if (currentProductId !== null) {
            showProductDetail(currentProductId);
        }
    });
}

if (btnOpenCreate) {
    btnOpenCreate.addEventListener("click", showProductCreateView);
}

if (btnOpenCreateFromMyPage) {
    btnOpenCreateFromMyPage.addEventListener("click", showProductCreateView);
}

if (btnAccountEdit) {
    btnAccountEdit.addEventListener("click", showAccountEditView);
}

if (btnBackCreate) {
    btnBackCreate.addEventListener("click", showProductListView);
}

if (btnBackAccountEdit) {
    btnBackAccountEdit.addEventListener("click", showMyPageView);
}

if (productCreateForm) {
    productCreateForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const formData = new FormData(productCreateForm);
        const productId = registerProduct(formData);
        productCreateForm.reset();
        alert("商品を登録しました。");
        showExhibitDetailView(productId);
    });
}

if (btnBackExhibit) {
    btnBackExhibit.addEventListener("click", showProductListView);
}

if (btnEditProduct) {
    btnEditProduct.addEventListener("click", function () {
        if (currentProductId === null) {
            return;
        }
        showProductEditView(currentProductId);
    });
}

if (btnDeleteProduct) {
    btnDeleteProduct.addEventListener("click", function () {
        if (currentProductId === null) {
            return;
        }
        const product = products.find(function (p) {
            return p.id === currentProductId;
        });
        if (!product) {
            return;
        }
        const isConfirmed = window.confirm("「" + product.name + "」を削除します。よろしいですか？");
        if (!isConfirmed) {
            return;
        }
        const productIndex = products.findIndex(function (p) {
            return p.id === currentProductId;
        });
        if (productIndex !== -1) {
            products.splice(productIndex, 1);
        }
        alert("商品を削除しました。");
        showProductListView();
    });
}

if (btnBackEdit) {
    btnBackEdit.addEventListener("click", function () {
        if (currentProductId === null) {
            showProductListView();
            return;
        }
        showExhibitDetailView(currentProductId);
    });
}

if (productEditForm) {
    productEditForm.addEventListener("submit", function (e) {
        e.preventDefault();

        if (currentProductId === null) {
            return;
        }

        const product = products.find(function (p) {
            return p.id === currentProductId;
        });
        if (!product) {
            return;
        }

        const formData = new FormData(productEditForm);
        product.name = formData.get("name").toString().trim();
        product.price = Number(formData.get("price"));
        product.description = formData.get("description").toString().trim();
        product.detailDescription = product.description;
        product.stock = Number(formData.get("stock"));

        alert("商品を更新しました。");
        showExhibitDetailView(product.id);
    });
}

if (btnBackContact) {
    btnBackContact.addEventListener("click", showProductListView);
}

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        alert("お問い合わせを送信しました。");
        contactForm.reset();
        showProductListView();
    });
}

if (accountEditForm) {
    accountEditForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const formData = new FormData(accountEditForm);
        accountProfile.userId = formData.get("userId").toString().trim();
        accountProfile.email = formData.get("email").toString().trim();
        accountProfile.name = formData.get("name").toString().trim();
        accountProfile.kana = formData.get("kana").toString().trim();

        if (userNameEl) {
            userNameEl.textContent = accountProfile.userId;
        }

        alert("アカウント情報を更新しました。");
        showMyPageView();
    });
}

if (btnPurchase) {
    btnPurchase.addEventListener("click", function () {
        const product = products.find(function (p) {
            return p.id === currentProductId;
        });
        if (!product || !purchaseQuantity) {
            return;
        }

        const quantity = Number(purchaseQuantity.value);
        if (quantity > product.stock) {
            alert("在庫が不足しています。残り：" + product.stock);
            return;
        }

        product.stock -= quantity;
        sales.push({
            id: sales.length + 1,
            productId: product.id,
            user: getLoggedInUser().toLowerCase(),
            quantity: quantity,
            createdAt: new Date().toISOString(),
        });
        alert(product.name + " を " + quantity + " 個購入しました！");
        showProductListView();
    });
}

if (purchaseQuantity) {
    purchaseQuantity.addEventListener("input", updatePurchaseAmount);
}

document.addEventListener("click", function (e) {
    const detailBtn = e.target.closest(".btn-detail");
    if (detailBtn) {
        const productId = detailBtn.getAttribute("data-id");
        showProductDetail(productId);
        return;
    }

    const myExhibitDetailBtn = e.target.closest(".btn-my-exhibit-detail");
    if (myExhibitDetailBtn) {
        const productId = myExhibitDetailBtn.getAttribute("data-id");
        showExhibitDetailView(productId);
        return;
    }

    const productsLink = e.target.closest(".nav-to-products");
    if (productsLink && sessionStorage.getItem("loggedIn") === "true") {
        e.preventDefault();
        showProductListView();
        return;
    }

    const myProductLink = e.target.closest(".nav-to-my-product");
    if (myProductLink && sessionStorage.getItem("loggedIn") === "true") {
        e.preventDefault();
        showMyPageView();
        return;
    }

    const contactLink = e.target.closest(".nav-to-contact");
    if (contactLink && sessionStorage.getItem("loggedIn") === "true") {
        e.preventDefault();
        showContactView();
        return;
    }

    handleNavClick(e);
});
window.addEventListener("hashchange", handleHashChange);

window.addEventListener("DOMContentLoaded", function () {
    const remembered = localStorage.getItem("rememberEmail");
    if (remembered) {
        document.getElementById("email").value = remembered;
        document.getElementById("remember").checked = true;
    }

    if (sessionStorage.getItem("loggedIn") === "true") {
        const userName = sessionStorage.getItem("userName");
        const hash = window.location.hash;
        navigateTo(PAGES.APP);
        if (userNameEl) {
            userNameEl.textContent = userName || "TTUU";
        }
        if (hash.indexOf("#purchase/") === 0) {
            showPurchaseView(hash.replace("#purchase/", ""));
        } else if (hash.indexOf("#product/") === 0) {
            showProductDetail(hash.replace("#product/", ""));
        } else if (hash.indexOf("#my-product/") === 0) {
            showExhibitDetailView(hash.replace("#my-product/", ""));
        } else if (hash === "#mypage") {
            showMyPageView();
        } else if (hash === "#account-edit") {
            showAccountEditView();
        } else if (hash.indexOf("#edit/") === 0) {
            showProductEditView(hash.replace("#edit/", ""));
        } else if (hash === "#contact") {
            showContactView();
        } else if (hash === "#create") {
            showProductCreateView();
        } else {
            showProductListView();
        }
        return;
    }

    if (window.location.hash === "#register") {
        showRegisterPage();
    } else {
        showLoginPage();
    }
});
