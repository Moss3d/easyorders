/* ==========================================================
 * ملف الأكواد الرئيسي للمتجر (vasaya3.js)
 * منظم ومُحسّن للأداء — محمي ضد العمل داخل محرر الصفحة الرئيسية
 * ========================================================== */
(function () {
  if (
    location.pathname.indexOf('/home-builder') !== -1 ||
    document.querySelector('.builder-section-reset')
  ) {
    document.documentElement.classList.add('vs-is-builder');
    return;
  }

  /* ========================================================
   * أدوات مساعدة عامة
   * ======================================================== */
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

  function makeSvg(shapes, strokeWidth) {
    var ns = 'http://www.w3.org/2000/svg';
    var svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', strokeWidth || '1.8');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < shapes.length; i++) {
      var el = document.createElementNS(ns, shapes[i].t);
      var attrs = shapes[i].a;
      for (var k in attrs) el.setAttribute(k, attrs[k]);
      svg.appendChild(el);
    }
    return svg;
  }

  /* ========================================================
   * 1) الخط العام للمتجر (Noto Sans Arabic) بدون تعطيل الرندر
   * ======================================================== */
  (function loadFont() {
    var h = document.head || document.documentElement;
    if (!document.querySelector('link[href*="Noto+Sans+Arabic"]')) {
      var l1 = document.createElement('link');
      l1.rel = 'preconnect';
      l1.href = 'https://fonts.googleapis.com';
      h.appendChild(l1);

      var l2 = document.createElement('link');
      l2.rel = 'preconnect';
      l2.href = 'https://fonts.gstatic.com';
      l2.crossOrigin = 'anonymous';
      h.appendChild(l2);

      var l3 = document.createElement('link');
      l3.rel = 'stylesheet';
      l3.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700;800&display=swap';
      h.appendChild(l3);
    }
  })();

  vsCss(String.raw`
    :root {
      --font-family: 'Noto Sans Arabic', sans-serif !important;
      --font-body: 'Noto Sans Arabic', sans-serif !important;
      --font-heading: 'Noto Sans Arabic', sans-serif !important;
      --ps-ff-primary: 'Noto Sans Arabic', sans-serif !important;
      --ps-ff-ui: 'Noto Sans Arabic', sans-serif !important;
    }
    *, *::before, *::after {
      font-family: 'Noto Sans Arabic', sans-serif !important;
    }
  `);

  /* ========================================================
   * 2) الخلفية البيضاء + تحسينات الأداء العامة
   * ======================================================== */
  vsCss(String.raw`
    html:root {
      --body-bg: #ffffff !important;
    }
    html,
    html body,
    html body #__next,
    html body .app_container,
    html body main,
    html body main.container_class,
    html body main.collection_container,
    html body .content_container,
    html body .home_section_container {
      background: #ffffff !important;
      background-color: #ffffff !important;
    }

    .animate-slideIn,
    .animate-zoom-fade,
    .ab-reveal {
      animation: none !important;
      opacity: 1 !important;
      transform: none !important;
    }

    body.is-home main { min-height: 2000px; }
    @media (min-width: 768px) {
      body.is-home main { min-height: 1400px; }
    }

    .ab-footer {
      content-visibility: auto;
      contain-intrinsic-size: auto 120px;
    }
  `);

  /* ========================================================
   * 3) الهيدر البسيط (اللوجو فقط) + الاختفاء عند السكرول للأسفل
   * ======================================================== */
  vsCss(String.raw`
    /* إلغاء شريط الإعلانات العلوي بالكامل */
    html:not(.vs-is-builder) .ab-announce {
      display: none !important;
    }

    /* تصفير مسافات الهيدر الزائدة فوق الصفحة */
    html:not(.vs-is-builder),
    html:not(.vs-is-builder) body,
    html:not(.vs-is-builder) .ab-theme,
    html:not(.vs-is-builder) .ab-header-wave {
      --header-height-desktop: 0px !important;
      --header-height-mobile: 0px !important;
      --header-height: 0px !important;
    }

    html:not(.vs-is-builder) body,
    html:not(.vs-is-builder) .app_container,
    html:not(.vs-is-builder) .ab-theme,
    html:not(.vs-is-builder) main,
    html:not(.vs-is-builder) .app_container > div:has(.checkout_container),
    html:not(.vs-is-builder) .app_container > div:has(.checkout_header) {
      margin-top: 0 !important;
      padding-top: 0 !important;
    }

    /* جعل الهيدر بارتفاع اللوجو فقط وبخلفية بيضاء نظيفة */
    html:not(.vs-is-builder) [data-store-header] {
      position: sticky !important;
      top: 0 !important;
      z-index: 900 !important;
      transition: transform .28s cubic-bezier(.22, .61, .36, 1) !important;
      will-change: transform;
    }

    html:not(.vs-is-builder).ab-hdr-hidden [data-store-header] {
      transform: translateY(-110%) !important;
    }

    html:not(.vs-is-builder) #eo-header,
    html:not(.vs-is-builder) header#eo-header.ab-header {
      position: relative !important;
      display: block !important;
      background: #ffffff !important;
      border-bottom: 1px solid #f1f5f9 !important;
      box-shadow: 0 2px 10px rgba(0, 0, 0, .04) !important;
      padding: 0 !important;
      margin: 0 !important;
      height: auto !important;
      min-height: 0 !important;
    }

    html:not(.vs-is-builder) #eo-header::before,
    html:not(.vs-is-builder) #eo-header::after,
    html:not(.vs-is-builder) .ab-header-wave::before,
    html:not(.vs-is-builder) .ab-header-wave::after {
      display: none !important;
      content: none !important;
    }

    html:not(.vs-is-builder) #eo-header .ab-header-inner {
      padding: 8px 14px !important;
      height: auto !important;
      min-height: 0 !important;
    }

    html:not(.vs-is-builder) #eo-header .ab-header-row--main {
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      min-height: 36px !important;
      padding: 0 !important;
      margin: 0 !important;
    }

    /* إخفاء أي أزرار أو صفوف أخرى داخل الهيدر والإبقاء على اللوجو فقط */
    html:not(.vs-is-builder) #eo-header .ab-header-row--nav,
    html:not(.vs-is-builder) #eo-header .ab-hamburger,
    html:not(.vs-is-builder) #eo-header #eo-menu-btn,
    html:not(.vs-is-builder) #eo-header .ab-icon-btn,
    html:not(.vs-is-builder) #eo-header .cart-btn,
    html:not(.vs-is-builder) #eo-header .search-btn,
    html:not(.vs-is-builder) #eo-header .header-col-right {
      display: none !important;
    }

    html:not(.vs-is-builder) #eo-header .header-col-left {
      width: 100% !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
    }

    html:not(.vs-is-builder) #eo-header .ab-logo {
      position: static !important;
      transform: none !important;
      margin: 0 auto !important;
      padding: 0 !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      line-height: 0 !important;
    }

    html:not(.vs-is-builder) #eo-header .ab-logo img {
      filter: none !important;
      display: block !important;
      height: 32px !important;
      max-height: 32px !important;
      width: auto !important;
      object-fit: contain !important;
    }

    @media (prefers-reduced-motion: reduce) {
      html:not(.vs-is-builder) [data-store-header] { transition: none !important; }
    }
  `);

  /* ========================================================
   * 4) الهيرو بانر + إخفاء العناصر غير المرغوبة في الرئيسية
   * ======================================================== */
  vsCss(String.raw`
    /* إخفاء المسافة الفاضية فوق الهيرو بانر + أبعاد الصورة الكاملة بدون قص */
    html:not(.vs-is-builder) main > .content_container:first-child,
    html:not(.vs-is-builder) main > .content_container:first-child > div,
    html:not(.vs-is-builder) .ab-slider,
    html:not(.vs-is-builder) .ab-slider-track {
      margin-top: 0 !important;
      padding-top: 0 !important;
    }
    html:not(.vs-is-builder) .ab-slider,
    html:not(.vs-is-builder) .ab-slider-track,
    html:not(.vs-is-builder) .ab-slider-slide,
    html:not(.vs-is-builder) .ab-slider-slide picture {
      height: auto !important;
      min-height: 0 !important;
      max-height: none !important;
      aspect-ratio: auto !important;
    }
    html:not(.vs-is-builder) .ab-slider-slide.ab-active {
      position: relative !important;
      inset: auto !important;
      display: block !important;
      width: 100% !important;
    }
    html:not(.vs-is-builder) .ab-slider-slide:not(.ab-active) {
      position: absolute !important;
      inset: 0 !important;
    }
    html:not(.vs-is-builder) .ab-slider-slide img {
      display: block !important;
      width: 100% !important;
      height: auto !important;
      max-height: none !important;
      object-fit: contain !important;
    }

    /* إخفاء الهيرو بانر على الشاشات الكبيرة */
    @media (min-width: 1025px) {
      html:not(.vs-is-builder) .content_container:has(.ab-slider),
      html:not(.vs-is-builder) .ab-slider {
        display: none !important;
      }
    }

    /* إخفاء عناصر غير مرغوبة */
    html:not(.vs-is-builder) body h3.home_section_top_title,
    html:not(.vs-is-builder) body .home_section_top_title,
    html:not(.vs-is-builder) body .ab-footer-powered,
    html:not(.vs-is-builder) body .ab-pd-footer,
    html:not(.vs-is-builder) body .ab-floating-sidebar,
    html:not(.vs-is-builder) body .content_container:has(.category_card),
    html:not(.vs-is-builder) body .home_section_container:has(.category_card),
    html:not(.vs-is-builder) body div:has(> .min_value_carousel) {
      display: none !important;
    }

    /* تنسيق عناوين الأقسام */
    html:not(.vs-is-builder) .ab-categories .ab-reveal,
    html:not(.vs-is-builder) .ab-categories .ab-cat-card,
    html:not(.vs-is-builder) .ab-categories .ab-categories-title {
      opacity: 1 !important;
      transform: none !important;
      visibility: visible !important;
    }
    html:not(.vs-is-builder) .ab-categories .ab-categories-header:has(#ab-categories-heading:empty) {
      display: none !important;
    }
    html:not(.vs-is-builder) body .ab-pgrid-title {
      font-size: 17px !important;
      font-weight: 700 !important;
      color: #225C2A !important;
      line-height: 1.35 !important;
    }
    @media (min-width: 768px) {
      html:not(.vs-is-builder) body .ab-pgrid-title { font-size: 20px !important; }
    }

    /* الظهور التدريجي لأقسام الرئيسية */
    html:not(.vs-is-builder) .home_section_container { transition: opacity .35s ease; }
    html:not(.vs-is-builder) .home_section_container[data-vz="wait"] { opacity: 0; }
  `);

  /* ========================================================
   * 5) كروت المنتجات: الحدود، زر السلة الزجاجي، المعاينة باللمس، والأزرار
   * ======================================================== */
  vsCss(String.raw`
    html:not(.vs-is-builder) body .ab-pgrid-card {
      border: 1.5px solid #eaeaea !important;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04) !important;
      background-color: #f8f8f8 !important;
      overflow: hidden !important;
    }
    html:not(.vs-is-builder) body .ab-pgrid-card .ab-pgrid-info {
      background-color: #f8f8f8 !important;
      border-top: 1px solid #e2e8e2 !important;
    }

    .ab-pgrid-media,
    .ab-plist-media { position: relative !important; }

    /* زر السلة السريع الزجاجي */
    .vs-cart-btn {
      position: absolute;
      left: 10px;
      bottom: 10px;
      z-index: 4;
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
    .vs-cart-btn.is-busy { opacity: .6; pointer-events: none; }
    .vs-cart-btn.is-done {
      background: rgba(236, 251, 213, .85);
      color: #225C2A;
      pointer-events: none;
    }

    /* إظهار الصورة الثانية عند اللمس على الموبايل */
    @media (hover: none), (pointer: coarse) {
      html body .ab-pgrid-media .ab-pgrid-img-hover {
        display: block !important;
        position: absolute !important;
        inset: 0 !important;
        width: 100% !important;
        height: 100% !important;
        object-fit: cover !important;
        opacity: 0 !important;
        pointer-events: none !important;
        transition: opacity 0.25s ease !important;
      }
    }
    html body .ab-pgrid-card.vs-touch-hover .ab-pgrid-img-hover {
      display: block !important;
      opacity: 1 !important;
      visibility: visible !important;
      z-index: 2 !important;
    }
    html body .ab-pgrid-card.vs-touch-hover .ab-pgrid-img-primary {
      opacity: 0 !important;
      transition: opacity 0.25s ease !important;
    }

    /* أزرار عرض الكل وتحميل المزيد */
    html:not(.vs-is-builder) body .ab-pgrid-footer .ab-pgrid-viewall-btn,
    html:not(.vs-is-builder) body main.collection_container button[data-variant="slim"] {
      background: transparent !important;
      color: #225C2A !important;
      border: 1.5px solid #225C2A !important;
      border-radius: 10px !important;
      box-shadow: none !important;
      transition: background-color 0.2s ease, color 0.2s ease !important;
    }
    html:not(.vs-is-builder) body .ab-pgrid-footer .ab-pgrid-viewall-btn:hover,
    html:not(.vs-is-builder) body main.collection_container button[data-variant="slim"]:hover {
      background: #225C2A !important;
      color: #ffffff !important;
    }
  `);

  /* ========================================================
   * 6) صفحة المنتج: الأزرار، الشارات، الوصف، التقييمات، المخزون، شارات الثقة
   * ======================================================== */
  vsCss(String.raw`
    .ab-pd-name { line-height: 1.3 !important; }
    .checkout_btn,
    .add_to_cart_btn,
    .quantity_btn_container { border-radius: 12px !important; }

    .ab-breadcrumbs-list,
    .ab-breadcrumbs-item,
    .ab-breadcrumbs-item a,
    .ab-breadcrumbs-sep {
      font-size: 12px !important;
      color: #777 !important;
    }

    /* الشارات الذكية وشارة التغليف الآمن */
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

    /* أكورديون تفاصيل المنتج (مع إصلاح فتحه على الموبايل) */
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
    @media (max-width: 1024px) {
      .lq-desc-accordion-trigger { position: relative; z-index: 5; pointer-events: auto !important; touch-action: manipulation; }
      [id^="lq-desc-panel"].vz-open { display: block !important; visibility: visible !important; opacity: 1 !important; height: auto !important; max-height: none !important; overflow: visible !important; }
      [id^="lq-desc-panel"].vz-closed { display: none !important; }
    }

    /* تنسيق وصف المنتج */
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

    /* مراجعات العملاء (سلايدر أفقي مفتوح دائماً) */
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
    .ab-review-read-more { display: none !important; }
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
    .ab-reviews-rating-display { font-size: 17px !important; font-weight: 800 !important; color: #0f172a !important; }
    .ab-reviews-count { font-size: 11px !important; color: #64748b !important; }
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
    .ab-reviews-list::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }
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
    .ab-review-stars .ab-pd-star { width: 12px !important; height: 12px !important; }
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

    /* شارات الثقة في صفحة المنتج */
    .vs-trust {
      direction: rtl;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 6px;
      margin-top: 14px;
      padding: 10px 6px;
      background: #f7faf7;
      border: 1px solid #e3ece3;
      border-radius: 14px;
    }
    .vs-trust__item {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      text-align: center;
      padding: 0 4px;
      position: relative;
    }
    .vs-trust__item + .vs-trust__item::before {
      content: "";
      position: absolute;
      right: -3px;
      top: 15%;
      height: 70%;
      width: 1px;
      background: #dbe6db;
    }
    .vs-trust__icon {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: #ECFBD5;
      color: #225C2A;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .vs-trust__icon svg { width: 18px; height: 18px; }
    .vs-trust__text { font-size: 11px; font-weight: 700; line-height: 1.4; color: #1f3d24; }
    .vs-trust__text .vs-l1,
    .vs-trust__text .vs-l2 { display: inline; }
    @media (max-width: 768px) {
      html body .vs-trust { gap: 4px; padding: 10px 4px; }
      html body .vs-trust__item { gap: 6px; padding: 0 2px; }
      html body .vs-trust__text { font-size: 12px; line-height: 1.45; white-space: normal; }
      html body .vs-trust__text .vs-l1 { display: block; font-weight: 800; color: #1f3d24; }
      html body .vs-trust__text .vs-l2 { display: block; font-weight: 600; font-size: 11.5px; color: #4b6b50; }
    }
  `);

  /* ========================================================
   * 7) السلة الجانبية + صفحة إتمام الطلب + زر العودة للمتجر
   * ======================================================== */
  vsCss(String.raw`
    [data-cart="items-list"] {
      display: flex !important;
      flex-direction: column !important;
      align-items: center !important;
      width: 100% !important;
      margin: 0 !important;
    }
    header.sticky,
    header.sticky .checkout_header { background-color: #ffffff !important; }
    #checkout-order-summary-content { display: block !important; }
    #checkout-order-summary-toggle { display: none !important; }
    #checkout-order-summary { padding-top: 12px !important; }
    #checkout-order-summary #summary-heading { display: block !important; margin-top: 4px; }

    html body .checkout_header {
      display: flex !important;
      align-items: center !important;
      justify-content: space-between !important;
      padding-top: 12px !important;
      padding-bottom: 12px !important;
      gap: 12px !important;
    }
    .vs-ck-back {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 7px 14px;
      border-radius: 999px;
      border: 1.5px solid #225C2A;
      background: #f7faf7;
      color: #225C2A !important;
      font-size: 12.5px;
      font-weight: 700;
      text-decoration: none !important;
      white-space: nowrap;
      transition: background-color 0.2s ease, color 0.2s ease;
    }
    .vs-ck-back:hover { background: #225C2A; color: #ffffff !important; }
    .vs-ck-back svg { width: 15px; height: 15px; flex-shrink: 0; }
  `);

  /* ========================================================
   * 8) صفحة الشكر + الفوتر
   * ======================================================== */
  vsCss(String.raw`
    .thanks_container { margin-top: 0 !important; padding-top: 10px !important; padding-bottom: 10px !important; }
    .ab-thanks { min-height: auto !important; display: flex !important; align-items: center !important; justify-content: center !important; padding: 10px 16px !important; margin-top: 10px !important; }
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
      display: flex !important; align-items: center !important; justify-content: center !important;
      width: 72px !important; height: 72px !important; background: #ECFBD5 !important; border-radius: 50% !important;
      font-size: 36px !important; margin: 0 auto 16px !important; box-shadow: 0 4px 15px rgba(34, 92, 42, .12) !important;
    }
    .ab-thanks-custom-content h1:nth-child(2) {
      color: #225C2A !important; font-size: 22px !important; font-weight: 800 !important; margin-bottom: 16px !important; letter-spacing: -.3px !important;
    }
    .ab-thanks-custom-content .ql-editor { line-height: normal !important; padding: 0 !important; }
    .ab-thanks-custom-content h3 { font-size: 14px !important; font-weight: 500 !important; color: #4b5563 !important; line-height: 1.6 !important; margin: 4px 0 !important; text-align: center !important; }
    .ab-thanks-custom-content h3:last-of-type {
      background: #f7faf7 !important; border: 1px dashed rgba(34, 92, 42, .35) !important; border-radius: 12px !important;
      padding: 10px 14px !important; color: #225C2A !important; font-weight: 700 !important; margin-top: 14px !important;
    }
    .ab-thanks-home-btn {
      background: #225C2A !important; color: #fff !important; border: none !important; border-radius: 999px !important;
      padding: 12px 34px !important; font-size: 14px !important; font-weight: 700 !important; cursor: pointer !important;
      margin-top: 24px !important; box-shadow: 0 4px 14px rgba(34, 92, 42, .25) !important; transition: all .25s ease !important;
    }
    .ab-thanks-home-btn:hover { background: #194620 !important; transform: translateY(-2px) !important; box-shadow: 0 6px 20px rgba(34, 92, 42, .35) !important; }

    /* تفريغ الفوتر وحفظ مسافة الشريط السفلي */
    html:not(.vs-is-builder) body footer.ab-footer {
      background: transparent !important;
      border: none !important;
      box-shadow: none !important;
      padding: 0 !important;
      margin: 0 !important;
      height: 86px !important;
      min-height: 86px !important;
      overflow: hidden !important;
    }
    html:not(.vs-is-builder) body footer.ab-footer::before,
    html:not(.vs-is-builder) body footer.ab-footer::after,
    html:not(.vs-is-builder) body footer.ab-footer .ab-footer-main,
    html:not(.vs-is-builder) body footer.ab-footer .ab-footer-inner {
      display: none !important;
      content: none !important;
    }
    @media (max-width: 1024px) {
      html:not(.vs-is-builder) body footer.ab-footer {
        height: calc(86px + env(safe-area-inset-bottom, 0px)) !important;
        min-height: calc(86px + env(safe-area-inset-bottom, 0px)) !important;
      }
      html:not(.vs-is-checkout) body { padding-bottom: 0 !important; }
    }
  `);

  /* ========================================================
   * 9) الشريط السفلي للمتجر (#vz-bar) — مخفي تماماً في Checkout و Builder
   * ======================================================== */
  vsCss(String.raw`
    #vz-bar {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      z-index: 40;
      direction: rtl;
      background: #fff;
      border-top: 1px solid rgba(34, 92, 42, .14);
      box-shadow: 0 -4px 18px rgba(0, 0, 0, .08);
      padding: 6px 8px calc(6px + env(safe-area-inset-bottom, 0px));
    }
    html.vz-no-bar #vz-bar,
    html.vs-is-checkout #vz-bar,
    html.vs-is-builder #vz-bar,
    html:has(.builder-section-reset) #vz-bar {
      display: none !important;
    }
    #vz-bar .vz-in {
      max-width: 680px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 4px;
      align-items: end;
    }
    #vz-bar .vz-it {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 3px;
      padding: 6px 4px;
      border: 0;
      border-radius: 10px;
      background: transparent;
      color: #1f2937;
      font-size: 11px;
      font-weight: 600;
      line-height: 1.2;
      white-space: nowrap;
      text-decoration: none;
      cursor: pointer;
      -webkit-tap-highlight-color: transparent;
    }
    #vz-bar .vz-it.on { color: #225c2a; background: rgba(34, 92, 42, .08); }
    #vz-bar .vz-ic { position: relative; display: flex; align-items: center; justify-content: center; width: 24px; height: 24px; }
    #vz-bar svg { width: 21px; height: 21px; }
    #vz-bar .vz-count {
      position: absolute;
      top: -5px;
      left: -8px;
      min-width: 17px;
      height: 17px;
      padding: 0 4px;
      border-radius: 99px;
      background: #225c2a;
      color: #fff;
      font-size: 10px;
      font-weight: 700;
      line-height: 17px;
      text-align: center;
    }
    #vz-bar .vz-offer,
    #vz-bar .vz-offer.on { background: transparent; color: #c0453f; font-weight: 700; }
    #vz-bar .vz-offer .vz-ic {
      width: 44px;
      height: 44px;
      margin-top: -20px;
      border: 3px solid #fff;
      border-radius: 50%;
      color: #fff;
      background: linear-gradient(135deg, #d9534f, #ef8a5a);
      animation: vz-soft 2.8s ease-in-out infinite;
    }
    #vz-bar .vz-offer svg { width: 22px; height: 22px; }
    @keyframes vz-soft {
      0%, 100% { box-shadow: 0 0 0 0 rgba(217, 83, 79, .3); }
      50% { box-shadow: 0 0 0 6px rgba(217, 83, 79, 0); }
    }
    @media (prefers-reduced-motion: reduce) {
      #vz-bar .vz-offer .vz-ic { animation: none; }
    }
  `);

  /* ========================================================
   * 10) الأكواد التفاعلية الموحدة (JS)
   * ======================================================== */
  vsReady(function () {
    if (window.__vsUnifiedInit) return;
    window.__vsUnifiedInit = true;

    function isBuilderNow() {
      return (
        location.pathname.indexOf('/home-builder') !== -1 ||
        !!document.querySelector('.builder-section-reset')
      );
    }

    /* ---------- أ) إخفاء الهيدر عند النزول وإظهاره عند الصعود ---------- */
    (function initHeaderScroll() {
      var root = document.documentElement;
      var lastY = window.pageYOffset || 0;
      var hidden = false;
      var ticking = false;
      var DELTA = 8;
      var TOP_OFFSET = 80;

      function setHidden(v) {
        if (v === hidden) return;
        hidden = v;
        root.classList.toggle('ab-hdr-hidden', v);
      }

      function update() {
        ticking = false;
        if (isBuilderNow()) { setHidden(false); return; }
        var y = Math.max(window.pageYOffset || 0, 0);
        if (y < TOP_OFFSET) { setHidden(false); lastY = y; return; }
        if (Math.abs(y - lastY) < DELTA) return;
        setHidden(y > lastY);
        lastY = y;
      }

      window.addEventListener('scroll', function () {
        if (!ticking) { ticking = true; requestAnimationFrame(update); }
      }, { passive: true });
    })();

    /* ---------- ب) تحويل مباشر لصفحة الشراء + تقييد الهاتف لأرقام فقط ---------- */
    document.addEventListener('click', function (e) {
      if (isBuilderNow()) return;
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

    /* ---------- ج) الشارات الذكية في صفحة المنتج + فتح المراجعات ---------- */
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

    function openReviewsAccordion() {
      var item = document.querySelector('.lq-desc-accordion-item--reviews');
      var trigger = item && item.querySelector('.lq-desc-accordion-trigger');
      if (item && trigger && !item.dataset.vsOpened && (!item.classList.contains('ab-open') || trigger.getAttribute('aria-expanded') !== 'true')) {
        item.dataset.vsOpened = '1';
        trigger.click();
      }
    }

    /* ---------- د) إصلاح أكورديون الوصف على الموبايل ---------- */
    window.addEventListener('click', function (e) {
      var btn = e.target.closest && e.target.closest('.lq-desc-accordion-trigger');
      if (!btn || !matchMedia('(max-width:1024px)').matches) return;
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (!panel) return;
      var before = btn.getAttribute('aria-expanded') === 'true';
      setTimeout(function () {
        var now = btn.getAttribute('aria-expanded') === 'true';
        var open = now === before ? !before : now;
        btn.setAttribute('aria-expanded', String(open));
        if (open) panel.removeAttribute('hidden');
        panel.classList.toggle('vz-open', open);
        panel.classList.toggle('vz-closed', !open);
      }, 60);
    }, true);

    /* ---------- هـ) شارات الثقة في صفحة المنتج + زر العودة في Checkout ---------- */
    var TRUST_ITEMS = [
      { a: 'معاينة', b: 'عند الاستلام', shapes: [{ t: 'path', a: { d: 'M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z' } }, { t: 'path', a: { d: 'm9 12 2 2 4-4' } }] },
      { a: 'الدفع', b: 'عند الاستلام', shapes: [{ t: 'rect', a: { x: 2, y: 6, width: 20, height: 12, rx: 2 } }, { t: 'circle', a: { cx: 12, cy: 12, r: 2.5 } }, { t: 'path', a: { d: 'M6 12h.01M18 12h.01' } }] },
      { a: 'استبدال', b: 'خلال 14 يوم', shapes: [{ t: 'path', a: { d: 'M3 12a9 9 0 0 1 15-6.7L21 8' } }, { t: 'path', a: { d: 'M21 3v5h-5' } }, { t: 'path', a: { d: 'M21 12a9 9 0 0 1-15 6.7L3 16' } }, { t: 'path', a: { d: 'M3 21v-5h5' } }] }
    ];

    function buildTrustBox() {
      var box = document.createElement('div');
      box.className = 'vs-trust';
      for (var i = 0; i < TRUST_ITEMS.length; i++) {
        var it = TRUST_ITEMS[i];
        var item = document.createElement('div');
        item.className = 'vs-trust__item';
        var ic = document.createElement('span');
        ic.className = 'vs-trust__icon';
        ic.appendChild(makeSvg(it.shapes, '2'));
        var tx = document.createElement('span');
        tx.className = 'vs-trust__text';
        tx.setAttribute('aria-label', it.a + ' ' + it.b);
        var l1 = document.createElement('span'); l1.className = 'vs-l1'; l1.textContent = it.a;
        var l2 = document.createElement('span'); l2.className = 'vs-l2'; l2.textContent = it.b;
        tx.appendChild(l1);
        tx.appendChild(document.createTextNode(' '));
        tx.appendChild(l2);
        item.appendChild(ic);
        item.appendChild(tx);
        box.appendChild(item);
      }
      return box;
    }

    function tickTrust() {
      var existing = document.querySelector('.vs-trust');
      var onProduct = location.pathname.indexOf('/products/') !== -1;
      var buy = document.querySelector('.checkout_btn');
      if (!onProduct || !buy || !buy.parentElement) {
        if (existing) existing.remove();
        return;
      }
      var wrap = buy.parentElement;
      if (existing && existing.previousElementSibling === wrap) return;
      if (existing) existing.remove();
      wrap.insertAdjacentElement('afterend', buildTrustBox());
    }

    function addCheckoutBackBtn() {
      var header = document.querySelector('.checkout_header');
      if (!header || header.querySelector('.vs-ck-back')) return;
      var a = document.createElement('a');
      a.href = '/';
      a.className = 'vs-ck-back';
      var txt = document.createElement('span');
      txt.textContent = 'العودة للمتجر';
      a.appendChild(txt);
      a.appendChild(makeSvg([
        { t: 'path', a: { d: 'M19 12H5' } },
        { t: 'path', a: { d: 'm12 19-7-7 7-7' } }
      ], '2.2'));
      header.appendChild(a);
    }

    /* ---------- و) زر السلة السريع على كروت المنتجات ---------- */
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

    /* ---------- ز) المعاينة باللمس لكروت المنتجات على الموبايل ---------- */
    (function initTouchHover() {
      var activeCard = null;
      var clearTimer = null;
      function clearHover(delay) {
        if (clearTimer) { clearTimeout(clearTimer); clearTimer = null; }
        if (!activeCard) return;
        var target = activeCard;
        if (delay) {
          clearTimer = setTimeout(function () {
            target.classList.remove('vs-touch-hover');
            if (activeCard === target) activeCard = null;
          }, delay);
        } else {
          target.classList.remove('vs-touch-hover');
          activeCard = null;
        }
      }
      document.addEventListener('touchstart', function (e) {
        if (e.target.closest('.vs-cart-btn')) return;
        var card = e.target.closest('.ab-pgrid-card');
        if (!card || !card.querySelector('.ab-pgrid-img-hover')) { clearHover(0); return; }
        if (activeCard && activeCard !== card) activeCard.classList.remove('vs-touch-hover');
        if (clearTimer) { clearTimeout(clearTimer); clearTimer = null; }
        var hoverImg = card.querySelector('.ab-pgrid-img-hover');
        if (hoverImg && hoverImg.loading === 'lazy') hoverImg.loading = 'eager';
        card.classList.add('vs-touch-hover');
        activeCard = card;
      }, { passive: true });
      document.addEventListener('touchend', function () { clearHover(350); }, { passive: true });
      document.addEventListener('touchcancel', function () { clearHover(0); }, { passive: true });
    })();

    /* ---------- ح) الشريط السفلي (#vz-bar) ---------- */
    var OFFERS_URL = '/collections/discounts';
    var BEST_URL = '/collections/best-selling';

    function vzIcon(paths) {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths + '</svg>';
    }
    function vzLink(url, label, paths, cls) {
      return '<a class="vz-it ' + (cls || '') + '" href="' + url + '" data-r="' + url + '"><span class="vz-ic">' + vzIcon(paths) + '</span><span>' + label + '</span></a>';
    }
    function syncBottomBar() {
      if (isBuilderNow()) {
        document.documentElement.classList.add('vs-is-builder');
        var oldBar = document.getElementById('vz-bar');
        if (oldBar) oldBar.remove();
        return;
      }

      var isCk = location.pathname.indexOf('/checkout') === 0;
      document.documentElement.classList.toggle('vz-no-bar', isCk);
      document.documentElement.classList.toggle('vs-is-checkout', isCk);

      var nav = document.getElementById('vz-bar');
      if (!nav && document.body) {
        nav = document.createElement('nav');
        nav.id = 'vz-bar';
        nav.setAttribute('aria-label', 'شريط التنقل السفلي');
        nav.innerHTML = '<div class="vz-in">' +
          vzLink('/', 'الرئيسية', '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>') +
          vzLink('/collections', 'الأقسام', '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>') +
          vzLink(OFFERS_URL, 'العروض', '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>', 'vz-offer') +
          '<button type="button" class="vz-it vz-cart" aria-label="سلة التسوق"><span class="vz-ic">' + vzIcon('<path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>') + '<span class="vz-count" hidden></span></span><span>السلة</span></button>' +
          vzLink(BEST_URL, 'الأكثر مبيعاً', '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z"/>') +
          '</div>';
        document.body.appendChild(nav);
        nav.addEventListener('click', function (e) {
          if (e.target.closest('.vz-cart')) {
            var c = document.querySelector('#eo-header .cart-btn');
            if (c) c.click();
            else (document.querySelector('[data-store-header]') || document).dispatchEvent(new CustomEvent('cart-click', { bubbles: true }));
            return;
          }
          var a = e.target.closest('a[data-r]');
          if (a && window.next && window.next.router) {
            e.preventDefault();
            window.next.router.push(a.getAttribute('data-r'));
          }
        });
      }

      if (!nav) return;
      var path = location.pathname.replace(/\/+$/, '') || '/';
      nav.querySelectorAll('a[data-r]').forEach(function (a) {
        a.classList.toggle('on', a.getAttribute('data-r') === path);
      });
      var src = document.getElementById('header-cart-count');
      var num = src && !src.hidden ? parseInt(src.textContent, 10) : 0;
      var count = nav.querySelector('.vz-count');
      if (count) {
        count.hidden = !(num > 0);
        count.textContent = num > 0 ? num : '';
      }
    }

    /* ---------- ط) الظهور التدريجي لأقسام الرئيسية ---------- */
    (function initProgressiveReveal() {
      var start = Date.now(), since = Date.now();
      var timer = setInterval(function () {
        if (isBuilderNow()) {
          document.querySelectorAll('.home_section_container').forEach(function (s) { s.dataset.vz = 'show'; });
          clearInterval(timer);
          return;
        }
        var list = document.querySelectorAll('.home_section_container');
        var done = Date.now() - start > 8000, next = null;
        list.forEach(function (s) {
          if (done) { s.dataset.vz = 'show'; return; }
          if (s.dataset.vz === 'show') return;
          s.dataset.vz = 'wait';
          if (!next) next = s;
        });
        if (next && (next.textContent.trim() || Date.now() - since > 1800)) {
          next.dataset.vz = 'show';
          since = Date.now();
        }
        if (done || (list.length > 0 && Array.prototype.every.call(list, function (s) { return s.dataset.vz === 'show'; }))) {
          clearInterval(timer);
        }
      }, 120);
    })();

    /* ---------- ي) المراقب الموحّد (مجمّع عبر rAF لعدم إبطاء المتصفح) ---------- */
    var scheduled = false;
    function runAll() {
      scheduled = false;
      if (isBuilderNow()) {
        document.documentElement.classList.add('vs-is-builder');
        var bar = document.getElementById('vz-bar');
        if (bar) bar.remove();
        return;
      }
      injectBadges();
      openReviewsAccordion();
      initQuickCartButtons();
      tickTrust();
      addCheckoutBackBtn();
      syncBottomBar();
    }

    function scheduleRun() {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(runAll);
    }

    runAll();
    window.addEventListener('popstate', scheduleRun);
    new MutationObserver(scheduleRun).observe(document.body, { childList: true, subtree: true });
  });
})();