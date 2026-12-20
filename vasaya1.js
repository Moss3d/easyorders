/* ==========================================================
 * ملف الأكواد الموحد للمتجر (store.js)
 * منظم ومُصفّى بدون تعارضات — جاهز للاستضافة على GitHub
 * ========================================================== */

/* أدوات مساعدة: لا تعدل فيها */
function vsCss(css) {
  var s = document.createElement('style');
  s.setAttribute('data-vs', '');
  s.textContent = css;
  (document.head || document.documentElement).appendChild(s);
}
function vsReady(fn) {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
  else fn();
}

/* ==========================================================
 * 1) الخط العام للمتجر (Noto Sans Arabic)
 * ========================================================== */
vsCss(String.raw`
  @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@300;400;500;600;700;800&display=swap');

  :root {
    --font-family: 'Noto Sans Arabic', sans-serif !important;
    --font-body: 'Noto Sans Arabic', sans-serif !important;
    --font-heading: 'Noto Sans Arabic', sans-serif !important;
    --ps-ff-primary: 'Noto Sans Arabic', sans-serif !important;
    --ps-ff-ui: 'Noto Sans Arabic', sans-serif !important;
  }

  *,
  *::before,
  *::after {
    font-family: 'Noto Sans Arabic', sans-serif !important;
  }
`);

/* ==========================================================
 * 2) تحسينات الأداء ومنع وميض الأسعار والتقييمات قبل التعديل
 * ========================================================== */
vsCss(String.raw`
  .animate-slideIn,
  .animate-zoom-fade,
  .ab-reveal {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }

  @media (hover: none) {
    .ab-pgrid-img-hover { display: none !important; }
  }

  body.is-home main { min-height: 2000px; }
  @media (min-width: 768px) {
    body.is-home main { min-height: 1400px; }
  }

  .ab-footer {
    content-visibility: auto;
    contain-intrinsic-size: auto 400px;
  }

  /* إخفاء الأسعار القديمة والخصم والتقييم لحظياً حتى اكتمال الزيادة البرمجية */
  .ab-pd-price-old:not([data-mod]),
  .ab-price-old:not([data-mod]),
  .min_value_carousel .swiper-slide .line-through:not([data-mod]),
  .ab-pd-discount-badge:not([data-mod]),
  .ab-sale-badge:not([data-mod]) {
    opacity: 0 !important;
  }

  .ab-pd-reviews-count:not([data-rev-mod]) {
    opacity: 0 !important;
  }
`);

/* ==========================================================
 * 3) الهيدر وشريط الإعلانات المتحرك + السلة + الإخفاء مع السكرول
 * ========================================================== */
vsCss(String.raw`
  /* شريط الإعلانات العلوي */
  .ab-announce {
    background: #235c2a !important;
    min-height: 34px !important;
    height: 34px !important;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08) !important;
  }
  .ab-ann-slide {
    font-size: 11.5px !important;
    font-weight: 600 !important;
    color: #f8fafc !important;
    line-height: 34px !important;
    letter-spacing: -.2px;
  }
  @media (max-width: 768px) {
    .ab-announce-side { display: none !important; }
    .ab-announce-center { width: 100% !important; text-align: center !important; }
  }

  /* الشريط المتحرك (Marquee) */
  .ab-ann-simple {
    width: 100%;
    min-width: 0;
    overflow: hidden;
    direction: ltr;
  }
  .ab-ann-simple .vs-marquee-track {
    display: flex;
    align-items: center;
    width: max-content;
    direction: ltr;
    animation: vsAnnLTR 24s linear infinite;
    will-change: transform;
  }
  .ab-ann-simple .vs-marquee-group {
    display: flex;
    align-items: center;
    flex-shrink: 0;
  }
  .ab-ann-simple .vs-marquee-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    direction: rtl;
    white-space: nowrap;
    flex-shrink: 0;
    padding: 0 22px;
    font-weight: 700;
    font-size: 13.5px;
    line-height: 1.6;
  }
  .ab-ann-simple .vs-marquee-item b {
    color: #c6f27a;
    font-weight: 800;
    background: linear-gradient(110deg, #c6f27a 30%, #fff 50%, #c6f27a 70%);
    background-size: 200% 100%;
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: vsAnnShine 2.8s linear infinite;
  }
  @keyframes vsAnnLTR {
    0% { transform: translateX(-50%); }
    100% { transform: translateX(0%); }
  }
  @keyframes vsAnnShine {
    0% { background-position: 200% 0; }
    100% { background-position: -200% 0; }
  }
  @media (max-width: 640px) {
    .ab-ann-simple .vs-marquee-item {
      font-size: 12.5px;
      padding: 0 16px;
    }
  }

  /* الهيدر الرئيسي وتوسيط اللوجو */
  .ab-header-row--main { position: relative; }
  .header-col-left .ab-logo {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    margin: 0 !important;
    z-index: 10;
  }
  .ab-header {
    background: #ffffff !important;
    border-bottom: 1px solid #f1f5f9 !important;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02) !important;
    padding: 6px 0 !important;
    min-height: auto !important;
    height: auto !important;
  }
  .ab-header-inner { padding: 4px 14px !important; }
  .ab-logo img {
    filter: none !important;
    max-height: 32px !important;
    width: auto !important;
  }

  /* إخفاء الهيدر مع السكرول */
  .ab-announce,
  #eo-header {
    transition: transform .35s cubic-bezier(.22, .61, .36, 1);
    will-change: transform;
  }
  html.ab-hdr-hidden .ab-announce,
  html.ab-hdr-hidden #eo-header {
    transform: translateY(calc(-1 * var(--ab-hdr-total, 200px))) !important;
  }
  @media (prefers-reduced-motion: reduce) {
    .ab-announce, #eo-header { transition: none; }
  }

  /* أيقونات القائمة والسلة */
  .ab-hamburger,
  .ab-icon-btn,
  .cart-btn {
    background: transparent !important;
    border: none !important;
    color: #0f172a !important;
    filter: none !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    padding: 4px !important;
    box-shadow: none !important;
  }
  .cart-btn::before,
  .cart-btn::after {
    background-color: #0f172a !important;
    color: #0f172a !important;
    filter: brightness(0) !important;
    opacity: 1 !important;
  }
  .ab-hamburger svg,
  .cart-btn svg {
    color: #0f172a !important;
    stroke: #0f172a !important;
    fill: none !important;
    filter: none !important;
  }
  .cart-btn #header-cart-count,
  .cart-btn .ab-cart-count,
  .ab-cart-count {
    filter: none !important;
    background-color: #dc2626 !important;
    color: #ffffff !important;
    opacity: 1 !important;
    font-size: 10px !important;
    font-weight: 800 !important;
    min-width: 17px !important;
    height: 17px !important;
    border-radius: 9999px !important;
    top: -2px !important;
    right: -2px !important;
    border: 2px solid #ffffff !important;
  }

  /* شريط روابط الأقسام في الهيدر */
  .ab-header-row--nav {
    display: flex !important;
    width: 100% !important;
    padding: 6px 0 2px 0 !important;
    margin: 4px 0 0 0 !important;
    border-top: 1px solid #f8fafc !important;
    overflow: hidden !important;
  }
  .ab-nav {
    display: flex !important;
    direction: rtl !important;
    text-align: right !important;
    justify-content: flex-start !important;
    align-items: center !important;
    gap: 6px !important;
    overflow-x: auto !important;
    scroll-behavior: smooth !important;
    -webkit-overflow-scrolling: touch !important;
    scrollbar-width: none !important;
    padding: 2px 14px 4px 14px !important;
    width: 100% !important;
    box-sizing: border-box !important;
  }
  .ab-nav::-webkit-scrollbar { display: none; }
  .ab-nav a {
    font-size: 12px !important;
    font-weight: 600 !important;
    color: #475569 !important;
    text-decoration: none !important;
    padding: 4px 8px !important;
    white-space: nowrap !important;
    flex-shrink: 0 !important;
    border-radius: 6px !important;
    transition: all 0.2s ease !important;
  }
  .ab-nav a:hover {
    color: #0f172a !important;
    background-color: #f1f5f9 !important;
  }
  .ab-nav a[href*="discounts"] {
    color: #dc2626 !important;
    font-weight: 700 !important;
  }
`);

