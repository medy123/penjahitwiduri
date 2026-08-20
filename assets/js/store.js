(function () {
  "use strict";

  var DATA = window.WiduriData || {};
  var PRODUCTS = DATA.PRODUCTS || [];
  var NAV = DATA.NAV || [];
  var SHIPPING = DATA.SHIPPING || { standard: 50000, express: 150000 };
  var FREE_SHIP_THRESHOLD = DATA.FREE_SHIP_THRESHOLD || 2000000;

  var CART_KEY = "widuri_cart";
  var ORDER_KEY = "widuri_last_order";

  function price(n) {
    return "Rp " + new Intl.NumberFormat("id-ID").format(n);
  }

  function byId(id) {
    return PRODUCTS.find(function (p) {
      return p.id === id;
    });
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function getCart() {
    try {
      var c = JSON.parse(localStorage.getItem(CART_KEY));
      return Array.isArray(c) ? c : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(c) {
    localStorage.setItem(CART_KEY, JSON.stringify(c));
    updateBadge();
  }

  function cartCount() {
    return getCart().reduce(function (s, i) {
      return s + (i.qty || 0);
    }, 0);
  }

  function cartSubtotal() {
    return getCart().reduce(function (s, i) {
      var p = byId(i.id);
      return s + (p ? p.price : 0) * (i.qty || 0);
    }, 0);
  }

  function addToCart(id, size) {
    var cart = getCart();
    var ex = cart.find(function (i) {
      return i.id === id && i.size === size;
    });
    if (ex) {
      ex.qty += 1;
    } else {
      cart.push({ id: id, size: size || "M", qty: 1 });
    }
    saveCart(cart);
    toast("Ditambahkan ke keranjang");
  }

  function updateQty(id, size, delta) {
    var cart = getCart();
    var ex = cart.find(function (i) {
      return i.id === id && i.size === size;
    });
    if (!ex) return;
    ex.qty += delta;
    if (ex.qty <= 0) {
      cart = cart.filter(function (i) {
        return !(i.id === id && i.size === size);
      });
    }
    saveCart(cart);
  }

  function removeItem(id, size) {
    var cart = getCart().filter(function (i) {
      return !(i.id === id && i.size === size);
    });
    saveCart(cart);
  }

  function clearCart() {
    localStorage.removeItem(CART_KEY);
    updateBadge();
  }

  function updateBadge() {
    var n = cartCount();
    document.querySelectorAll("[data-cart-count]").forEach(function (el) {
      el.textContent = n;
      el.style.display = n > 0 ? "flex" : "none";
    });
  }

  function shippingCost(method, subtotal) {
    if (subtotal >= FREE_SHIP_THRESHOLD) return 0;
    return SHIPPING[method] || SHIPPING.standard;
  }

  function toast(msg) {
    var el = document.createElement("div");
    el.className =
      "fixed bottom-6 left-1/2 -translate-x-1/2 bg-primary text-on-primary font-label-lg text-label-lg uppercase tracking-widest px-6 py-3 z-[100]";
    el.textContent = msg;
    document.body.appendChild(el);
    setTimeout(function () {
      el.style.transition = "opacity .4s";
      el.style.opacity = "0";
      setTimeout(function () {
        el.remove();
      }, 400);
    }, 1800);
  }

  function navLink(item, active) {
    var isActive = item.key === active;
    var cls =
      "font-label-lg text-label-lg uppercase transition-all " +
      (isActive
        ? "text-primary border-b border-primary pb-1"
        : "text-fossil hover:text-primary hover:text-taupe");
    return '<a href="' + item.href + '" class="' + cls + '">' + item.label + "</a>";
  }

  function headerHTML(active) {
    var desktop = NAV.map(function (n) {
      return navLink(n, active);
    }).join("");
    var mobile = NAV.map(function (n) {
      return navLink(n, active);
    }).join("");
    return (
      "" +
      '<header class="bg-background border-b border-outline-variant sticky top-0 z-50">' +
      '<div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-6 flex items-center justify-between gap-6">' +
      '<a href="index.html" class="font-display-lg text-headline-lg uppercase tracking-widest text-primary shrink-0">Penjahit Widuri</a>' +
      '<nav class="hidden lg:flex items-center gap-8">' +
      desktop +
      "</nav>" +
      '<div class="flex items-center gap-4 shrink-0">' +
      '<a href="keranjang-belanja.html" aria-label="Shopping Bag" class="text-primary hover:text-taupe transition-colors relative">' +
      '<span class="material-symbols-outlined">shopping_bag</span>' +
      '<span data-cart-count class="hidden absolute -top-2 -right-2 bg-primary text-on-primary text-[10px] min-w-[16px] h-4 px-1 rounded-full items-center justify-center">0</span>' +
      "</a>" +
      '<button id="menu-btn" class="lg:hidden text-primary" aria-label="Menu" aria-expanded="false" aria-controls="mobile-menu"><span class="material-symbols-outlined" id="menu-icon">menu</span></button>' +
      "</div>" +
      "</div>" +
      '<nav id="mobile-menu" class="hidden lg:hidden border-t border-outline-variant px-margin-mobile py-4 flex flex-col gap-4 font-label-lg text-label-lg uppercase">' +
      mobile +
      "</nav>" +
      "</header>"
    );
  }

  function footerHTML() {
    return (
      "" +
      '<footer class="bg-surface-container border-t border-outline-variant mt-auto">' +
      '<div class="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-section-gap grid grid-cols-1 md:grid-cols-4 gap-gutter-desktop">' +
      '<div class="flex flex-col gap-4">' +
      '<span class="font-display-lg text-headline-md text-primary uppercase tracking-widest">Penjahit Widuri</span>' +
      '<p class="font-body-md text-body-md text-secondary">© 2026 Penjahit Widuri. Bespoke Tailoring Bandung.</p>' +
      '<p class="font-body-md text-body-md text-fossil text-sm">Jl. Setiabudi No. 123, Bandung, Jawa Barat 40153</p>' +
      "</div>" +
      '<div class="flex flex-col gap-2 font-label-sm text-label-sm uppercase tracking-widest">' +
      '<span class="text-primary mb-1">Explore</span>' +
      '<a href="index.html" class="text-fossil hover:underline decoration-1 underline-offset-4 transition-all">Beranda</a>' +
      '<a href="new-arrivals.html" class="text-fossil hover:underline decoration-1 underline-offset-4 transition-all">New Arrivals</a>' +
      '<a href="koleksi-gaun.html" class="text-fossil hover:underline decoration-1 underline-offset-4 transition-all">Collections</a>' +
      "</div>" +
      '<div class="flex flex-col gap-2 font-label-sm text-label-sm uppercase tracking-widest">' +
      '<span class="text-primary mb-1">Layanan</span>' +
      '<a href="custom-tailoring.html" class="text-fossil hover:underline decoration-1 underline-offset-4 transition-all">Custom Tailoring</a>' +
      '<a href="panduan-ukuran.html" class="text-fossil hover:underline decoration-1 underline-offset-4 transition-all">Size Guide</a>' +
      '<a href="kontak-konsultasi.html" class="text-fossil hover:underline decoration-1 underline-offset-4 transition-all">Kontak &amp; Konsultasi</a>' +
      "</div>" +
      '<div class="flex flex-col gap-4">' +
      '<span class="font-label-sm text-label-sm text-primary uppercase tracking-widest">Newsletter</span>' +
      '<p class="font-body-md text-body-md text-fossil text-sm">Berlangganan untuk menerima update dan akses eksklusif.</p>' +
      '<form data-newsletter class="flex border-b border-outline-variant">' +
      '<input type="email" required placeholder="Email Anda" class="bg-transparent border-none outline-none w-full font-body-md text-body-md placeholder:text-fossil focus:ring-0 px-0 py-2"/>' +
      '<button type="submit" class="text-primary hover:text-taupe transition-colors px-2" aria-label="Subscribe"><span class="material-symbols-outlined" style="font-variation-settings:\'wght\' 300;">arrow_forward</span></button>' +
      "</form>" +
      "</div>" +
      "</div>" +
      "</footer>"
    );
  }

  function renderShell(active) {
    var h = document.getElementById("site-header");
    var f = document.getElementById("site-footer");
    if (h) h.innerHTML = headerHTML(active);
    if (f) f.innerHTML = footerHTML();
    var btn = document.getElementById("menu-btn");
    var menu = document.getElementById("mobile-menu");
    if (btn && menu) {
      btn.addEventListener("click", function () {
        var wasOpen = !menu.classList.contains("hidden");
        menu.classList.toggle("hidden");
        btn.setAttribute("aria-expanded", String(!wasOpen));
        var icon = document.getElementById("menu-icon");
        if (icon) icon.textContent = wasOpen ? "menu" : "close";
      });
    }
    var news = document.querySelector("[data-newsletter]");
    if (news) {
      news.addEventListener("submit", function (e) {
        e.preventDefault();
        news.reset();
        toast("Terima kasih, Anda berhasil berlangganan");
      });
    }
    updateBadge();
  }

  function productCard(p) {
    return (
      "" +
      '<div class="group cursor-pointer" data-product="' +
      esc(p.id) +
      '">' +
      '<div class="relative overflow-hidden bg-surface-container-low mb-4 aspect-[4/5]">' +
      '<img src="' +
      esc(p.image) +
      '" alt="' +
      esc(p.name) +
      '" loading="lazy" decoding="async" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"/>' +
      '<div class="absolute top-4 left-4 bg-sand text-on-secondary-fixed-variant px-3 py-1 font-label-sm text-label-sm uppercase tracking-widest shadow-sm">' +
      esc(p.tag) +
      "</div>" +
      '<button type="button" data-add-to-cart="' +
      esc(p.id) +
      '" aria-label="Tambah ke keranjang" class="absolute bottom-4 right-4 bg-surface/80 backdrop-blur-sm p-3 rounded-full opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 hover:bg-surface text-primary focus:outline-none">' +
      '<span class="material-symbols-outlined">shopping_bag</span></button>' +
      "</div>" +
      '<div class="flex flex-col text-left">' +
      '<div class="flex justify-between items-start mb-1">' +
      '<h3 class="font-label-lg text-label-lg uppercase text-primary">' +
      esc(p.name) +
      "</h3>" +
      '<span class="font-body-md text-body-md text-primary">' +
      price(p.price) +
      "</span>" +
      "</div>" +
      '<p class="font-body-md text-body-md text-fossil">' +
      esc(p.subtitle || p.description) +
      "</p>" +
      "</div>" +
      "</div>"
    );
  }

  function renderGrid(container, opts) {
    var el = typeof container === "string" ? document.querySelector(container) : container;
    if (!el) return;
    opts = opts || {};
    var items = PRODUCTS.slice();
    if (opts.tag) {
      if (opts.tag === "New Arrivals") {
        items = items.filter(function (p) {
          return p.tag === "New Arrivals" || p.tag === "New";
        });
      } else {
        items = items.filter(function (p) {
          return p.tag === opts.tag;
        });
      }
    }
    if (opts.category)
      items = items.filter(function (p) {
        return p.category === opts.category;
      });
    if (opts.limit) items = items.slice(0, opts.limit);
    el.innerHTML = items.map(productCard).join("");
    bindGridEvents(el);
    if (opts.count) {
      var countEl = document.querySelector(opts.count);
      if (countEl) countEl.textContent = items.length + " Produk";
    }
  }

  function initGridFromData(el) {
    renderGrid(el, {
      tag: el.getAttribute("data-grid-tag") || undefined,
      limit: parseInt(el.getAttribute("data-grid-limit"), 10) || undefined,
      count: el.getAttribute("data-grid-count") || undefined
    });
  }

  function bindGridEvents(container) {
    if (!container) return;
    container.addEventListener("click", function (e) {
      var addBtn = e.target.closest("[data-add-to-cart]");
      if (addBtn) {
        e.stopPropagation();
        addToCart(addBtn.getAttribute("data-add-to-cart"), "M");
        return;
      }
      var card = e.target.closest("[data-product]");
      if (card) location.href = "detail-produk.html?id=" + card.getAttribute("data-product");
    });
  }

  function initDetail() {
    var root = document.getElementById("product-main");
    if (!root) return;
    var params = new URLSearchParams(location.search);
    var p = byId(params.get("id")) || byId("aleena");
    if (!p) return;
    var selectedSize = "M";
    root.innerHTML =
      '<div class="w-full md:w-1/2 lg:w-3/5 flex flex-col gap-4">' +
      '<div class="w-full aspect-[4/5] bg-surface-container-low overflow-hidden">' +
      '<img src="' +
      esc(p.image) +
      '" alt="' +
      esc(p.name) +
      '" decoding="async" class="w-full h-full object-cover"/>' +
      "</div>" +
      "</div>" +
      '<div class="w-full md:w-1/2 lg:w-2/5 flex flex-col pt-8 md:pt-0">' +
      '<div class="mb-6">' +
      '<span class="inline-block bg-sand text-taupe font-label-sm text-label-sm uppercase px-3 py-1 mb-4">' +
      esc(p.tag) +
      "</span>" +
      '<h1 class="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-2">' +
      esc(p.name) +
      "</h1>" +
      '<p class="font-body-lg text-body-lg text-primary mb-6">' +
      price(p.price) +
      "</p>" +
      '<p class="font-body-md text-body-md text-fossil">' +
      esc(p.description || "") +
      "</p>" +
      "</div>" +
      '<div class="mb-8">' +
      '<p class="font-label-sm text-label-sm text-primary uppercase mb-3">Warna: <span class="font-body-md text-body-md text-fossil normal-case ml-2">' +
      esc(p.color) +
      "</span></p>" +
      "</div>" +
      '<div class="mb-10">' +
      '<div class="flex justify-between items-center mb-3">' +
      '<p class="font-label-sm text-label-sm text-primary uppercase">Ukuran</p>' +
      '<a href="panduan-ukuran.html" class="font-label-sm text-label-sm text-fossil underline underline-offset-4 hover:text-primary transition-colors">Size Guide</a>' +
      "</div>" +
      '<div class="grid grid-cols-3 sm:grid-cols-6 gap-2" data-sizes>' +
      ["XS", "S", "M", "L", "XL", "2XL"]
        .map(function (s) {
          var on =
            s === "M"
              ? "border border-primary text-primary bg-surface-container-low"
              : "border border-outline-variant text-fossil hover:border-primary hover:text-primary transition-all";
          return (
            '<button type="button" data-size="' +
            s +
            '" class="font-label-lg text-label-lg uppercase py-3 ' +
            on +
            '">' +
            s +
            "</button>"
          );
        })
        .join("") +
      "</div>" +
      "</div>" +
      '<button id="add-to-cart" class="w-full bg-primary text-on-primary font-label-lg text-label-lg uppercase py-4 mb-10 hover:bg-inverse-surface transition-colors flex justify-center items-center gap-2">' +
      '<span class="material-symbols-outlined text-[20px]">shopping_bag</span><span>Add to Cart</span>' +
      "</button>" +
      '<div class="border-t border-outline-variant">' +
      '<div class="border-b border-outline-variant py-5"><p class="font-label-lg text-label-lg uppercase text-primary">Details &amp; Features</p><p class="font-body-md text-body-md text-fossil mt-2 pt-2 border-t border-outline-variant">Bahan premium dengan jahitan presisi artisan. Warna: ' +
      p.color +
      ". Kategori: " +
      (p.category === "gown" ? "Gaun" : p.category === "abaya" ? "Abaya" : "Bespoke") +
      ".</p></div>" +
      '<div class="border-b border-outline-variant py-5"><p class="font-label-lg text-label-lg uppercase text-primary">Material &amp; Perawatan</p><p class="font-body-md text-body-md text-fossil mt-2 pt-2 border-t border-outline-variant">Dry clean disarankan. Setrika dengan suhu rendah dan simpan di tempat yang kering.</p></div>' +
      '<div class="border-b border-outline-variant py-5"><p class="font-label-lg text-label-lg uppercase text-primary">Pengiriman &amp; Pembayaran</p><p class="font-body-md text-body-md text-fossil mt-2 pt-2 border-t border-outline-variant">Gratis ongkir untuk pembelian di atas Rp 2.000.000. Pembayaran via transfer bank atau kartu kredit.</p></div>' +
      "</div>" +
      "</div>";

    var sizeWrap = root.querySelector("[data-sizes]");
    sizeWrap.addEventListener("click", function (e) {
      var b = e.target.closest("[data-size]");
      if (!b) return;
      selectedSize = b.getAttribute("data-size");
      sizeWrap.querySelectorAll("[data-size]").forEach(function (x) {
        x.className =
          "font-label-lg text-label-lg uppercase py-3 border " +
          (x === b
            ? "border-primary text-primary bg-surface-container-low"
            : "border-outline-variant text-fossil hover:border-primary hover:text-primary transition-all");
      });
    });
    root.querySelector("#add-to-cart").addEventListener("click", function () {
      addToCart(p.id, selectedSize);
    });

    var bc = document.getElementById("breadcrumb-name");
    if (bc) bc.textContent = p.name;
    document.title = p.name + " - Penjahit Widuri";
  }

  function initCart() {
    var root = document.getElementById("cart-root");
    if (!root) return;
    var cart = getCart();
    if (cart.length === 0) {
      root.innerHTML =
        '<div class="py-16 text-center">' +
        '<span class="material-symbols-outlined text-6xl text-surface-variant mb-6 block">shopping_bag</span>' +
        '<h2 class="font-headline-md text-headline-md text-primary mb-4">Keranjang Anda kosong</h2>' +
        '<p class="font-body-md text-body-md text-fossil mb-8">Mulai eksplorasi koleksi bespoke kami.</p>' +
        '<a href="koleksi-gaun.html" class="inline-block bg-primary text-on-primary font-label-lg text-label-lg uppercase px-8 py-4 hover:bg-taupe transition-colors">Mulai Belanja</a>' +
        "</div>";
      return;
    }
    var itemsHtml = cart
      .map(function (i) {
        var p = byId(i.id);
        if (!p) return "";
        return (
          "" +
          '<div class="flex flex-col sm:flex-row border-b border-sand pb-8 gap-6" data-cart-item="' +
          esc(p.id) +
          '" data-size="' +
          esc(i.size) +
          '">' +
          '<a href="detail-produk.html?id=' +
          esc(p.id) +
          '" class="w-full sm:w-48 h-64 flex-shrink-0 bg-surface-container-low relative overflow-hidden">' +
          '<img class="w-full h-full object-cover" loading="lazy" decoding="async" src="' +
          esc(p.image) +
          '" alt="' +
          esc(p.name) +
          '"/></a>' +
          '<div class="flex flex-col flex-grow justify-between py-2">' +
          '<div class="flex justify-between items-start gap-4">' +
          "<div>" +
          '<a href="detail-produk.html?id=' +
          esc(p.id) +
          '" class="font-label-lg text-label-lg text-primary uppercase mb-2 block hover:text-taupe transition-colors">' +
          esc(p.name) +
          "</a>" +
          '<p class="font-body-md text-body-md text-fossil mb-4">Warna: ' +
          esc(p.color) +
          " | Ukuran: " +
          esc(i.size) +
          "</p>" +
          '<div class="inline-block px-2 py-1 bg-sand text-taupe font-label-sm text-label-sm uppercase tracking-wider">' +
          esc(p.tag) +
          "</div>" +
          "</div>" +
          '<button type="button" data-remove="' +
          esc(p.id) +
          '" aria-label="Hapus item" class="text-fossil hover:text-primary transition-colors">' +
          '<span class="material-symbols-outlined">close</span></button>' +
          "</div>" +
          '<div class="flex justify-between items-end mt-4 sm:mt-0">' +
          '<div class="flex items-center border border-taupe">' +
          '<button type="button" data-qty="-1" class="px-3 py-1 text-primary hover:bg-surface-variant transition-colors">-</button>' +
          '<span class="px-4 py-1 font-body-md text-body-md text-primary">' +
          i.qty +
          "</span>" +
          '<button type="button" data-qty="1" class="px-3 py-1 text-primary hover:bg-surface-variant transition-colors">+</button>' +
          "</div>" +
          '<span class="font-body-md text-body-md text-primary tracking-wide">' +
          price(p.price * i.qty) +
          "</span>" +
          "</div>" +
          "</div>" +
          "</div>"
        );
      })
      .join("");

    var subtotal = cartSubtotal();
    var shipping = shippingCost("standard", subtotal);
    var total = subtotal + shipping;
    root.innerHTML =
      '<div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter-desktop">' +
      '<div class="lg:col-span-8 flex flex-col space-y-8">' +
      itemsHtml +
      "</div>" +
      '<div class="lg:col-span-4">' +
      '<div class="bg-surface p-8 sticky top-32">' +
      '<h2 class="font-headline-md text-headline-md text-primary mb-8 border-b border-sand pb-4">Ringkasan Pesanan</h2>' +
      '<div class="space-y-4 mb-8 font-body-md text-body-md">' +
      '<div class="flex justify-between text-primary"><span>Subtotal</span><span>' +
      price(subtotal) +
      "</span></div>" +
      '<div class="flex justify-between text-fossil"><span>Pengiriman</span><span>' +
      (shipping === 0 ? "Gratis" : price(shipping)) +
      "</span></div>" +
      '<div class="flex justify-between text-fossil"><span>Pajak</span><span>Termasuk</span></div>' +
      "</div>" +
      '<div class="flex justify-between font-label-lg text-label-lg text-primary uppercase tracking-widest border-t border-sand pt-6 mb-8"><span>Total</span><span>' +
      price(total) +
      "</span></div>" +
      '<a href="checkout.html" class="w-full block text-center bg-primary text-on-primary font-label-lg text-label-lg uppercase tracking-widest py-4 hover:bg-taupe transition-colors">Lanjut ke Checkout</a>' +
      '<div class="mt-6 text-center"><p class="font-label-sm text-label-sm text-fossil tracking-widest uppercase flex items-center justify-center gap-2"><span class="material-symbols-outlined text-[16px]">lock</span>Pembayaran &amp; Data Terlindungi</p></div>' +
      "</div>" +
      "</div>" +
      "</div>";

    root.addEventListener("click", function (e) {
      var itemEl = e.target.closest("[data-cart-item]");
      if (!itemEl) return;
      var id = itemEl.getAttribute("data-cart-item");
      var size = itemEl.getAttribute("data-size");
      var qtyBtn = e.target.closest("[data-qty]");
      var rm = e.target.closest("[data-remove]");
      if (qtyBtn) updateQty(id, size, parseInt(qtyBtn.getAttribute("data-qty"), 10));
      else if (rm) removeItem(id, size);
      initCart();
    });
  }

  function initCheckout() {
    var root = document.getElementById("checkout-root");
    if (!root) return;
    var cart = getCart();
    if (cart.length === 0) {
      root.innerHTML =
        '<div class="py-16 text-center">' +
        '<span class="material-symbols-outlined text-6xl text-surface-variant mb-6 block">shopping_bag</span>' +
        '<h2 class="font-headline-md text-headline-md text-primary mb-4">Keranjang Anda kosong</h2>' +
        '<a href="koleksi-gaun.html" class="inline-block bg-primary text-on-primary font-label-lg text-label-lg uppercase px-8 py-4 hover:bg-taupe transition-colors">Mulai Belanja</a>' +
        "</div>";
      return;
    }
    var itemsHtml = cart
      .map(function (i) {
        var p = byId(i.id);
        if (!p) return "";
        return (
          "" +
          '<div class="flex gap-4">' +
          '<div class="w-24 h-32 flex-shrink-0 bg-surface-dim relative">' +
          '<img class="w-full h-full object-cover" loading="lazy" decoding="async" src="' +
          esc(p.image) +
          '" alt="' +
          esc(p.name) +
          '"/>' +
          '<div class="absolute -top-2 -right-2 bg-sand text-taupe font-label-sm text-label-sm w-6 h-6 flex items-center justify-center rounded-full">' +
          i.qty +
          "</div>" +
          "</div>" +
          '<div class="flex-grow flex flex-col justify-between py-1">' +
          '<div><h3 class="font-label-lg text-label-lg text-primary uppercase">' +
          esc(p.name) +
          "</h3>" +
          '<p class="font-body-md text-body-md text-fossil mt-1">Ukuran: ' +
          esc(i.size) +
          "</p></div>" +
          '<p class="font-body-md text-body-md text-primary">' +
          price(p.price * i.qty) +
          "</p>" +
          "</div>" +
          "</div>"
        );
      })
      .join("");
    var itemsEl = document.getElementById("checkout-items");
    if (itemsEl) itemsEl.innerHTML = itemsHtml;
  }

  function updateCheckoutTotals() {
    var el = document.getElementById("checkout-totals");
    if (!el) return;
    var methodEl = document.querySelector('input[name="shippingMethod"]:checked');
    var method = methodEl ? methodEl.value : "standard";
    var subtotal = cartSubtotal();
    var ship = shippingCost(method, subtotal);
    var total = subtotal + ship;
    el.querySelector("[data-subtotal]").textContent = price(subtotal);
    el.querySelector("[data-shipping]").textContent = ship === 0 ? "Gratis" : price(ship);
    el.querySelector("[data-total]").textContent = price(total);
    document.querySelectorAll("[data-ship-cost]").forEach(function (label) {
      var m = label.getAttribute("data-ship-cost");
      var c = shippingCost(m, subtotal);
      label.textContent = c === 0 ? "Gratis" : price(c);
    });
  }

  function makeOrderNumber() {
    var n;
    if (window.crypto && window.crypto.getRandomValues) {
      var buf = new Uint32Array(1);
      window.crypto.getRandomValues(buf);
      n = (buf[0] % 900000) + 100000;
    } else {
      n = Math.floor(100000 + Math.random() * 900000);
    }
    return "WID-" + n;
  }

  function sendOrderToWhatsApp(order) {
    var shipLabel =
      order.shippingMethod === "express" ? "Express Artisan Courier" : "Standard Delivery";
    var payLabel =
      order.paymentMethod === "creditCard"
        ? "Kartu Kredit"
        : order.paymentMethod === "whatsapp"
          ? "Konfirmasi via WhatsApp"
          : "Transfer Bank";
    var lines = [
      "*PESANAN BARU - Penjahit Widuri*",
      "Nomor Referensi: #" + order.number,
      "Tanggal: " + new Date(order.date).toLocaleString("id-ID"),
      "",
      "*Item:*"
    ];
    (order.items || []).forEach(function (i) {
      var p = byId(i.id);
      if (!p) return;
      lines.push(
        "- " + p.name + " (" + i.size + ") x" + i.qty + " - " + price(p.price * i.qty)
      );
    });
    lines.push(
      "",
      "*Ringkasan:*",
      "Subtotal: " + price(order.subtotal),
      "Pengiriman: " + shipLabel + " (" + (order.shipping === 0 ? "Gratis" : price(order.shipping)) + ")",
      "Pembayaran: " + payLabel,
      "Total: " + price(order.total),
      "",
      "*Pengiriman:*",
      "Nama: " + order.name,
      "Alamat: " + order.address,
      "Kota: " + order.city
    );
    window.open(
      "https://wa.me/" + DATA.CONTACT_WHATSAPP + "?text=" + encodeURIComponent(lines.join("\n")),
      "_blank",
      "noopener"
    );
  }

  function placeOrder() {
    var form = document.getElementById("checkout-form");
    if (!form) return;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    var methodEl = document.querySelector('input[name="shippingMethod"]:checked');
    var method = methodEl ? methodEl.value : "standard";
    var paymentEl = document.querySelector('input[name="paymentMethod"]:checked');
    var subtotal = cartSubtotal();
    var ship = shippingCost(method, subtotal);
    var order = {
      number: makeOrderNumber(),
      items: getCart(),
      subtotal: subtotal,
      shipping: ship,
      total: subtotal + ship,
      shippingMethod: method,
      paymentMethod: paymentEl ? paymentEl.value : "bankTransfer",
      name:
        (form.elements.firstName ? form.elements.firstName.value : "") +
        " " +
        (form.elements.lastName ? form.elements.lastName.value : ""),
      address: form.elements.address ? form.elements.address.value : "",
      city: form.elements.city ? form.elements.city.value : "",
      date: new Date().toISOString()
    };
    localStorage.setItem(ORDER_KEY, JSON.stringify(order));
    sendOrderToWhatsApp(order);
    clearCart();
    location.href = "konfirmasi-pesanan.html";
  }

  function initConfirmation() {
    var root =
      document.getElementById("confirmation-content") ||
      document.getElementById("confirmation-root");
    if (!root) return;
    var order;
    try {
      order = JSON.parse(localStorage.getItem(ORDER_KEY));
    } catch (e) {
      order = null;
    }
    if (!order) {
      root.innerHTML =
        '<div class="py-16 text-center">' +
        '<h2 class="font-headline-md text-headline-md text-primary mb-4">Belum ada pesanan</h2>' +
        '<a href="koleksi-gaun.html" class="inline-block bg-primary text-on-primary font-label-lg text-label-lg uppercase px-8 py-4 hover:bg-taupe transition-colors">Mulai Belanja</a>' +
        "</div>";
      return;
    }
    var itemsHtml = (order.items || [])
      .map(function (i) {
        var p = byId(i.id);
        if (!p) return "";
        return (
          '<div class="flex justify-between items-center py-4 border-b border-surface-variant">' +
          '<div><p class="font-label-lg text-label-lg text-primary">' +
          esc(p.name) +
          "</p>" +
          '<p class="font-body-md text-body-md text-fossil">Ukuran: ' +
          esc(i.size) +
          " × " +
          i.qty +
          "</p></div>" +
          '<p class="font-label-lg text-label-lg text-primary">' +
          price(p.price * i.qty) +
          "</p></div>"
        );
      })
      .join("");
    var shipLabel =
      order.shippingMethod === "express" ? "Express Artisan Courier" : "Standard Delivery";
    var payLabel =
      order.paymentMethod === "creditCard"
        ? "Kartu Kredit"
        : order.paymentMethod === "whatsapp"
          ? "Konfirmasi via WhatsApp"
          : "Transfer Bank";
    root.innerHTML =
      "" +
      '<header class="space-y-6">' +
      '<span class="material-symbols-outlined text-4xl text-secondary">done_all</span>' +
      '<h1 class="font-display-lg text-display-lg text-primary">Terima kasih atas pesanan Anda</h1>' +
      '<p class="font-body-lg text-body-lg text-fossil">Pesanan Anda telah kami terima dengan nomor referensi <span class="font-label-lg text-label-lg text-primary">#' +
      esc(order.number) +
      "</span>. Kami sangat menghargai kepercayaan Anda pada karya artisanal kami.</p>" +
      "</header>" +
      '<section class="space-y-2">' +
      '<h2 class="font-headline-md text-headline-md text-primary border-b border-sand pb-4 mb-4">Ringkasan Pesanan</h2>' +
      itemsHtml +
      '<div class="flex justify-between items-center py-2 font-body-md text-body-md text-fossil"><span>Pengiriman</span><span>' +
      shipLabel +
      "</span></div>" +
      '<div class="flex justify-between items-center py-2 font-body-md text-body-md text-fossil"><span>Pembayaran</span><span>' +
      payLabel +
      "</span></div>" +
      '<div class="flex justify-between items-center py-4 font-label-lg text-label-lg text-primary"><span>Total</span><span>' +
      price(order.total || 0) +
      "</span></div>" +
      "</section>" +
      '<section class="bg-surface-container-low p-8 space-y-4 rounded-sm">' +
      '<h3 class="font-label-lg text-label-lg text-primary uppercase tracking-widest">Langkah Selanjutnya</h3>' +
      '<p class="font-body-md text-body-md text-fossil">Seorang artisan ahli kami akan menghubungi Anda dalam waktu 24 jam untuk mengatur sesi konsultasi dan pengukuran fitting, baik di studio kami atau melalui layanan kunjungan eksklusif.</p>' +
      "</section>" +
      '<div class="pt-8"><a href="index.html" class="inline-block bg-primary text-on-primary font-label-lg text-label-lg px-8 py-4 hover:bg-inverse-surface transition-colors duration-300">Kembali ke Beranda</a></div>';
  }

  function initContact() {
    var form = document.getElementById("contact-form");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var f = form.elements;
      var name = (f.name && f.name.value ? f.name.value : "").trim();
      var email = (f.email && f.email.value ? f.email.value : "").trim();
      var subjectEl = f.subject;
      var subject =
        subjectEl && subjectEl.selectedOptions && subjectEl.selectedOptions[0]
          ? subjectEl.selectedOptions[0].textContent.trim()
          : "";
      var message = (f.message && f.message.value ? f.message.value : "").trim();
      var text = [
        "Halo Penjahit Widuri,",
        "Saya ingin mengajukan janji temu.",
        "",
        "Nama: " + name,
        "Email: " + email,
        "Jenis Pertanyaan: " + subject,
        "",
        "Pesan: " + message
      ].join("\n");
      window.open(
        "https://wa.me/" + DATA.CONTACT_WHATSAPP + "?text=" + encodeURIComponent(text),
        "_blank",
        "noopener"
      );
      form.reset();
      toast("Mengalihkan ke WhatsApp...");
    });
  }

  function initCommon(active) {
    renderShell(active);
    bindGridEvents(document);
    document.querySelectorAll("[data-grid]").forEach(initGridFromData);
    if (document.getElementById("product-main")) initDetail();
    if (document.getElementById("cart-root")) initCart();
    if (document.getElementById("checkout-root")) initCheckout();
    if (document.getElementById("checkout-totals")) {
      updateCheckoutTotals();
      var radios = document.querySelectorAll('input[name="shippingMethod"]');
      radios.forEach(function (r) {
        r.addEventListener("change", updateCheckoutTotals);
      });
    }
    var orderBtn = document.getElementById("place-order");
    if (orderBtn) orderBtn.addEventListener("click", placeOrder);
    if (document.getElementById("confirmation-root")) initConfirmation();
    initContact();
  }

  function boot() {
    var act = document.body.getAttribute("data-page") || "";
    initCommon(act);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  window.Widuri = {
    PRODUCTS: PRODUCTS,
    NAV: NAV,
    getCart: getCart,
    addToCart: addToCart,
    updateQty: updateQty,
    removeItem: removeItem,
    clearCart: clearCart,
    cartCount: cartCount,
    cartSubtotal: cartSubtotal,
    price: price,
    toast: toast,
    productCard: productCard,
    renderGrid: renderGrid,
    byId: byId,
    shippingCost: shippingCost,
    FREE_SHIP_THRESHOLD: FREE_SHIP_THRESHOLD,
    SHIPPING: SHIPPING
  };
})();