/* ==========================================================
 * 4) الرئيسية: قسم الفئات الدائرية (Category Cards)
 * ========================================================== */
vsCss(String.raw`
  .content_container,
  .home_section_container,
  .home_section_container .grid,
  .category_card {
    background: transparent !important;
    background-color: transparent !important;
    box-shadow: none !important;
  }

  .home_section_container.css-1l8toz0 {
    padding-top: 0 !important;
    margin-top: 0 !important;
    gap: 12px !important;
  }

  .home_section_container .grid {
    display: grid !important;
    justify-items: center !important;
    column-gap: 16px !important;
    row-gap: 28px !important;
  }
  @media (min-width: 768px) {
    .home_section_container .grid {
      column-gap: 24px !important;
      row-gap: 36px !important;
    }
  }
  .home_section_container .grid > div {
    min-width: 0 !important;
    width: 100% !important;
  }

  .category_card {
    width: 100% !important;
    margin: 0 !important;
    padding: 0 !important;
  }
  .category_card > div:first-child {
    width: 100% !important;
    margin-bottom: 12px !important;
  }
  .category_card .rounded-full {
    width: 100% !important;
    max-width: 207px !important;
    height: auto !important;
    aspect-ratio: 1 / 1 !important;
    margin: 0 auto !important;
    padding: 0 !important;
    overflow: hidden !important;
    border-radius: 50% !important;
    box-sizing: border-box !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
  }
  .category_card .category_card_img,
  .category_card img.category_card_img {
    width: 100% !important;
    height: 100% !important;
    margin: 0 !important;
    padding: 0 !important;
    inset: 0 !important;
    object-fit: cover !important;
    object-position: center !important;
    border-radius: 50% !important;
    display: block !important;
  }
  .category_card_name {
    font-size: 0.9rem !important;
    line-height: 1.4 !important;
    margin: 0 auto !important;
  }
  @media (min-width: 768px) {
    .category_card_name { font-size: 1.1rem !important; }
  }
`);

/* ==========================================================
 * 5) كروت المنتجات: زر السلة السريع الزجاجي
 * ========================================================== */
vsCss(String.raw`
  .ab-pgrid-media { position: relative; }

  .vs-cart-btn {
    position: absolute;
    left: 10px;
    bottom: 10px;
    z-index: 2;
    width: 36px;
    height: 36px;
    padding: 0;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    background: rgba(255, 255, 255, .55);
    color: #225C2A;
    border: 1px solid rgba(255, 255, 255, .75);
    -webkit-backdrop-filter: blur(10px) saturate(1.4);
    backdrop-filter: blur(10px) saturate(1.4);
    box-shadow: 0 4px 14px rgba(34, 92, 42, .18), inset 0 1px 0 rgba(255, 255, 255, .7);
    transition: transform .2s ease, background .2s ease;
  }
  .vs-cart-btn:hover {
    background: rgba(255, 255, 255, .8);
    transform: scale(1.06);
  }
  .vs-cart-btn:active { transform: scale(.94); }
  .vs-cart-btn svg {
    width: 18px;
    height: 18px;
    pointer-events: none;
  }
  .vs-cart-btn.is-busy {
    opacity: .6;
    pointer-events: none;
  }
  .vs-cart-btn.is-done {
    background: rgba(236, 251, 213, .85);
    color: #225C2A;
    pointer-events: none;
  }
`);

/* ==========================================================
 * 6) صفحة المنتج: الاسم، الأزرار، الشارات، الوصف، التقييمات، المخزون
 * ========================================================== */
vsCss(String.raw`
  .ab-pd-name { line-height: 1.3 !important; }

  .checkout_btn,
  .add_to_cart_btn,
  .quantity_btn_container {
    border-radius: 12px !important;
  }

  /* مسار التنقل */
  .ab-breadcrumbs-list,
  .ab-breadcrumbs-item,
  .ab-breadcrumbs-item a,
  .ab-breadcrumbs-sep {
    font-size: 12px !important;
    color: #777 !important;
  }

  /* الشارات المخصصة (تغليف ضد الكسر + الشارة الذكية) */
  .custom-badges-wrap {
    display: inline-flex !important;
    align-items: center !important;
    gap: 6px !important;
    margin-bottom: 8px !important;
    vertical-align: middle !important;
  }
  .ab-pd-discount-badge.badge-safe-pack {
    background-color: #15803d !important;
    color: #ffffff !important;
    opacity: 1 !important;
    visibility: visible !important;
  }
  .ab-pd-discount-badge.badge-smart-tag {
    background-color: #1e293b !important;
    color: #ffffff !important;
    opacity: 1 !important;
    visibility: visible !important;
  }

  /* أكورديون تفاصيل المنتج */
  .lq-desc-accordion-item {
    border-bottom: 1px solid #eee !important;
    margin: 0 !important;
  }
  .lq-desc-accordion-trigger {
    padding: 13px 4px !important;
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    background: transparent !important;
    cursor: pointer;
  }
  .lq-desc-accordion-title {
    font-size: 15px !important;
    font-weight: 700 !important;
    color: #1a1a1a !important;
  }
  .lq-desc-accordion-toggle {
    width: 14px !important;
    height: 14px !important;
    color: #888 !important;
  }

  /* نصوص وصف المنتج */
  .product_description .ql-editor,
  .product_description .ql-editor p,
  .product_description .ql-editor li {
    text-align: justify !important;
    text-justify: inter-word !important;
    text-align-last: right !important;
    width: 100% !important;
  }
  .product_description .ql-editor {
    line-height: 1.85 !important;
    font-size: 14px !important;
    color: #4a4a4a !important;
    padding: 10px 4px !important;
  }
  .product_description .ql-editor p { margin-bottom: 6px !important; }
  .product_description .ql-editor p strong {
    display: inline !important;
    word-spacing: normal !important;
    font-size: 15px !important;
    font-weight: 700 !important;
    color: #225C2A !important;
  }
  .product_description .ql-editor ol,
  .product_description .ql-editor ul {
    padding-inline-start: 16px !important;
    padding-inline-end: 0 !important;
    margin: 6px 0 14px !important;
  }
  .product_description .ql-editor li {
    font-size: 13.5px !important;
    line-height: 1.75 !important;
    color: #555 !important;
    margin-bottom: 8px !important;
  }
  .product_description .ql-editor li strong {
    color: #1a1a1a !important;
    font-weight: 700 !important;
  }

  /* مراجعات وتقييمات العملاء (سلايدر أفقي مفتوح دائماً) */
  .lq-desc-accordion-item--reviews .lq-desc-accordion-title {
    font-size: 0 !important;
    display: inline-block !important;
  }
  .lq-desc-accordion-item--reviews .lq-desc-accordion-title::before {
    content: "آراء العملاء" !important;
    font-size: 15px !important;
    font-weight: 700 !important;
    color: #1a1a1a !important;
  }
  .lq-desc-accordion-item--reviews .lq-desc-accordion-panel,
  .lq-desc-accordion-item--reviews .lq-desc-accordion-panel-inner,
  .lq-desc-accordion-item--reviews .ab-reviews {
    display: block !important;
    height: auto !important;
    max-height: none !important;
    opacity: 1 !important;
    visibility: visible !important;
    overflow: visible !important;
  }
  .lq-desc-accordion-item--reviews .ab-reveal,
  .lq-desc-accordion-item--reviews .ab-review-card {
    opacity: 1 !important;
    visibility: visible !important;
    transform: none !important;
  }
  .lq-desc-accordion-item--reviews .lq-desc-accordion-toggle,
  .ab-review-read-more {
    display: none !important;
  }
  .ab-reviews-header {
    display: flex !important;
    align-items: center !important;
    justify-content: space-between !important;
    padding: 4px 0 10px 0 !important;
    border-bottom: 1px solid #f1f5f9 !important;
    margin-bottom: 10px !important;
    gap: 10px !important;
  }
  .ab-reviews-summary,
  .ab-reviews-summary-top {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
  }
  .ab-reviews-rating-display {
    font-size: 17px !important;
    font-weight: 800 !important;
    color: #0f172a !important;
  }
  .ab-reviews-count {
    font-size: 11px !important;
    color: #64748b !important;
  }
  .ab-reviews-write-btn {
    font-size: 11px !important;
    padding: 4px 10px !important;
    border-radius: 9999px !important;
    background: #f8fafc !important;
    border: 1px solid #cbd5e1 !important;
    color: #334155 !important;
    font-weight: 600 !important;
    cursor: pointer;
  }
  .ab-reviews-list {
    display: flex !important;
    flex-direction: row !important;
    overflow-x: auto !important;
    scroll-snap-type: x mandatory !important;
    gap: 10px !important;
    padding-bottom: 8px !important;
    direction: rtl !important;
    scrollbar-width: thin;
    -webkit-overflow-scrolling: touch;
  }
  .ab-reviews-list::-webkit-scrollbar { height: 3px; }
  .ab-reviews-list::-webkit-scrollbar-thumb {
    background: #cbd5e1;
    border-radius: 4px;
  }
  .ab-review-card {
    flex: 0 0 240px !important;
    max-width: 240px !important;
    scroll-snap-align: start !important;
    background: #f8fafc !important;
    border: 1px solid #e2e8f0 !important;
    border-radius: 8px !important;
    padding: 10px 12px !important;
    box-sizing: border-box !important;
    margin: 0 !important;
    display: flex !important;
    flex-direction: column !important;
  }
  .ab-review-stars { margin-bottom: 3px !important; }
  .ab-review-stars .ab-pd-star {
    width: 12px !important;
    height: 12px !important;
  }
  .ab-review-author {
    font-size: 12px !important;
    font-weight: 700 !important;
    color: #1e293b !important;
    margin: 0 0 4px 0 !important;
    display: flex !important;
    align-items: center !important;
    gap: 4px !important;
  }
  .ab-review-author::after {
    content: "✓ مشتري موثق";
    font-size: 9px;
    font-weight: 500;
    color: #16a34a;
    background: #dcfce7;
    padding: 1px 4px;
    border-radius: 4px;
  }
  .ab-review-comment {
    font-size: 11.5px !important;
    color: #475569 !important;
    line-height: 1.4 !important;
    margin: 0 !important;
    display: -webkit-box !important;
    -webkit-line-clamp: 2 !important;
    -webkit-box-orient: vertical !important;
    overflow: hidden !important;
  }

  /* عداد المخزون */
  .vasaya-stock-alert {
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    margin: 12px 0 8px !important;
    color: #dc2626 !important;
    font-size: 13.5px !important;
    font-weight: 700 !important;
    direction: rtl !important;
    white-space: nowrap !important;
    line-height: 1 !important;
  }
  .vasaya-stock-dot {
    width: 8px !important;
    height: 8px !important;
    background-color: #ef4444 !important;
    border-radius: 50% !important;
    display: inline-block !important;
    flex-shrink: 0 !important;
    animation: v-pulse 1.8s infinite !important;
  }
  @keyframes v-pulse {
    0% { transform: scale(.95); box-shadow: 0 0 0 0 rgba(239, 68, 68, .7); }
    70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(239, 68, 68, 0); }
    100% { transform: scale(.95); box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
  }
`);

/* ==========================================================
 * 7) السلة الجانبية وصفحة إتمام الطلب
 * ========================================================== */
vsCss(String.raw`
  /* توسيط عناصر السلة */
  [data-cart="items-list"] {
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    width: 100% !important;
    margin: 0 !important;
  }

  /* تبييض هيدر صفحة الشراء */
  header.sticky,
  header.sticky .checkout_header {
    background-color: #ffffff !important;
  }

  /* فتح ملخص الطلب دائماً + إظهار عنوان ملخص طلبك على الموبايل */
  #checkout-order-summary-content { display: block !important; }
  #checkout-order-summary-toggle { display: none !important; }
  #checkout-order-summary { padding-top: 12px !important; }
  #checkout-order-summary #summary-heading {
    display: block !important;
    margin-top: 4px;
  }
`);

/* ==========================================================
 * 8) نظام شرائح الشحن والخصم التدريجي (السلة + إتمام الطلب)
 * ========================================================== */
vsCss(String.raw`
  .vs-tiers, .vs-orig { display: none !important; }
  .vh-offers { display: none !important; }
  .vs-card { display: none !important; }
  [data-cart="root"] .vs-card,
  .checkout_container .vs-card { display: block !important; }

  .vs-card {
    border: 1.5px solid #cfe3c4 !important;
    border-radius: 14px !important;
    overflow: hidden;
    padding: 0 !important;
  }
  .vs-card .min_value_carousel a h3 { font-weight: 700 !important; }
  .vs-card .min_value_carousel button[type=button] {
    background: #1f5a2e !important;
    color: #fff !important;
    border: 0 !important;
    border-radius: 10px !important;
    font-weight: 700;
  }
  .vs-extra { display: flex; flex-direction: column; gap: 16px; }
  .vs-fr { display: flex; align-items: center; justify-content: space-between; }
  .vs-fr dt { color: #4b5563; }
  .vs-fr dd { font-weight: 700; display: flex; align-items: center; gap: 3px; margin: 0; }
  .vs-fr.disc dd, .vs-fr.ship dd.free { color: #1f5a2e; }
  .vs-gone { display: none !important; }

  [data-cart="root"] .vs-card > div:has(.min_value_carousel) { display: none !important; }
  html.vs2-no-ck-carousel .checkout_container .vs-card > div:has(.min_value_carousel) { display: none !important; }

  [data-cart="root"] .vs-card {
    margin-top: 0 !important;
    border-radius: 14px;
    border-color: #e3e8df;
    background: #f7f9f5;
  }
  .checkout_container .vs-card {
    border-color: #e3e8df;
    border-radius: 14px;
    overflow: hidden;
  }

  .vs2 {
    --g: #1f5a2e;
    --g2: #3f8f3a;
    --bd: #e3e8df;
    --mute: #6b7280;
    direction: rtl;
    font-family: inherit;
    box-sizing: border-box;
  }
  .vs2 * { box-sizing: border-box; }
  .vs2 b { color: var(--g); font-weight: 800; }
  .vs2-fill {
    position: absolute;
    top: 0; right: 0;
    height: 100%; width: 0;
    border-radius: 99px;
    background: linear-gradient(270deg, var(--g), var(--g2));
    transition: width .6s cubic-bezier(.4, 0, .2, 1);
  }
  .vs2-wrap { padding: 0 10px 18px; }
  .vs2-track { position: relative; height: 6px; background: #e6ebe2; border-radius: 99px; }
  .vs2-dot {
    position: absolute;
    top: 50%; right: 0;
    transform: translate(50%, -50%);
    width: 16px; height: 16px;
    border-radius: 50%;
    background: #fff;
    border: 2px solid #cfd8c9;
    display: flex; align-items: center; justify-content: center;
    font-size: 9px; font-style: normal; color: #fff;
    transition: .3s;
  }
  .vs2-dot.next { border-color: var(--g); }
  .vs2-dot.done { background: var(--g); border-color: var(--g); }
  .vs2-dot.done::after { content: "✓"; }
  .vs2-lbl {
    position: absolute;
    top: calc(100% + 7px);
    transform: translateX(50%);
    font-size: 10px; font-weight: 700;
    color: var(--mute);
    white-space: nowrap;
  }

  /* تصميم عمود السلة */
  .vs2--cart { padding: 12px 12px 11px; }
  .vs2--cart .vs2-wrap { padding: 0 4px 10px; }
  .vs2--cart .vs2-dot, .vs2--cart .vs2-lbl { display: none; }
  .vs2-cbadge {
    display: inline-flex; align-items: center; gap: 5px;
    font-size: 12px; font-weight: 800;
    padding: 4px 10px; border-radius: 999px;
    margin-bottom: 6px; line-height: 1.4;
  }
  .vs2-cbadge.is-ok { background: #e7f3e4; color: var(--g); border: 1px solid #c6e0bf; }
  .vs2-cbadge.is-none { background: #eef1ec; color: #4b5563; }
  .vs2-cbadge.is-max { background: var(--g); color: #c6f27a; }
  .vs2-cnext { font-size: 12.5px; color: #1f2a22; line-height: 1.5; margin-bottom: 9px; }
  .vs2-chips { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; }
  .vs2-chip {
    background: #fff; border: 1px solid #dfe7d9;
    border-radius: 9px; padding: 5px 4px;
    text-align: center; transition: .25s;
  }
  .vs2-chip-a { display: block; font-size: 10.5px; font-weight: 800; color: var(--mute); line-height: 1.3; }
  .vs2-chip-b { display: block; font-size: 10.5px; font-weight: 700; color: #374151; line-height: 1.3; margin-top: 1px; }
  .vs2-chip.next { border: 1px dashed var(--g); background: #f1f8ee; }
  .vs2-chip.next .vs2-chip-a, .vs2-chip.next .vs2-chip-b { color: var(--g); }
  .vs2-chip.done { background: var(--g); border-color: var(--g); }
  .vs2-chip.done .vs2-chip-a { color: #c6f27a; }
  .vs2-chip.done .vs2-chip-b { color: #fff; }

  /* تصميم صفحة الشراء */
  .vs2--ck { padding: 12px 14px 2px; }
  .vs2-ckrow { font-size: 13px; line-height: 1.5; margin-bottom: 8px; }
  .vs2-got { background: #eef6e8; color: var(--g); border-radius: 10px; padding: 7px 10px; }
  .vs2-nxt { color: #374151; }

  @media (max-width: 640px) {
    .vs2--ck .vs2-lbl { display: none; }
    .vs2--ck .vs2-wrap { padding-bottom: 9px; }
  }
`);

/* ==========================================================
 * 9) صفحة الشكر والفوتر
 * ========================================================== */
vsCss(String.raw`
  .thanks_container {
    margin-top: 0 !important;
    padding-top: 10px !important;
    padding-bottom: 10px !important;
  }
  .ab-thanks {
    min-height: auto !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    padding: 10px 16px !important;
    margin-top: 10px !important;
  }
  .ab-thanks-content {
    background: #fff !important;
    border: 1px solid #eef2ee !important;
    border-radius: 24px !important;
    box-shadow: 0 15px 35px -5px rgba(0, 0, 0, .06) !important;
    max-width: 480px !important;
    width: 100% !important;
    padding: 36px 24px !important;
    text-align: center !important;
    margin: 0 auto !important;
    box-sizing: border-box !important;
  }
  .ab-thanks-custom-content h1:first-child {
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    width: 72px !important;
    height: 72px !important;
    background: #ECFBD5 !important;
    border-radius: 50% !important;
    font-size: 36px !important;
    margin: 0 auto 16px !important;
    box-shadow: 0 4px 15px rgba(34, 92, 42, .12) !important;
    text-align: center !important;
  }
  .ab-thanks-custom-content h1:nth-child(2) {
    color: #225C2A !important;
    font-size: 22px !important;
    font-weight: 800 !important;
    margin-bottom: 16px !important;
    letter-spacing: -.3px !important;
  }
  .ab-thanks-custom-content .ql-editor { line-height: normal !important; padding: 0 !important; }
  .ab-thanks-custom-content h3 {
    font-size: 14px !important;
    font-weight: 500 !important;
    color: #4b5563 !important;
    line-height: 1.6 !important;
    margin: 4px 0 !important;
    text-align: center !important;
  }
  .ab-thanks-custom-content h3:last-of-type {
    background: #f7faf7 !important;
    border: 1px dashed rgba(34, 92, 42, .35) !important;
    border-radius: 12px !important;
    padding: 10px 14px !important;
    color: #225C2A !important;
    font-weight: 700 !important;
    margin-top: 14px !important;
  }
  .ab-thanks-home-btn {
    background: #225C2A !important;
    color: #fff !important;
    border: none !important;
    border-radius: 999px !important;
    padding: 12px 34px !important;
    font-size: 14px !important;
    font-weight: 700 !important;
    cursor: pointer !important;
    margin-top: 24px !important;
    box-shadow: 0 4px 14px rgba(34, 92, 42, .25) !important;
    transition: all .25s ease !important;
  }
  .ab-thanks-home-btn:hover {
    background: #194620 !important;
    transform: translateY(-2px) !important;
    box-shadow: 0 6px 20px rgba(34, 92, 42, .35) !important;
  }

  /* الفوتر */
  .ab-footer-heading { font-size: 14px !important; font-weight: 700 !important; }
  .ab-footer-links a { font-size: 12.5px !important; line-height: 1.5 !important; }
  .ab-footer-copy, .ab-footer-legal a { font-size: 11.5px !important; }
  .ab-footer-copy { opacity: .85; }
`);

/* ==========================================================
 * 10) العناصر المخفية (مصفّاة للأجزاء النشطة فقط)
 * ========================================================== */
vsCss(String.raw`
  /* الهيدر */
  .ab-header-search,
  .ab-header-search--mobile,
  .ab-header-search--desktop,
  #header-lang-btn,
  .lang-btn,
  .ab-header-offers-btn,
  .ab-mobile-offers-btn {
    display: none !important;
  }

  /* الصفحة الرئيسية */
  .ab-categories,
  .ab-featured-header,
  .ab-featured-scrollbar,
  div[sectionid][title="تسوق حسب الفئة"] {
    display: none !important;
  }
  .home_section_container:has(div[sectionid][title="    "]),
  .home_section_container:has(div[sectionid][title="   "]),
  .home_section_container:has(.vh-offers) {
    display: none !important;
  }

  /* صفحة المنتج */
  .ab-pd-description,
  .ab-pd-desc-actions,
  .ab-pgrid-compare,
  .ab-related-products-intro,
  .ab-related-products-title,
  .ab-reviews-accordion-headline,
  .ab-reviews-header .ab-reviews-title,
  .ab-fake-stock {
    display: none !important;
  }
  .ab-plist-header:has(.ab-related-products-title),
  .product_description .ql-editor p:has(br:only-child),
  .product_description .ql-editor h2:has(br) {
    display: none !important;
  }

  /* صفحة الشكر */
  .ab-thanks-offers,
  .ab-invoice-card--track {
    display: none !important;
  }
  .ab-thanks-custom-content p:has(br:only-child),
  .ab-thanks-custom-content h3:has(br) {
    display: none !important;
  }

  /* صفحة إتمام الطلب */
  #checkout-discount-section,
  #checkout-mobile-discount-section,
  #checkout-mobile-add-discount-button,
  [data-invoice="invoice-total-savings"],
  [data-invoice="checkout-mobile-total-savings"] {
    display: none !important;
  }
  div:has(> #checkout-mobile-add-discount-button) {
    display: none !important;
  }
`);

/* ==========================================================
 * 11) Microsoft Clarity (مؤجل حتى أول تفاعل أو 4 ثواني)
 * ========================================================== */
(function () {
  if (window.__vsClarityLoaded) return;
  window.__vsClarityLoaded = true;
  var done = false;
  function load() {
    if (done) return;
    done = true;
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', 'x0aa1485je');
  }
  ['scroll', 'touchstart', 'mousemove', 'keydown'].forEach(function (e) {
    window.addEventListener(e, load, { once: true, passive: true });
  });
  setTimeout(load, 4000);
})();

/* ==========================================================
 * 12) الأكواد التفاعلية الموحدة (JS)
 * ========================================================== */
vsReady(function () {
  if (window.__vsUnifiedInit) return;
  window.__vsUnifiedInit = true;

  /* ---------- أ) إخفاء الهيدر مع السكرول ---------- */
  (function initHeaderScroll() {
    var root = document.documentElement;
    var lastY = window.pageYOffset || 0, hidden = false, ticking = false;
    var DELTA = 8, TOP_OFFSET = 100;

    function measure() {
      var a = document.querySelector('.ab-announce');
      var h = document.getElementById('eo-header');
      var total = (a ? a.offsetHeight : 0) + (h ? h.offsetHeight : 0) + 12;
      root.style.setProperty('--ab-hdr-total', total + 'px');
    }
    function isLocked() {
      var m = document.getElementById('eo-menu-btn');
      var d = document.getElementById('eo-desktop-nav-btn');
      if (m && m.getAttribute('aria-expanded') === 'true') return true;
      if (d && d.getAttribute('aria-expanded') === 'true') return true;
      var ae = document.activeElement;
      return !!(ae && ae.closest && ae.closest('.ab-header-search'));
    }
    function setHidden(v) {
      if (v === hidden) return;
      hidden = v;
      root.classList.toggle('ab-hdr-hidden', v);
    }
    function update() {
      ticking = false;
      var y = Math.max(window.pageYOffset || 0, 0);
      if (isLocked() || y < TOP_OFFSET) { setHidden(false); lastY = y; return; }
      if (Math.abs(y - lastY) < DELTA) return;
      setHidden(y > lastY);
      lastY = y;
    }
    function onScroll() {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () { measure(); onScroll(); });
    window.addEventListener('load', measure);
    document.addEventListener('focusin', function (e) {
      if (e.target.closest && e.target.closest('.ab-header-search')) setHidden(false);
    });
    document.addEventListener('click', function () { setTimeout(onScroll, 50); });
  })();

  /* ---------- ب) تحويل مباشر لصفحة الشراء + تقييد الهاتف للأرقام فقط ---------- */
  document.addEventListener('click', function (e) {
    var checkoutBtn = e.target.closest && e.target.closest('[data-cart="checkout-wrapper"] button');
    if (checkoutBtn) {
      e.preventDefault();
      e.stopPropagation();
      checkoutBtn.style.opacity = '0.7';
      checkoutBtn.innerText = 'جاري الانتقال لإتمام الطلب...';
      window.location.href = '/checkout';
    }
  }, true);

  document.addEventListener('input', function (e) {
    if (e.target && e.target.matches && e.target.matches('input[name="phone"]')) {
      e.target.value = e.target.value.replace(/[^0-9]/g, '');
    }
  });

  /* ---------- ج) شريط الإعلانات المتحرك ---------- */
  var MARQUEE_HTML =
    '<div class="vs-marquee-track">' +
      '<div class="vs-marquee-group">' +
        '<span class="vs-marquee-item">🚚 <b>شحن مجاني</b> + <b>خصومات تلقائية</b> 📦 <b>دفع ومعاينة</b> عند الاستلام</span>'.repeat(4) +
      '</div>' +
      '<div class="vs-marquee-group" aria-hidden="true">' +
        '<span class="vs-marquee-item">🚚 <b>شحن مجاني</b> + <b>خصومات تلقائية</b> 📦 <b>دفع ومعاينة</b> عند الاستلام</span>'.repeat(4) +
      '</div>' +
    '</div>';

  function initMarquee() {
    var el = document.querySelector('.ab-announce-center .ab-ann-simple');
    if (!el || el.dataset.vsMarquee) return;
    el.dataset.vsMarquee = '1';
    el.innerHTML = MARQUEE_HTML;
  }

  /* ---------- د) تسريع أول 6 صور للفئات ---------- */
  function fixCategoryImgs() {
    var imgs = document.querySelectorAll('.category_card img');
    for (var i = 0; i < imgs.length && i < 6; i++) {
      if (imgs[i].dataset.vsPrio) continue;
      imgs[i].dataset.vsPrio = '1';
      imgs[i].loading = 'eager';
      if (i < 3) imgs[i].setAttribute('fetchpriority', 'high');
    }
  }

  /* ---------- هـ) تعديل الأسعار القديمة (+20) ونسبة الخصم ---------- */
  var ADD_AMOUNT = 20;
  function extractNumber(text) {
    if (!text) return null;
    var match = text.match(/\d+(\.\d+)?/);
    return match ? parseFloat(match[0]) : null;
  }
  function updateElementText(el, oldVal, newVal) {
    var updated = false;
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue.indexOf(String(oldVal)) !== -1) {
        node.nodeValue = node.nodeValue.replace(String(oldVal), String(newVal));
        updated = true;
        break;
      }
    }
    if (!updated) {
      el.innerHTML = el.innerHTML.replace(String(oldVal), String(newVal));
    }
  }
  function processPrices() {
    // 1. صفحة المنتج الرئيسية
    document.querySelectorAll('.ab-pd').forEach(function (container) {
      var oldEl = container.querySelector('.ab-pd-price-old:not([data-mod])');
      var saleEl = container.querySelector('.ab-pd-price-sale');
      var badgeEl = container.querySelector('.ab-pd-discount-badge');
      if (oldEl && saleEl) {
        var oldP = extractNumber(oldEl.innerText);
        var saleP = extractNumber(saleEl.innerText);
        if (oldP && saleP) {
          var newOldP = oldP + ADD_AMOUNT;
          updateElementText(oldEl, oldP, newOldP);
          oldEl.setAttribute('data-mod', '1');
          if (badgeEl && !badgeEl.hasAttribute('data-mod')) {
            var newDiscount = Math.round(((newOldP - saleP) / newOldP) * 100);
            var cur = extractNumber(badgeEl.innerText);
            if (cur) updateElementText(badgeEl, cur, newDiscount);
            badgeEl.setAttribute('data-mod', '1');
          }
        }
      } else if (badgeEl && !badgeEl.hasAttribute('data-mod') && !container.querySelector('.ab-pd-price-old')) {
        badgeEl.setAttribute('data-mod', '1');
      }
    });

    // 2. كروت المنتجات
    document.querySelectorAll('.ab-pgrid-card, .ab-plist-card').forEach(function (card) {
      var oldEl = card.querySelector('.ab-price-old:not([data-mod])');
      var saleEl = card.querySelector('.ab-price-sale, .ab-pgrid-price, .ab-plist-price');
      var badgeEl = card.querySelector('.ab-sale-badge');
      if (oldEl && saleEl) {
        var oldP = extractNumber(oldEl.innerText);
        var saleP = extractNumber(saleEl.innerText);
        if (oldP && saleP) {
          var newOldP = oldP + ADD_AMOUNT;
          updateElementText(oldEl, oldP, newOldP);
          oldEl.setAttribute('data-mod', '1');
          if (badgeEl && !badgeEl.hasAttribute('data-mod')) {
            var newDiscount = Math.round(((newOldP - saleP) / newOldP) * 100);
            var cur = extractNumber(badgeEl.innerText);
            if (cur) updateElementText(badgeEl, cur, newDiscount);
            badgeEl.setAttribute('data-mod', '1');
          }
        }
      } else if (badgeEl && !badgeEl.hasAttribute('data-mod') && !card.querySelector('.ab-price-old')) {
        badgeEl.setAttribute('data-mod', '1');
      }
    });

    // 3. منتجات شريط الشحن المجاني
    document.querySelectorAll('.min_value_carousel .swiper-slide').forEach(function (slide) {
      var oldEl = slide.querySelector('.line-through:not([data-mod])');
      if (oldEl) {
        var oldP = extractNumber(oldEl.innerText);
        if (oldP) {
          updateElementText(oldEl, oldP, oldP + ADD_AMOUNT);
          oldEl.setAttribute('data-mod', '1');
        }
      }
    });
  }

  /* ---------- و) رفع عدد التقييمات (+3) وفتح التقييمات تلقائياً ---------- */
  function processReviews() {
    document.querySelectorAll('.ab-pd-reviews-count:not([data-rev-mod])').forEach(function (el) {
      var match = el.innerText.match(/\d+/);
      if (match) {
        var count = parseInt(match[0], 10);
        if (count > 0) {
          var newCount = count + 3;
          var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null, false);
          var node;
          while ((node = walker.nextNode())) {
            if (node.nodeValue.indexOf(String(count)) !== -1) {
              node.nodeValue = node.nodeValue.replace(String(count), String(newCount));
              break;
            }
          }
        }
      }
      el.setAttribute('data-rev-mod', '1');
    });

    var item = document.querySelector('.lq-desc-accordion-item--reviews');
    var trigger = item && item.querySelector('.lq-desc-accordion-trigger');
    if (item && trigger && !item.dataset.vsOpened && (!item.classList.contains('ab-open') || trigger.getAttribute('aria-expanded') !== 'true')) {
      item.dataset.vsOpened = '1';
      trigger.click();
    }
  }

  /* ---------- ز) الشارات الذكية وشارة تغليف ضد الكسر ---------- */
  function injectBadges() {
    var discountBadge = document.querySelector('.ab-pd-discount-badge');
    if (discountBadge && !document.querySelector('.badge-safe-pack')) {
      var nameEl = document.querySelector('.ab-pd-name');
      var title = nameEl ? nameEl.innerText : '';
      var smartText = 'الأكثر طلباً';
      if (title.indexOf('فاخر') !== -1) smartText = 'قطعة فاخرة';
      else if (title.indexOf('عصري') !== -1 || title.indexOf('عصرية') !== -1) smartText = 'تصميم عصري';
      else if (title.indexOf('طقم') !== -1) smartText = 'طقم توفيري';

      var wrap = discountBadge.closest('.custom-badges-wrap');
      if (!wrap) {
        wrap = document.createElement('div');
        wrap.className = 'custom-badges-wrap';
        discountBadge.parentNode.insertBefore(wrap, discountBadge);
        wrap.appendChild(discountBadge);
      }

      var safeBadge = document.createElement('span');
      safeBadge.className = 'ab-pd-discount-badge badge-safe-pack';
      safeBadge.setAttribute('data-mod', '1');
      safeBadge.innerText = 'تغليف ضد الكسر';
      wrap.appendChild(safeBadge);

      var smartBadge = document.createElement('span');
      smartBadge.className = 'ab-pd-discount-badge badge-smart-tag';
      smartBadge.setAttribute('data-mod', '1');
      smartBadge.innerText = smartText;
      wrap.appendChild(smartBadge);
    }
  }

  /* ---------- ح) زر السلة السريع على كروت المنتجات ---------- */
  var CART_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>';
  var CHECK_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>';
  var idCache = {};

  function slugOf(a) {
    var m = (a.getAttribute('href') || '').match(/\/products\/([^\/?#]+)/);
    return m ? decodeURIComponent(m[1]) : '';
  }
  function getProductId(slug) {
    if (idCache[slug]) return Promise.resolve(idCache[slug]);
    return fetch('/products/' + encodeURIComponent(slug), { credentials: 'same-origin' })
      .then(function (r) { return r.text(); })
      .then(function (t) {
        var m = t.match(/data-product-id="([0-9a-f-]{36})"/);
        if (m) idCache[slug] = m[1];
        return m ? m[1] : null;
      })
      .catch(function () { return null; });
  }
  function onQuickCartClick(e) {
    e.preventDefault();
    e.stopPropagation();
    var btn = e.currentTarget;
    var card = btn.closest('a');
    var slug = card ? slugOf(card) : '';
    if (!slug) return;
    btn.classList.add('is-busy');
    getProductId(slug).then(function (id) {
      btn.classList.remove('is-busy');
      if (!id) { location.href = card.getAttribute('href'); return; }
      btn.dispatchEvent(new CustomEvent('quick-add', {
        bubbles: true,
        detail: { productId: id, openCart: false }
      }));
      btn.innerHTML = CHECK_SVG;
      btn.classList.add('is-done');
      setTimeout(function () {
        btn.innerHTML = CART_SVG;
        btn.classList.remove('is-done');
      }, 1400);
    });
  }
  function initQuickCartButtons() {
    var list = document.querySelectorAll('.ab-pgrid-card .ab-pgrid-media');
    for (var i = 0; i < list.length; i++) {
      var m = list[i];
      if (m.querySelector('.vs-cart-btn')) continue;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'vs-cart-btn';
      b.setAttribute('aria-label', 'أضف للسلة');
      b.innerHTML = CART_SVG;
      b.addEventListener('click', onQuickCartClick);
      m.appendChild(b);
    }
  }

  /* ---------- ط) نظام شرائح الشحن والخصم التدريجي (vs2) + مسمى الشحن ---------- */
  var CFG = {
    shipBase: 95,               // سعر الشحن الأساسي بدون عروض
    shipReduced: 60,            // الشحن بعد الخصم
    shipDiscountFrom: 300,      // بداية خصم الشحن
    freeShipFrom: 500,          // بداية الشحن المجاني
    disc10From: 1000,           // بداية خصم 10%
    showCarouselInCheckout: false
  };
  var T = [CFG.shipDiscountFrom, CFG.freeShipFrom, CFG.disc10From];
  var CHIP = ['شحن ' + CFG.shipReduced + ' ج.م', 'شحن مجاني', 'خصم 10%'];
  var GOT = ['شحن مخفض ' + CFG.shipReduced + ' ج.م', 'شحن مجاني', 'خصم 10% + شحن مجاني'];
  var POS_SLIM = [33.33, 66.66, 100];

  function toEn(s) {
    return String(s).replace(/[٠-٩]/g, function (d) { return d.charCodeAt(0) - 1632; })
      .replace(/[۰-۹]/g, function (d) { return d.charCodeAt(0) - 1776; });
  }
  function fmt(n) { return Math.max(0, Math.ceil(n)).toLocaleString('en-US'); }
  function boldMoney(n) { return '<b>' + fmt(n) + ' ج.م</b>'; }
  function toNum(v) { v = parseFloat(toEn(v)); return isNaN(v) ? null : v; }
  function putHtml(el, sel, h) { var n = el.querySelector(sel); if (n && n.innerHTML !== h) n.innerHTML = h; }
  function getLvl(t) { var l = 0; for (var i = 0; i < T.length; i++) if (t >= T[i]) l = i + 1; return l; }
  function getPct(t) {
    if (t <= 0) return 0;
    if (t >= T[T.length - 1]) return 100;
    var th = [0].concat(T), ps = [0].concat(POS_SLIM);
    for (var i = 1; i < th.length; i++) {
      if (t < th[i]) return ps[i - 1] + (t - th[i - 1]) / (th[i] - th[i - 1]) * (ps[i] - ps[i - 1]);
    }
    return 100;
  }
  function parseSub(n) {
    if (!n) return null;
    var m = toEn(n.textContent).match(/[\d,]+(\.\d+)?/);
    return m ? toNum(m[0].replace(/,/g, '')) : null;
  }
  function fromDom() { return parseSub(document.querySelector('[data-invoice="invoice-subtotal-value"]')); }
  function walkCart(o, d) {
    if (!o || typeof o !== 'object' || d > 4) return null;
    if (Array.isArray(o) && o.length && typeof o[0] === 'object') {
      var s = 0, ok = 0;
      o.forEach(function (it) {
        if (!it || typeof it !== 'object') return;
        var p = toNum(it.price != null ? it.price : (it.sale_price != null ? it.sale_price : it.unit_price));
        var q = toNum(it.quantity != null ? it.quantity : (it.qty != null ? it.qty : it.count));
        if (p != null && q != null) { s += p * q; ok++; }
      });
      if (ok) return s;
    }
    for (var k in o) { var r = walkCart(o[k], d + 1); if (r != null) return r; }
    return null;
  }
  function fromStorage() {
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!/cart|basket/i.test(k)) continue;
        var v = localStorage.getItem(k);
        if (!v || v.length > 300000) continue;
        var r = walkCart(JSON.parse(v), 0);
        if (r != null) return r;
      }
    } catch (e) {}
    return null;
  }
  function cacheTotal(t) { try { sessionStorage.setItem('vs2_total', String(t)); } catch (e) {} }
  function cachedTotal() { try { return toNum(sessionStorage.getItem('vs2_total')); } catch (e) { return null; } }
  function getCartTotal() {
    var c = document.getElementById('header-cart-count');
    var n = c ? parseInt(toEn(c.textContent), 10) : NaN;
    if (c && n === 0) { cacheTotal(0); return 0; }
    var t = fromDom();
    if (t == null) t = fromStorage();
    if (t == null) t = cachedTotal();
    if (t == null) t = 0;
    cacheTotal(t);
    return t;
  }
  function buildDots() {
    return T.map(function (x, i) {
      return '<i class="vs2-dot" data-i="' + i + '" style="right:' + POS_SLIM[i] + '%"></i>' +
        '<span class="vs2-lbl" style="right:' + POS_SLIM[i] + '%">' + x + '</span>';
    }).join('');
  }
  function buildBar() {
    return '<div class="vs2-wrap"><div class="vs2-track"><div class="vs2-fill"></div>' + buildDots() + '</div></div>';
  }
  function buildChips() {
    return '<div class="vs2-chips">' + T.map(function (x, i) {
      return '<div class="vs2-chip" data-i="' + i + '">' +
        '<span class="vs2-chip-a">' + fmt(x) + ' ج.م</span>' +
        '<span class="vs2-chip-b">' + CHIP[i] + '</span></div>';
    }).join('') + '</div>';
  }
  function buildVs2(v) {
    var el = document.createElement('div');
    el.dataset.v = v;
    if (v === 'cart') {
      el.className = 'vs2 vs2--cart';
      el.innerHTML = '<div data-r="cbadge"></div><div class="vs2-cnext" data-r="cnext"></div>' + buildBar() + buildChips();
    } else {
      el.className = 'vs2 vs2--ck';
      el.innerHTML = '<div class="vs2-ckrow vs2-got" data-r="got"></div><div class="vs2-ckrow vs2-nxt" data-r="nxt"></div>' + buildBar();
    }
    return el;
  }
  function updateVs2(el, t) {
    var v = el.dataset.v, l = getLvl(t), r = l < 3 ? T[l] - t : 0;
    var fill = el.querySelector('.vs2-fill');
    if (fill) {
      var w = getPct(t) + '%';
      if (fill.style.width !== w) fill.style.width = w;
    }
    el.querySelectorAll('[data-i]').forEach(function (n) {
      var i = +n.dataset.i;
      n.classList.toggle('done', l > i);
      n.classList.toggle('next', l === i);
    });
    if (v === 'cart') {
      var badgeHtml = l === 0
        ? '<span class="vs2-cbadge is-none">الحالي: شحن عادي ' + CFG.shipBase + ' ج.م</span>'
        : (l === 3
          ? '<span class="vs2-cbadge is-max">🎉 حصلت على: ' + GOT[2] + '</span>'
          : '<span class="vs2-cbadge is-ok">✓ حصلت على: ' + GOT[l - 1] + '</span>');
      var nextHtml = l === 3
        ? 'مبروك! وصلت لأعلى توفير متاح على طلبك'
        : 'أضف بـ ' + boldMoney(r) + ' لتحصل على <b>' + GOT[l] + '</b>';
      putHtml(el, '[data-r=cbadge]', badgeHtml);
      putHtml(el, '[data-r=cnext]', nextHtml);
    } else {
      var got = el.querySelector('[data-r=got]');
      if (got) got.style.display = l ? '' : 'none';
      putHtml(el, '[data-r=got]', '✅ حصلت على: <b>' + (l ? GOT[l - 1] : '') + '</b>');
      putHtml(el, '[data-r=nxt]', l === 3
        ? '🎁 ده أقصى خصم متاح'
        : '⏭️ باقي ' + boldMoney(r) + ' وتاخد <b>' + GOT[l] + '</b>');
    }
  }
  function updateCartSummary() {
    document.querySelectorAll('[data-cart="footer"] dl[data-invoice="invoice"]').forEach(function (dl) {
      var subRow = dl.querySelector('[data-invoice="invoice-subtotal"]');
      var sub = parseSub(dl.querySelector('[data-invoice="invoice-subtotal-value"]'));
      if (!subRow || sub === null) return;
      var rate = sub >= T[2] ? 0.10 : 0;
      var h = '';
      if (rate) h += '<div class="vs-fr disc"><dt>إجمالي الخصم (10%)</dt><dd>- ' + fmt(sub * rate) + ' ج.م</dd></div>';
      h += sub >= T[1]
        ? '<div class="vs-fr ship"><dt>تكلفة الشحن والتغليف</dt><dd class="free">شحن مجاني</dd></div>'
        : '<div class="vs-fr ship"><dt>تكلفة الشحن والتغليف</dt><dd>' + (sub >= T[0] ? CFG.shipReduced : CFG.shipBase) + ' ج.م</dd></div>';
      var w = dl.querySelector(':scope > .vs-extra');
      if (!w) { w = document.createElement('div'); w.className = 'vs-extra'; subRow.after(w); }
      else if (w.previousElementSibling !== subRow) subRow.after(w);
      if (w.dataset.k !== h) { w.dataset.k = h; w.innerHTML = h; }
    });
    document.querySelectorAll('p,span,div,small').forEach(function (el) {
      if (el.children.length || el.classList.contains('vs-gone')) return;
      var t = el.textContent;
      if (t.length < 90 && /يتم احتساب الشحن/.test(t)) el.classList.add('vs-gone');
    });
  }
  function renameShippingLabel() {
    var els = document.querySelectorAll('.vs-fr.ship dt, [data-invoice="invoice-shipping"] dt span');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.textContent && el.textContent.trim() === 'تكلفة الشحن') {
        if (el.firstChild && el.firstChild.nodeType === 3) el.firstChild.nodeValue = 'تكلفة الشحن والتغليف';
        else el.textContent = 'تكلفة الشحن والتغليف';
      }
    }
  }
  function mountVs2() {
    document.querySelectorAll('.min_value_carousel').forEach(function (c) {
      var card = c.closest('div.rounded-lg.border');
      if (!card) return;
      if (!card.closest('[data-cart="root"]') && !card.closest('.checkout_container')) return;
      card.classList.add('vs-card');
      var old = card.querySelector(':scope > .p-4');
      if (old) old.classList.add('vs-orig');
      var v = card.closest('[data-cart="root"]') ? 'cart' : 'checkout';
      var ex = card.querySelector(':scope > .vs2');
      if (ex && ex.dataset.v === v) return;
      if (ex) ex.remove();
      card.insertBefore(buildVs2(v), card.firstChild);
    });
    updateCartSummary();
    renameShippingLabel();
  }
  function refreshVs2() {
    var t = getCartTotal();
    document.querySelectorAll('.vs2').forEach(function (el) { updateVs2(el, t); });
  }

  /* ---------- ي) تشغيل وتوحيد المراقب (MutationObserver واحد لكل الموقع) ---------- */
  document.documentElement.classList.toggle('vs2-no-ck-carousel', !CFG.showCarouselInCheckout);

  function runFast() {
    initMarquee();
    fixCategoryImgs();
    processPrices();
    processReviews();
    injectBadges();
    initQuickCartButtons();
  }

  var vs2Timer;
  function runAll() {
    runFast();
    clearTimeout(vs2Timer);
    vs2Timer = setTimeout(function () {
      mountVs2();
      refreshVs2();
    }, 120);
  }

  runFast();
  mountVs2();
  refreshVs2();

  new MutationObserver(runAll).observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true
  });
  window.addEventListener('storage', runAll);
  setInterval(function () { mountVs2(); refreshVs2(); }, 1500);
});
