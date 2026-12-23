// Release number: raise it together with version.json, the ?v= numbers in index.html and CACHE_NAME in sw.js.
const APP_BUILD = 76;

// If a phone keeps an older copy (installed app, browser cache), fetch the current release number
// and, when it is newer, clear the stored copy and reload once.
(function keepFresh() {
    if (!('fetch' in window) || location.protocol === 'file:') return;
    const check = () => fetch('version.json?t=' + Date.now(), { cache: 'no-store' })
        .then(r => r.ok ? r.json() : null)
        .then(async v => {
            if (!v || !(Number(v.build) > APP_BUILD)) return;
            if (window.__appReloading) return;
            const key = 'sales_calc_refreshed_to_' + v.build;
            try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, '1'); } catch (e) { /* ignore */ }
            try {
                if (navigator.serviceWorker) { const regs = await navigator.serviceWorker.getRegistrations(); await Promise.all(regs.map(r => r.update().catch(() => null))); }
                if (window.caches) { const keys = await caches.keys(); await Promise.all(keys.map(k => caches.delete(k))); }
            } catch (e) { /* ignore */ }
            window.__appReloading = true;
            location.reload();
        }).catch(() => null);
    window.addEventListener('load', () => setTimeout(check, 1500));
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
})();

// Translations Dictionary
const translations = {
    ar: {
        title: "حاسبة الدهمشي الذكية",
        subtitle: "أداة حسابات المبيعات الذكية ومشاركتها مع العملاء",
        contactPrefix: "للتواصل : للاقتراحات أو الملاحظات على البريد الإلكتروني :",
        contactShort: "للتواصل للاقتراحات أو الملاحظات",
        contactCopied: "تم نسخ البريد الإلكتروني",
        contactCopyTitle: "نسخ البريد الإلكتروني",
        productsTitle: "المنتجات والأسعار",
        addProduct: "إضافة منتج",
        productPlaceholder: "اسم المنتج (اختياري)",
        unitPrice: "سعر الوحدة",
        quantity: "الكمية",
        currency: "العملة:",
        customCurrencyLabel: "اكتب العملة المخصصة",
        customCurrencyPlaceholder: "مثال: يورو",
        applyVat: "الضريبة:",
        discountsTitle: "سلسلة الخصومات",
        addDiscount: "إضافة خصم",
        percentDiscount: "خصم نسبة (%)",
        fixedDiscount: "خصم مبلغ ثابت",
        fixedDiscountHint: "يُخصم {v} {c} من كل وحدة × {q} وحدة = {t} {c}",
        fixedDiscountHintNoQty: "يُخصم هذا المبلغ من كل وحدة، ويُضرب في إجمالي كمية المجموعة",
        loginSubtitle: "سجّل دخولك لإدارة الحاسبة وإعداداتها",
        loginFoot: "للموظفين المصرّح لهم فقط",
        loginCapsOn: "زر الأحرف الكبيرة (Caps Lock) مفعّل",
        loginShowPassword: "إظهار كلمة المرور",
        setupHeader: "إعداد حساب المدير",
        setupSubtitle: "أول مرة: أدخل رمز الإعداد ثم اختر اسم مستخدم وكلمة مرور قوية",
        setupSubmit: "إنشاء حساب المدير",
        lblSetupCode: "رمز الإعداد",
        lblPasswordConfirm: "تأكيد كلمة المرور",
        cpHeader: "تغيير كلمة المرور",
        cpCurrent: "كلمة المرور الحالية",
        cpNew: "كلمة المرور الجديدة (8 أحرف على الأقل)",
        cpConfirm: "تأكيد كلمة المرور الجديدة",
        cpSubmit: "تغيير كلمة المرور",
        resUnitPrice: "سعر الوحدة:",
        resQuantity: "الكمية:",
        resOriginalTotal: "إجمالي السعر الأصلي:",
        stepLabel: "الخطوة",
        resTotalDiscount: "إجمالي مبلغ الخصم:",
        resEffectiveDiscount: "النسبة الفعلية الكلية للخصم:",
        resPriceBeforeVat: "السعر بعد الخصم (قبل الضريبة):",
        resVatLabel: "ضريبة القيمة المضافة",
        resFinalPriceVat: "السعر النهائي الصافي (شامل الضريبة):",
        resFinalPriceNoVat: "السعر النهائي الصافي:",
        btnCopyReport: "نسخ التقرير المنسق",
        toastSuccess: "تم نسخ التقرير بنجاح! 🎉",
        noDiscounts: "لا توجد خطوات حسابية حالياً.",
        noProducts: "لا توجد منتجات مضافة. اضغط على 'إضافة منتج' للبدء.",
        signature: "عمل : يوسف عيد الدهمشي",
        shareReportTitle: "تقرير بنتيجة المعادلة",
        shareProductsHeader: "المنتجات:",
        shareDiscountsHeader: "الخصومات المطبقة بالتسلسل:",
        shareOriginalTotal: "إجمالي السعر الأصلي:",
        shareTotalSaved: "إجمالي مبلغ الوفر:",
        shareEffectivePct: "نسبة الخصم الكلية الفعلية:",
        shareBeforeVat: "السعر قبل الضريبة:",
        shareVat: "ضريبة القيمة المضافة",
        shareFinalPriceVat: "السعر النهائي الصافي (شامل الضريبة):",
        shareFinalPriceNoVat: "السعر النهائي الصافي:",
        calcAppLabel: "صادر من حاسبة الدهمشي الذكية",
        optSAR: "ريال سعودي (SAR)",
        optQAR: "ريال قطري (QAR)",
        optEGP: "جنيه مصري (EGP)",
        optAED: "درهم إماراتي (AED)",
        optKWD: "دينار كويتي (KWD)",
        optUSD: "دولار أمريكي ($)",
        optCustom: "أخرى (مخصص)",
        presetTitle: "نمط الخصم المعتمد",
        savePreset: "حفظ النمط",
        presetNamePlaceholder: "اسم النمط الجديد...",
        presetDefaultName: "نمط مخصص",
        defaultPreset1: "الخصم المعتمد 1",
        defaultPreset2: "الخصم المعتمد 2",
        addPercentDiscount: "خصم نسبة",
        addFixedDiscount: "خصم مبلغ",
        themeLabel: "المظهر:",
        themeRoyalDark: "داكن ملكي",
        themeLuxuryGold: "ذهبي فاخر",
        themeEmeraldGreen: "أخضر زمردي",
        themeClassicBlue: "أزرق كلاسيكي",
        themeElegantLight: "مضيء أنيق",
        themeWarehouseLight: "فاتح المستودع",
        headerCreator: "عمل : يوسف عيد الدهمشي",
        visitorCountLabel: "عدد زوار الحاسبة",
        usageCountLabel: "عدد مستخدمي البرنامج",
        addGroup: "إضافة مجموعة",
        groupPlaceholder: "اسم المجموعة (مثل: المجموعة الأولى)",
        groupsSectionTitle: "المجموعات والخصومات",
        groupTitle: "المجموعة",
        grandTotalHeader: "الإجمالي العام الكلي",
        grandOriginalTotal: "إجمالي السعر الأصلي الكلي:",
        grandTotalSaved: "إجمالي مبلغ الوفر الكلي:",
        grandPriceBeforeVat: "السعر الإجمالي قبل الضريبة:",
        grandFinalPriceVat: "السعر النهائي الكلي (شامل الضريبة):",
        grandFinalPriceNoVat: "السعر النهائي الكلي:",
        navLogin: "دخول الموظف",
        navLogout: "تسجيل الخروج",
        navSettings: "إعدادات الإدارة",
        loginHeader: "تسجيل دخول الموظف",
        lblUsername: "اسم المستخدم",
        lblPassword: "كلمة المرور",
        errLogin: "خطأ في اسم المستخدم أو كلمة المرور",
        btnLoginSubmit: "دخول",
        settingsHeader: "إعدادات الإدارة",
        settingsGeneral: "الإعدادات العامة",
        settingsShowProducts: "تفعيل مقترحات قائمة مكيفات جري في البحث",
        settingsLockTheme: "تثبيت مظهر موحد للحاسبة",
        settingsUserMgmt: "إدارة الموظفين والصلاحيات",
        permQuotation: "صلاحية تجهيز عرض سعر",
        btnAddUser: "إضافة موظف",
        quotationTitle: "عرض سعر رسمي",
        btnCreateQuotation: "تجهيز عرض سعر",
        errNoQuotationPermission: "عذراً، تحتاج إلى صلاحية من الإدارة لتجهيز عرض السعر. يرجى تسجيل الدخول بحساب موظف مصرح له.",
        errNotLoggedIn: "يرجى تسجيل الدخول لتجهيز عرض السعر.",
        footerCompany: "الشركة الأساسية - فرع حفر الباطن",
        pdfReportTitle: "تقرير نتائج الحسابات",
        pdfHeaderTitle: "تقرير حساب المبيعات والخصومات",
        btnCreateResultsPdf: "تصدير النتيجة PDF",
        btnAbout: "حول البرنامج",
        aboutHeader: "حول حاسبة الدهمشي الذكية",
        addTerm: "إضافة شرط",
        expandAll: "إلغاء الطي",
        collapseAllExceptFirst: "طي الكل",
        resetCalculation: "مسح العملية",
        resetCalculationHint: "مسح كل المجموعات والبدء بعملية حسابية جديدة",
        resetCalculationConfirm: "سيتم مسح جميع المجموعات والمنتجات والخصومات، والإبقاء على مجموعة واحدة فارغة. هل تريد المتابعة؟",
        resetCalculationDone: "تم مسح العملية. المجموعة جاهزة لعملية جديدة ✨",
        settingsProgramTitle: "اسم البرنامج:",
        settingsProgramSubtitle: "الجملة التي أسفل العنوان:",
        settingsProgramSubtitlePlaceholder: "مثال: أداة حسابات المبيعات الذكية ومشاركتها مع العملاء",
        settingsTitleHint: "اتركهما فارغين لاستخدام النص الافتراضي. تظهر التعديلات للجميع بعد «حفظ واعتماد التعديلات».",
        settingsProgramTitlePlaceholder: "مثال: حاسبة الدهمشي الذكية",
        settingsProgramTitleEn: "اسم البرنامج بالإنجليزي:",
        settingsProgramSubtitleEn: "الجملة أسفل العنوان بالإنجليزي:",
        settingsEnTitleHint: "تظهر عند تحويل الحاسبة إلى English. إن تُركت فارغة يظهر النص الإنجليزي الافتراضي.",
        tutorialCardLabel: "شرح البرنامج",
        tutorialSelectPlaceholder: "القائمة",
        tutProduct: "إضافة منتج وحذفه",
        tutDiscount: "إضافة نسبة وحذفها",
        tutGroup: "إضافة مجموعة وحذفها",
        tutPdf: "تصدير النتيجة إلى ملف PDF",
        tutQuote: "عرض سعر",
        tutCopy: "نسخ التقرير المنسق",
        settingsSuggestions: "إدارة مقترحات المنتجات",
        btnAddSuggestion: "إضافة",
        backupSuggestionsLabel: "نسخة احتياطية للمقترحات:",
        btnDownloadSuggestions: "تنزيل النسخة",
        btnUploadSuggestions: "استيراد النسخة",
        settingsBackupRestoreHeader: "نسخ احتياطي واستيراد إعدادات البرنامج كاملة",
        settingsBackupRestoreDesc: "تصدير جميع الإعدادات الحالية (الموظفين، روابط الشروحات، مقترحات المنتجات، وإعدادات المظهر) إلى ملف خارجي، للتمكن من استعادتها بسهولة عند تحديث البرنامج أو تغيير الجهاز.",
        btnExportSettings: "تصدير الإعدادات (JSON)",
        btnImportSettings: "استيراد الإعدادات (JSON)",
        btnSaveAdminSettings: "حفظ واعتماد التعديلات",
        settingsTutorialLinks: "إدارة روابط شروحات البرنامج",
        btnAddTutorialLink: "إضافة رابط شرح",
        settingsCustomVideos: "شروحات الفيديو الإضافية",
        btnAddCustomVideo: "إضافة فيديو شرح",
        otherVideosTitle: "جميع شروحات الفيديو:",
        dashboardTitle: "تحليل وهيكل الصفقة المالية",
        legendNetPrice: "الصافي الفعلي:",
        legendVat: "الضريبة المضافة:",
        legendSaved: "مبلغ التوفير:",
        btnExportCSV: "تصدير إكسل (CSV)",
        btnSaveProject: "حفظ المشروع (JSON)",
        btnLoadProject: "استيراد مشروع (JSON)",
        importSuccess: "تم استيراد المشروع بنجاح! 🎉",
        importError: "فشل في استيراد المشروع. تأكد من صحة الملف.",
        noGroupData: "لا توجد بيانات صالحة للتصدير.",
        btnShowDetailedReport: "عرض التقرير والتحليل التفصيلي 📊",
        btnHideDetailedReport: "إخفاء التقرير والتحليل التفصيلي 📊",
        settingsButtonsVisibility: "إعدادات ظهور أزرار العمليات الكبرى",
        btnWhatsAppSendPdf: "إرسال عبر واتساب",
        btnDownloadPdf: "تنزيل PDF",
        btnCompareItems: "مقارنة الأصناف",
        btnReceiptImage: "صورة الإيصال",
        btnWaFile: "واتساب: ملف PDF",
        btnWaFileHint: "للجوال · يرسل الملف نفسه",
        btnWaLink: "واتساب: رابط PDF",
        btnWaLinkHint: "للكمبيوتر · يفتح واتساب ويب برابط",
        forYourDevice: "مناسب لجهازك",
        btnPrintOnly: "طباعة",
        waAlertTitle: "تنبيه لمستخدم الحاسبة",
        waAlertBody: "سيتم الآن فتح نافذة طباعة التقرير لحفظه كملف PDF على جهازك أولاً. بعد حفظ الملف، يرجى إرفاقه وإرساله يدوياً للعميل في محادثة الواتساب التي ستفتح تلقائياً.",
        smartImportBtn: "القارئ الذكي ✨",
        smartImportHeader: "القارئ الذكي للطلبات ✨",
        tabTextTitle: "استيراد نصي (الواتساب)",
        tabVoiceTitle: "الإملاء الصوتي الذكي 🎙️",
        textImportDesc: "انسخ قائمة الطلبات من الواتساب (سواء كانت سطرية، مفصولة بفواصل، أو بكلمة \"و\") والصقها هنا:",
        textImportPlaceholder: "مثال: مكيف جري 3 طن عدد 5 بسعر كذا ، مكيف بيسك كاسيت طنين عدد 15 بسعر كذا ، مكيف فيشر سبلت 3 طن عدد 12 بسعر كذا ، مكيف فوجي 2 طن عدد 30 سعر كذا",
        voiceImportDesc: "انقر على الميكروفون وابدأ بنطق أسماء المنتجات (مثال: \"مكيف جري 3 طن عدد 5 سعر 2000\"): ",
        voiceStatusReady: "مستعد للتسجيل...",
        voiceStatusListening: "جاري الاستماع... تحدث الآن 🎙️",
        voiceStatusProcessing: "جاري معالجة الصوت...",
        voiceStatusError: "حدث خطأ في التسجيل الصوتي.",
        voiceStatusUnsupported: "متصفحك الحالي لا يدعم التعرف الصوتي.",
        tabAudioFileTitle: "رفع مقطع صوتي 🎵",
        audioFileDesc: "قم برفع وتسجيل مقطع صوتي من الواتساب أو الجهاز لتفريغه آلياً والتأكد من سلامة الطلبات:",
        btnSelectAudioFile: "اضغط هنا أو اسحب مقطع صوتي من الواتساب / الجهاز",
        audioSupportedFormats: "الصيغ المدعومة: MP3, OGG, M4A, OPUS, WAV, WEBM",
        btnChangeAudio: "تغيير المقطع",
        lblAudioSpeed: "سرعة التسمع:",
        btnAudioTranscribeAuto: "تفريغ الصوت آلياً ⚡",
        audioLinkInputLabel: "أو أدخل رابط مقطع صوتي مباشر / أي رابط (تفريغ صوتي من الرابط 🔗):",
        audioUrlInputPlaceholder: "https://example.com/audio.mp3 أو رابط Google Drive...",
        btnTranscribeUrl: "تفريغ من الرابط ⚡",
        audioTranscribeDesc: "مربع تفريغ النص الصوتي (تأكد من سلامة التفريغ والتعديل عليه بكل سهولة):",
        audioTranscribePlaceholder: "النص المفرغ من المقطع الصوتي سيظهر هنا تلقائياً، أو يمكنك كتابته وتعديله مباشرةً...",
        audioFileLoaded: "تم تحميل المقطع الصوتي بنجاح!",
        noAudioFileSelected: "لم يتم اختيار مقطع صوتي بعد...",
        voiceStatusTranscribing: "جاري استماع وتفريغ المقطع الصوتي...",
        parsedPreviewTitle: "المنتجات المستخرجة للمعاينة:",
        noImportItemsYet: "لم يتم استخراج أي منتجات بعد...",
        btnImportConfirm: "تأكيد وإدراج للتسعير",
        btnImportCancel: "إلغاء",
        settingsDisableOffline: "تعطيل العمل بالبرنامج بدون اتصال بالإنترنت",
        settingsCalcHistory: "وضع الحاسبة: تفعيل سجل آخر العمليات",
        settingsCalcProducts: "وضع الحاسبة: تفعيل قائمة الأصناف وأسعارها في نافذة السعر",
        settingsCalcProductsHint: "لإظهار سعر الصنف اكتبه بعد الاسم بخط عمودي، مثال: مكيف سبليت 18 | 2350. تظهر فقط إذا كان خيار «إظهار قائمة الأصناف» مفعّلاً.",
        settingsCalcClearConfirm: "وضع الحاسبة: طلب تأكيد قبل مسح العملية",
        settingsViewMode: "وضع العرض للزوار",
        settingsViewModeHint: "عند القفل يختفي زر التبديل بين الوضعين، والمدير بعد الدخول يرى الوضعين دائماً",
        viewModeFree: "حرية الاختيار بين الوضعين",
        viewModeCalc: "وضع الحاسبة فقط",
        viewModeDetailed: "الوضع المفصّل فقط",
        settingsCalcGuide: "وضع الحاسبة: اقتراح الخطوة التالية بعد الخصم (ماذا بعد؟ والإرسال)",
        offlineBlockedTitle: "عذراً، العمل بدون إنترنت معطل",
        offlineBlockedDesc: "تم إيقاف صلاحية استخدام هذا التطبيق بدون اتصال بالإنترنت من قبل الإدارة. يرجى الاتصال بالإنترنت للمتابعة.",
        targetFinalPriceLabel: "تعديل مبلغ النتيجة النهائية مباشرة (حاسبة الخصم العكسي ⚡):",
        btnApplyReverseDiscount: "تطبيق الخصم على الحسابات ⚡"
    },
    en: {
        title: "Al Dahmashy Smart Calculator",
        subtitle: "The smart calculator that makes sales representatives' work easier",
        contactPrefix: "Contact: for suggestions or feedback email:",
        contactShort: "Contact us for suggestions or feedback",
        contactCopied: "Email copied",
        contactCopyTitle: "Copy email address",
        productsTitle: "Products & Prices",
        addProduct: "Add Product",
        productPlaceholder: "Product Name (Optional)",
        unitPrice: "Unit Price",
        quantity: "Qty",
        currency: "Currency:",
        customCurrencyLabel: "Type Custom Currency",
        customCurrencyPlaceholder: "e.g. Euro",
        applyVat: "Tax:",
        discountsTitle: "Sequential Discounts",
        addDiscount: "Add Discount",
        addPercentDiscount: "+ Percent",
        addFixedDiscount: "+ Amount",
        percentDiscount: "Percent Discount (%)",
        fixedDiscount: "Fixed Amount Discount",
        fixedDiscountHint: "{v} {c} off each unit × {q} units = {t} {c}",
        fixedDiscountHintNoQty: "This amount is deducted from each unit and multiplied by the group's total quantity",
        loginSubtitle: "Sign in to manage the calculator and its settings",
        loginFoot: "Authorized staff only",
        loginCapsOn: "Caps Lock is on",
        loginShowPassword: "Show password",
        setupHeader: "Set up the admin account",
        setupSubtitle: "First time: enter the setup code, then choose a username and a strong password",
        setupSubmit: "Create admin account",
        lblSetupCode: "Setup code",
        lblPasswordConfirm: "Confirm password",
        cpHeader: "Change password",
        cpCurrent: "Current password",
        cpNew: "New password (at least 8 characters)",
        cpConfirm: "Confirm new password",
        cpSubmit: "Change password",
        resUnitPrice: "Unit Price:",
        resQuantity: "Quantity:",
        resOriginalTotal: "Original Total Price:",
        stepLabel: "Step",
        resTotalDiscount: "Total Discount Value:",
        resEffectiveDiscount: "Effective Total Discount:",
        resPriceBeforeVat: "Price after Discount (before VAT):",
        resVatLabel: "Value Added Tax",
        resFinalPriceVat: "Final Net Price (incl. VAT):",
        resFinalPriceNoVat: "Final Net Price:",
        btnCopyReport: "Copy Formatted Report",
        toastSuccess: "Report copied successfully! 🎉",
        noDiscounts: "No calculation steps currently.",
        noProducts: "No products added. Click 'Add Product' to start.",
        signature: "Made by: Yousef Eid Al Dahmashy",
        shareReportTitle: "Equation Result Report",
        shareProductsHeader: "Products:",
        shareDiscountsHeader: "Applied Sequential Discounts:",
        shareOriginalTotal: "Original Total Price:",
        shareTotalSaved: "Total Amount Saved:",
        shareEffectivePct: "Effective Discount Rate:",
        shareBeforeVat: "Price before VAT:",
        shareVat: "VAT",
        shareFinalPriceVat: "Final Net Price (incl. VAT):",
        shareFinalPriceNoVat: "Final Net Price:",
        calcAppLabel: "Issued by Al Dahmashy Smart Calculator",
        optSAR: "Saudi Riyal (SAR)",
        optQAR: "Qatari Riyal (QAR)",
        optEGP: "Egyptian Pound (EGP)",
        optAED: "UAE Dirham (AED)",
        optKWD: "Kuwaiti Dinar (KWD)",
        optUSD: "US Dollar ($)",
        optCustom: "Other (Custom)",
        presetTitle: "Discount Template",
        savePreset: "Save Current",
        presetNamePlaceholder: "New template name...",
        presetDefaultName: "Custom Template",
        defaultPreset1: "Approved Discount 1",
        defaultPreset2: "Approved Discount 2",
        themeLabel: "Theme:",
        themeRoyalDark: "Royal Dark",
        themeLuxuryGold: "Luxury Gold",
        themeEmeraldGreen: "Emerald Green",
        themeClassicBlue: "Classic Blue",
        themeElegantLight: "Elegant Light",
        themeWarehouseLight: "Warehouse Light",
        headerCreator: "Made by: Yousef Eid Al Dahmashy",
        visitorCountLabel: "Calculator Visitors",
        usageCountLabel: "Calculator Users",
        addGroup: "Add Group",
        groupPlaceholder: "Group Name (e.g. Group One)",
        groupsSectionTitle: "Groups & Discounts",
        groupTitle: "Group",
        grandTotalHeader: "Grand Total",
        grandOriginalTotal: "Grand Original Total:",
        grandTotalSaved: "Grand Total Saved:",
        grandPriceBeforeVat: "Grand Total before VAT:",
        grandFinalPriceVat: "Grand Final Net (incl. VAT):",
        grandFinalPriceNoVat: "Grand Final Net Price:",
        navLogin: "Employee Login",
        navLogout: "Logout",
        navSettings: "Admin Settings",
        loginHeader: "Employee Login",
        lblUsername: "Username",
        lblPassword: "Password",
        errLogin: "Invalid username or password",
        btnLoginSubmit: "Login",
        settingsHeader: "Admin Settings",
        settingsGeneral: "General Settings",
        settingsShowProducts: "Enable Gree AC autocomplete suggestions",
        settingsLockTheme: "Lock global theme for all users",
        settingsUserMgmt: "Staff & Permissions Management",
        permQuotation: "Can create quotations",
        btnAddUser: "Add Employee",
        quotationTitle: "Official Quotation",
        btnCreateQuotation: "Create Quotation",
        errNoQuotationPermission: "Access Denied. You need management permission to generate quotations. Please log in with an authorized employee account.",
        errNotLoggedIn: "Please log in to generate quotations.",
        footerCompany: "Al-Asasiya Company - Hafar Al-Batin Branch",
        pdfReportTitle: "Calculation Results Report",
        pdfHeaderTitle: "Sales & Discount Calculation Report",
        btnCreateResultsPdf: "Export Results PDF",
        btnAbout: "About App",
        aboutHeader: "About Al Dahmashy Smart Calculator",
        addTerm: "Add Term",
        expandAll: "Expand All",
        collapseAllExceptFirst: "Collapse All",
        resetCalculation: "Clear All",
        resetCalculationHint: "Clear all groups and start a new calculation",
        resetCalculationConfirm: "All groups, products and discounts will be cleared, leaving one empty group. Continue?",
        resetCalculationDone: "Calculation cleared. Ready for a new one ✨",
        settingsProgramTitle: "Program Name:",
        settingsProgramSubtitle: "Line under the title:",
        settingsProgramSubtitlePlaceholder: "e.g. Smart Sales Calculations & Client Sharing Tool",
        settingsTitleHint: "Leave both empty to use the default text. Changes reach everyone after \"Save & Apply Changes\".",
        settingsProgramTitlePlaceholder: "e.g. Al Dahmashy Smart Calculator",
        settingsProgramTitleEn: "Program Name (English):",
        settingsProgramSubtitleEn: "Line under the title (English):",
        settingsEnTitleHint: "Shown when the calculator is switched to English. Leave empty to use the default English text.",
        tutorialCardLabel: "App Tutorials",
        tutorialSelectPlaceholder: "Menu",
        tutProduct: "Add & delete product",
        tutDiscount: "Add & delete percentage",
        tutGroup: "Add & delete group",
        tutPdf: "Export results to PDF",
        tutQuote: "Price quotation",
        tutCopy: "Copy formatted report",
        settingsSuggestions: "Manage Product Suggestions",
        btnAddSuggestion: "Add",
        backupSuggestionsLabel: "Suggestions Backup:",
        btnDownloadSuggestions: "Download Backup",
        btnUploadSuggestions: "Import Backup",
        settingsBackupRestoreHeader: "Full Program Settings Backup & Restore",
        settingsBackupRestoreDesc: "Export all current settings (employees, tutorial links, product suggestions, and theme settings) to an external file to easily restore them when updating the program or changing devices.",
        btnExportSettings: "Export Settings (JSON)",
        btnImportSettings: "Import Settings (JSON)",
        btnSaveAdminSettings: "Save & Apply Changes",
        settingsTutorialLinks: "Manage Tutorial Links",
        btnAddTutorialLink: "Add Tutorial Link",
        settingsCustomVideos: "Additional Video Tutorials",
        btnAddCustomVideo: "Add Video Tutorial",
        otherVideosTitle: "All Video Tutorials:",
        dashboardTitle: "Financial Deal Structure Analysis",
        legendNetPrice: "Actual Net Price:",
        legendVat: "Added Tax (VAT):",
        legendSaved: "Total Saved (Discounts):",
        btnExportCSV: "Export Excel (CSV)",
        btnSaveProject: "Save Project (JSON)",
        btnLoadProject: "Import Project (JSON)",
        importSuccess: "Project imported successfully! 🎉",
        importError: "Failed to import project. Please check the file.",
        noGroupData: "No valid group data to export.",
        btnShowDetailedReport: "Show Detailed Report & Analysis 📊",
        btnHideDetailedReport: "Hide Detailed Report & Analysis 📊",
        settingsButtonsVisibility: "Action Buttons Visibility Settings",
        btnWhatsAppSendPdf: "Send via WhatsApp",
        btnDownloadPdf: "Download PDF",
        btnCompareItems: "Compare Items",
        btnReceiptImage: "Receipt Image",
        btnWaFile: "WhatsApp: PDF file",
        btnWaFileHint: "For phones · sends the file itself",
        btnWaLink: "WhatsApp: PDF link",
        btnWaLinkHint: "For computers · opens WhatsApp Web with a link",
        forYourDevice: "Best for this device",
        btnPrintOnly: "Print",
        waAlertTitle: "Reminder for user",
        waAlertBody: "The print window will open to save the report as a PDF on your device first. After saving, please manually attach and send the file in the WhatsApp chat that opens automatically.",
        smartImportBtn: "Smart Reader ✨",
        smartImportHeader: "Smart List Reader ✨",
        tabTextTitle: "Text Import (WhatsApp)",
        tabVoiceTitle: "Smart Voice Dictation 🎙️",
        textImportDesc: "Copy the list of requests from WhatsApp (whether newline, comma, or space-separated) and paste it here:",
        textImportPlaceholder: "e.g., Gree AC 3 ton quantity 5 at price 2000, Basic AC two tons quantity 15 at price 1500, Fisher AC 3 ton quantity 12 at price 1800, Fuji AC 2 ton quantity 30 price 2200",
        voiceImportDesc: "Click the microphone and start speaking product names (e.g. \"Gree AC 3 ton quantity 5 at price 2000\"): ",
        voiceStatusReady: "Ready to record...",
        voiceStatusListening: "Listening... Speak now 🎙️",
        voiceStatusProcessing: "Processing audio...",
        voiceStatusError: "An error occurred during voice recording.",
        voiceStatusUnsupported: "Your current browser does not support Speech Recognition.",
        tabAudioFileTitle: "Upload Audio File 🎵",
        audioFileDesc: "Upload a voice note from WhatsApp or device to transcribe automatically and check orders accuracy:",
        btnSelectAudioFile: "Click here or drag an audio file from WhatsApp / Device",
        audioSupportedFormats: "Supported formats: MP3, OGG, M4A, OPUS, WAV, WEBM",
        btnChangeAudio: "Change Audio",
        lblAudioSpeed: "Playback Speed:",
        btnAudioTranscribeAuto: "Transcribe Automatically ⚡",
        audioLinkInputLabel: "Or enter an audio clip URL / link (Audio Transcription from link 🔗):",
        audioUrlInputPlaceholder: "https://example.com/audio.mp3 or Google Drive link...",
        btnTranscribeUrl: "Transcribe from Link ⚡",
        audioTranscribeDesc: "Audio Transcription Area (Verify transcription accuracy & edit easily):",
        audioTranscribePlaceholder: "Transcribed audio text will appear here automatically, or you can type/edit it directly...",
        audioFileLoaded: "Audio file loaded successfully!",
        noAudioFileSelected: "No audio file selected yet...",
        voiceStatusTranscribing: "Listening and transcribing audio clip...",
        parsedPreviewTitle: "Extracted Products Preview:",
        noImportItemsYet: "No products extracted yet...",
        btnImportConfirm: "Confirm & Insert for Pricing",
        btnImportCancel: "Cancel",
        settingsDisableOffline: "Disable offline usage of the application",
        settingsCalcHistory: "Calculator Mode: enable recent calculations history",
        settingsCalcProducts: "Calculator Mode: show product list with prices in the price window",
        settingsCalcProductsHint: "To show a price, write it after the name with a bar, e.g. Split AC 18 | 2350. Shown only when the product list option is on.",
        settingsCalcClearConfirm: "Calculator Mode: ask for confirmation before clearing",
        settingsViewMode: "View mode for visitors",
        settingsViewModeHint: "When locked, the switch between the two views is hidden; the admin always sees both after logging in",
        viewModeFree: "Free choice of both views",
        viewModeCalc: "Calculator mode only",
        viewModeDetailed: "Detailed view only",
        settingsCalcGuide: "Calculator Mode: suggest the next step after a discount (What next? and sending)",
        offlineBlockedTitle: "Offline mode is disabled",
        offlineBlockedDesc: "Using this application offline has been disabled by the administrator. Please connect to the internet to proceed.",
        targetFinalPriceLabel: "Edit Grand Final Price Directly (Reverse Discount Calculator ⚡):",
        btnApplyReverseDiscount: "Apply Discount to Calculation ⚡"
    }
};

// Currency Display Symbols Lookup
// the Saudi Riyal shows as its official sign (U+20C1, font in vendor/saudi-riyal)
const SAUDI_RIYAL_SIGN = '\u20C1';
const currencyDisplaySymbols = {
    ar: {
        SAR: SAUDI_RIYAL_SIGN,
        QAR: 'ر.ق',
        EGP: 'ج.م',
        AED: 'د.إ',
        KWD: 'د.ك',
        USD: '$'
    },
    en: {
        SAR: SAUDI_RIYAL_SIGN,
        QAR: 'QAR',
        EGP: 'EGP',
        AED: 'AED',
        KWD: 'KWD',
        USD: '$'
    }
};

// Default Products list
const defaultProducts = [
    "مكيف جرى جدارى PULAR طن بارد",
    "مكيف جرى جدارى PULAR طن ونصف بارد",
    "مكيف جرى جدارى PULAR طنين بارد",
    "مكيف جرى جدارى PULAR طنين ونصف بارد",
    "مكيف جرى جدارى PULAR ثلاثة طن بارد",
    "مكيف جرى جدارى PULAR طن حار بارد",
    "مكيف جرى جدارى PULAR طن ونصف حار بارد",
    "مكيف جرى جدارى PULAR طنين حار بارد",
    "مكيف جرى جدارى PULAR طنين ونصف حار بارد",
    "مكيف جرى جدارى PULAR ثلاثة طن حار بارد",
    "مكيف جرى جداري PULAR PRO طن بارد",
    "مكيف جرى جدارى PULAR PRO طن ونصف بارد",
    "مكيف جرى جدارى PULAR PRO طنين بارد",
    "مكيف جرى جدارى PULAR PRO طنين ونصف بارد",
    "مكيف جرى جدارى PULAR PRO ثلاثة طن بارد",
    "مكيف جرى جدارى PULAR PRO طن حار بارد",
    "مكيف جرى جدارى PULAR PRO طن ونصف حار بارد",
    "مكيف جرى جدارى PULAR PRO طنين حار بارد",
    "مكيف جرى جدارى PULAR PRO طنين ونصف حار بارد",
    "مكيف جرى جدارى PULAR PRO ثلاثة طن حار بارد",
    "مكيف جرى جدارى ( R410 ) AIMAX طن بارد",
    "مكيف جرى جدارى ( R410 ) AIMAX طن ونصف بارد",
    "مكيف جرى جدارى ( R410 ) AIMAX طنين بارد",
    "مكيف جرى جدارى ( R410 ) AIMAX طنين ونصف بارد",
    "مكيف جرى جدارى ( R410 ) AIMAX ثلاثة طن بارد",
    "مكيف جرى جدارى ( R410 ) AIMAX طن حار بارد",
    "مكيف جرى جدارى ( R410 ) AIMAX طن ونصف حار بارد",
    "مكيف جرى جدارى ( R410 ) AIMAX طنين حار بارد",
    "مكيف جرى جدارى ( R410 ) AIMAX طنين ونصف حار بارد",
    "مكيف جرى جدارى ( R410 ) AIMAX ثلاثة طن حار بارد",
    "مكيف جرى جدارى ( R32 ) AIMAX طن بارد",
    "مكيف جرى جدارى ( R32 ) AIMAX طن ونصف بارد",
    "مكيف جرى جدارى ( R32 ) AIMAX طنين بارد",
    "مكيف جرى جدارى ( R32 ) AIMAX طنين ونصف بارد",
    "مكيف جرى جدارى ( R32 ) AIMAX ثلاثة طن بارد",
    "مكيف جرى جدارى ( R32 ) AIMAX طن حار بارد",
    "مكيف جرى جدارى ( R32 ) AIMAX طن ونصف حار بارد",
    "مكيف جرى جدارى ( R32 ) AIMAX طنين حار بارد",
    "مكيف جرى جدارى ( R32 ) AIMAX طنين ونصف حار بارد",
    "مكيف جرى جدارى ( R32 ) AIMAX ثلاثة طن حار بارد",
    "مكيف جرى جدارى ( R32 ) AIPLUS طن بارد",
    "مكيف جرى جدارى ( R32 ) AIPLUS طن ونصف بارد",
    "مكيف جرى جدارى ( R32 ) AIPLUS طنين بارد",
    "مكيف جرى جدارى ( R32 ) AIPLUS طنين ونصف بارد",
    "مكيف جرى جدارى ( R32 ) AIPLUS ثلاثة طن بارد",
    "مكيف جرى جدارى ( R32 ) AIPLUS طن حار بارد",
    "مكيف جرى جدارى ( R32 ) AIPLUS طن ونصف حار بارد",
    "مكيف جرى جدارى ( R32 ) AIPLUS طنين حار بارد",
    "مكيف جرى جدارى ( R32 ) AIPLUS طنين ونصف حار بارد",
    "مكيف جرى جدارى ( R32 ) AIPLUS ثلاثة طن حار بارد",
    "مكيف جرى جدارى ( R32 ) AIPRO طن بارد",
    "مكيف جرى جدارى ( R32 ) AIPRO طن ونصف بارد",
    "مكيف جرى جدارى ( R32 ) AIPRO طنين بارد",
    "مكيف جرى جدارى ( R32 ) AIPRO طنين ونصف بارد",
    "مكيف جرى جدارى ( R32 ) AIPRO ثلاثة طن بارد",
    "مكيف جرى جدارى ( R32 ) AIPRO طن حار بارد",
    "مكيف جرى جدارى ( R32 ) AIPRO طن ونصف حار بارد",
    "مكيف جرى جدارى ( R32 ) AIPRO طنين حار بارد",
    "مكيف جرى جدارى ( R32 ) AIPRO طنين ونصف حار بارد",
    "مكيف جرى جدارى ( R32 ) AIPRO ثلاثة طن حار بارد",
    "مكيف جرى دولابى 4 طن بارد",
    "مكيف جرى دولابى 4 طن حار بارد",
    "مكيف جرى دولابى 5 طن بارد",
    "مكيف جرى دولابى 5 طن حار بارد",
    "مكيف جرى دولابى 66000 ألف وحدة تبريد RF28 حار بارد",
    "مكيف جرى مخفي طن ونصف حار بارد ( R410 )",
    "مكيف جرى مخفي طنين حار بارد ( R410 )",
    "مكيف جرى مخفي 3 طن حار بارد ( R410 )",
    "مكيف جرى مخفي 4 طن حار بارد ( R410 )",
    "مكيف جرى مخفي 5 طن حار بارد ( R410 )",
    "مكيف جرى كاسيت طن ونصف حار بارد ( R410 )",
    "مكيف جرى كاسيت طنين حار بارد ( R410 )",
    "مكيف جرى كاسيت 3 طن حار بارد ( R410 )",
    "مكيف جرى كاسيت 4 طن حار بارد ( R410 )",
    "مكيف جرى مخفي طن ونصف حار بارد ( R32 )",
    "مكيف جرى مخفي طنين حار بارد ( R32 )",
    "مكيف جرى مخفي 3 طن حار بارد ( R32 )",
    "مكيف جرى مخفي 4 طن حار بارد ( R32 )",
    "مكيف جرى مخفي 5 طن حار بارد ( R32 )",
    "مكيف جرى كاسيت طن ونصف حار بارد ( R32 )",
    "مكيف جرى كاسيت طنين حار بارد ( R32 )",
    "مكيف جرى كاسيت 3 طن حار بارد ( R32 )",
    "مكيف جرى كاسيت 4 طن حار بارد ( R32 )",
    "مكيف جرى كاسيت دائري طن ونصف حار بارد ( R32 )",
    "مكيف جرى كاسيت دائري طنين حار بارد ( R32 )",
    "مكيف جرى كاسيت دائري 3 طن حار بارد ( R32 )",
    "مكيف جرى كاسيت دائري 4 طن حار بارد ( R32 )"
];

// Application State
let state = {
    language: 'ar',
    programTitle: '',
    programSubtitle: '',
    programTitleEn: '',
    programSubtitleEn: '',
    currency: 'SAR',
    customCurrency: 'يورو',
    theme: 'luxury-gold',
    applyVat: true,
    vatRate: 15,
    showProductList: true,
    disableOffline: false,
    calcHistory: true,
    calcProducts: true,
    calcClearConfirm: false,
    calcGuide: true,
    viewMode: 'free',          // which view visitors get: 'free' | 'calc' (calculator only) | 'detailed' (detailed only)
    lockTheme: false,
    lockedTheme: 'luxury-gold',
    visibleButtons: {
        copyReport: true,
        exportPdf: true,
        exportCsv: true,
        whatsappSendPdf: true,
        createQuotation: true,
        saveProject: true,
        loadProject: true
    },
    users: [], // staff accounts live on the server (see api/), never in the browser
    currentUser: null,
    groups: [
        {
            id: 'group_1',
            name: 'المجموعة الأولى',
            products: [
                { id: generateId(), name: '', price: '', quantity: '' }
            ],
            discounts: [],
            activePresetId: '',
            collapsed: false
        }
    ],
    presets: [
        {
            id: 'preset_1',
            isSystem: true,
            nameKey: 'defaultPreset1',
            discounts: [
                { type: 'percent', value: 35 },
                { type: 'percent', value: 5 },
                { type: 'percent', value: 5 }
            ]
        },
        {
            id: 'preset_2',
            isSystem: true,
            nameKey: 'defaultPreset2',
            discounts: [
                { type: 'percent', value: 6 }
            ]
        }
    ],
    quoteValidityDays: 15,
    terms: [
        "هذا العرض ساري المفعول لمدة 15 يوماً من تاريخ صدوره.",
        "الأسعار المذكورة أعلاه تشمل التركيب الأساسي (إن كان متفقاً عليه).",
        "لاعتراض أو تعديل العرض يرجى مراجعة إدارة الفرع بحفر الباطن."
    ],
    customProducts: [...defaultProducts],
    tutorialLinks: [
        { key: 'product', label: 'إضافة منتج وحذفه', url: 'https://www.youtube.com/results?search_query=حاسبة+الدهمشي+شرح+اضافة+منتج+وحذفه' },
        { key: 'discount', label: 'إضافة نسبة وحذفها', url: 'https://www.youtube.com/results?search_query=حاسبة+الدهمشي+شرح+اضافة+نسبة+وخصم' },
        { key: 'group', label: 'إضافة مجموعة وحذفها', url: 'https://www.youtube.com/results?search_query=حاسبة+الدهمشي+شرح+اضافة+مجموعة' },
        { key: 'pdf', label: 'تصدير النتيجة إلى ملف PDF', url: 'https://www.youtube.com/results?search_query=حاسبة+الدهمشي+شرح+تصدير+النتيجة+PDF' },
        { key: 'quote', label: 'عرض سعر', url: 'https://www.youtube.com/results?search_query=حاسبة+الدهمشي+شرح+تجهيز+عرض+سعر' },
        { key: 'copy', label: 'نسخ التقرير المنسق', url: 'https://www.youtube.com/results?search_query=حاسبة+الدهمشي+شرح+نسخ+التقرير+المنسق' }
    ]
};

let pendingPrintRedirect = null;

// Unique ID Generator
function generateId() {
    return '_' + Math.random().toString(36).substr(2, 9);
}

// Get generic group name based on index
function getGroupName(index, lang) {
    if (lang === 'ar') {
        const ordinals = [
            'الأولى', 'الثانية', 'الثالثة', 'الرابعة', 'الخامسة',
            'السادسة', 'السابعة', 'الثامنة', 'التاسعة', 'العاشرة',
            'الحادية عشرة', 'الثانية عشرة', 'الثالثة عشرة', 'الرابعة عشرة', 'الخامسة عشرة'
        ];
        if (index >= 0 && index < ordinals.length) {
            return `المجموعة ${ordinals[index]}`;
        }
        return `المجموعة ${index + 1}`;
    } else {
        const ordinals = [
            'One', 'Two', 'Three', 'Four', 'Five',
            'Six', 'Seven', 'Eight', 'Nine', 'Ten',
            'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen'
        ];
        if (index >= 0 && index < ordinals.length) {
            return `Group ${ordinals[index]}`;
        }
        return `Group ${index + 1}`;
    }
}

// Precise round to 2 decimal places to avoid JS floating-point issues
function preciseRound(num) {
    return +(Math.round(num + "e+2")  + "e-2");
}

// Convert Arabic-Indic and Persian-Urdu numerals to Latin (English) digits
function toEnglishDigits(str) {
    if (typeof str !== 'string') str = String(str);
    const arabicIndic = [/٠/g, /١/g, /٢/g, /٣/g, /٤/g, /٥/g, /٦/g, /٧/g, /٨/g, /٩/g];
    const persianUrdu = [/۰/g, /۱/g, /۲/g, /۳/g, /۴/g, /۵/g, /۶/g, /۷/g, /۸/g, /۹/g];
    for (let i = 0; i < 10; i++) {
        str = str.replace(arabicIndic[i], i).replace(persianUrdu[i], i);
    }
    return str;
}

// Safe localStorage and sessionStorage wrappers to avoid SecurityErrors on local file schemes
function safeGetLocalStorage(key) {
    try {
        return localStorage.getItem(key);
    } catch (e) {
        console.warn("localStorage access blocked:", e);
        return null;
    }
}

function safeSetLocalStorage(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (e) {
        console.warn("localStorage access blocked:", e);
    }
}

function safeGetSessionStorage(key) {
    try {
        return sessionStorage.getItem(key);
    } catch (e) {
        console.warn("sessionStorage access blocked:", e);
        return null;
    }
}

function safeSetSessionStorage(key, value) {
    try {
        sessionStorage.setItem(key, value);
    } catch (e) {
        console.warn("sessionStorage access blocked:", e);
    }
}

// DOM Elements
const btnLangAr = document.getElementById('btnLangAr');
const btnLangEn = document.getElementById('btnLangEn');
const themeSelect = document.getElementById('themeSelect');
const groupsContainer = document.getElementById('groupsContainer');
const btnAddGroup = document.getElementById('btnAddGroup');
const currencySelect = document.getElementById('currencySelect');
const customCurrencyGroup = document.getElementById('customCurrencyGroup');
const customCurrencyInput = document.getElementById('customCurrency');
const btnCopyReport = document.getElementById('btnCopyReport');
const toastMessage = document.getElementById('toastMessage');

// VAT Elements
const applyVatCheckbox = document.getElementById('applyVat');
const vatRateInput = document.getElementById('vatRate');

// Grand Total Elements
const groupResultsContainer = document.getElementById('groupResultsContainer');
const grandOriginalPrice = document.getElementById('grandOriginalPrice');
const grandTotalDiscountValue = document.getElementById('grandTotalDiscountValue');
const grandEffectiveDiscountPct = document.getElementById('grandEffectiveDiscountPct');
const grandPriceBeforeVat = document.getElementById('grandPriceBeforeVat');
const grandVatValue = document.getElementById('grandVatValue');
const grandFinalPrice = document.getElementById('grandFinalPrice');
const grandVatRateLabel = document.getElementById('grandVatRateLabel');
const grandFinalPriceLabel = document.getElementById('grandFinalPriceLabel');
const grandVatRowBefore = document.getElementById('grandVatRowBefore');
const grandVatRowAmount = document.getElementById('grandVatRowAmount');
const footerCredit = document.getElementById('footerCredit');

// Check if the current device is a mobile device (by UserAgent or screen width)
function isMobileDevice() {
    const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const isSmallScreen = window.innerWidth <= 768;
    return isMobileUA || isSmallScreen;
}

// Apply custom CSS theme class to body
function applyTheme(theme) {
    // Hide the theme picker when the admin has locked one theme
    document.documentElement.classList.toggle('theme-locked', !!(typeof state !== 'undefined' && state.lockTheme));
    document.body.className = '';
    if (theme && theme !== 'luxury-gold') {
        // The warehouse light theme builds on the light theme base rules
        if (theme === 'warehouse-light') document.body.classList.add('theme-elegant-light');
        document.body.classList.add('theme-' + theme);
    }
}

// Show/Hide action buttons based on admin settings visibility state
function applyVisibleButtons() {
    const copyBtn = document.getElementById('btnCopyReport');
    const pdfBtn = document.getElementById('btnCreateResultsPdf');
    const csvBtn = document.getElementById('btnExportCSV');
    const waBtn = document.getElementById('btnWhatsAppSendPdf');
    const quoteBtn = document.getElementById('btnCreateQuotation');
    const saveBtn = document.getElementById('btnSaveProject');
    const loadBtn = document.getElementById('btnLoadProject');

    if (copyBtn) copyBtn.style.display = state.visibleButtons.copyReport ? 'inline-flex' : 'none';
    if (pdfBtn) pdfBtn.style.display = state.visibleButtons.exportPdf ? 'inline-flex' : 'none';
    if (csvBtn) csvBtn.style.display = state.visibleButtons.exportCsv ? 'inline-flex' : 'none';
    if (waBtn) waBtn.style.display = state.visibleButtons.whatsappSendPdf ? 'inline-flex' : 'none';
    if (quoteBtn) quoteBtn.style.display = state.visibleButtons.createQuotation ? 'inline-flex' : 'none';
    if (saveBtn) saveBtn.style.display = state.visibleButtons.saveProject ? 'inline-flex' : 'none';
    if (loadBtn) loadBtn.style.display = state.visibleButtons.loadProject ? 'inline-flex' : 'none';
    
    // Hide utility bar if both are hidden
    const utilityBar = document.querySelector('.utility-actions-bar');
    if (utilityBar) {
        const isAnyVisible = state.visibleButtons.saveProject || state.visibleButtons.loadProject;
        utilityBar.style.display = isAnyVisible ? 'flex' : 'none';
    }
}

// Populate action buttons visibility checkboxes in Admin Settings
function populateVisibilityCheckboxes() {
    const copyCb = document.getElementById('visibilityBtnCopyReport');
    const pdfCb = document.getElementById('visibilityBtnCreateResultsPdf');
    const csvCb = document.getElementById('visibilityBtnExportCSV');
    const waCb = document.getElementById('visibilityBtnWhatsAppSendPdf');
    const quoteCb = document.getElementById('visibilityBtnCreateQuotation');
    const saveCb = document.getElementById('visibilityBtnSaveProject');
    const loadCb = document.getElementById('visibilityBtnLoadProject');

    if (copyCb) copyCb.checked = state.visibleButtons.copyReport;
    if (pdfCb) pdfCb.checked = state.visibleButtons.exportPdf;
    if (csvCb) csvCb.checked = state.visibleButtons.exportCsv;
    if (waCb) waCb.checked = state.visibleButtons.whatsappSendPdf;
    if (quoteCb) quoteCb.checked = state.visibleButtons.createQuotation;
    if (saveCb) saveCb.checked = state.visibleButtons.saveProject;
    if (loadCb) loadCb.checked = state.visibleButtons.loadProject;
}

// Format Saudi phone number and trigger PDF print + WhatsApp redirect after alert modal confirmation
function triggerWhatsAppSendPDF(phoneInputId) {
    // The PDF is now built and linked directly, so the old print-and-attach explanation is skipped.
    return executeWhatsAppSendPDF(phoneInputId);
}

function legacyWhatsAppPrintAlert(phoneInputId) {
    const lang = state.language || 'ar';
    const modal = document.getElementById('whatsappAlertModal');
    
    // Set text labels dynamically in the current language
    const titleEl = document.querySelector('#whatsappAlertModal h3 span[data-i18n="waAlertTitle"]');
    if (titleEl) titleEl.textContent = translations[lang].waAlertTitle;
    
    const bodyEl = document.getElementById('waAlertBodyText');
    if (bodyEl) bodyEl.textContent = translations[lang].waAlertBody;
    
    const confirmBtn = document.getElementById('btnConfirmWhatsAppAlert');
    const cancelBtn = document.getElementById('btnCancelWhatsAppAlert');
    const closeBtn = document.getElementById('btnCloseWhatsAppAlert');
    
    if (modal) {
        modal.style.display = 'flex';
    }
    
    // Define confirmation handler
    const onConfirm = () => {
        modal.style.display = 'none';
        cleanupListeners();
        executeWhatsAppSendPDF(phoneInputId);
    };
    
    // Define cancel handler
    const onCancel = () => {
        modal.style.display = 'none';
        cleanupListeners();
    };
    
    const cleanupListeners = () => {
        confirmBtn.removeEventListener('click', onConfirm);
        cancelBtn.removeEventListener('click', onCancel);
        closeBtn.removeEventListener('click', onCancel);
    };
    
    confirmBtn.addEventListener('click', onConfirm);
    cancelBtn.addEventListener('click', onCancel);
    closeBtn.addEventListener('click', onCancel);
}

// Executes print layout and redirects to WhatsApp Web with cleaned client-facing message
// Copy the typed customer/company fields into the print-only boxes, so a PDF shows them.
function syncPrintFields(isQuotation) {
    if (isQuotation) {
        // Sync printer values for quotation print layout
        const nameVal = document.getElementById('quoteCustomerName').value.trim();
        const phoneInputVal = document.getElementById('quoteCustomerPhone').value.trim();
        const compVal = document.getElementById('quoteCompanyName').value.trim() || 'الشركة الأساسية';
        const branchVal = document.getElementById('quoteBranchName').value.trim() || 'فرع حفر الباطن';
        const prepVal = document.getElementById('quotePreparedByInput').value.trim() || 'الموظف';
        
        document.getElementById('printCustomerName').textContent = nameVal || '--';
        document.getElementById('printCustomerPhone').textContent = phoneInputVal || '--';
        document.getElementById('printQuoteCompanyName').textContent = compVal;
        document.getElementById('printQuoteBranchName').textContent = branchVal;
        document.getElementById('printQuotePreparedBy').textContent = prepVal;
        
        document.getElementById('quoteCustomerName').setAttribute('value', nameVal);
        document.getElementById('quoteCustomerPhone').setAttribute('value', phoneInputVal);
        document.getElementById('quoteCompanyName').setAttribute('value', compVal);
        document.getElementById('quoteBranchName').setAttribute('value', branchVal);
        document.getElementById('quotePreparedByInput').setAttribute('value', prepVal);
        updateQuoteQr();
        
    } else {
        // Sync printer values for results PDF print layout
        const nameVal = document.getElementById('pdfCustomerName').value.trim();
        const phoneInputVal = document.getElementById('pdfCustomerPhone').value.trim();
        
        document.getElementById('printPdfCustomerName').textContent = nameVal || '--';
        document.getElementById('printPdfCustomerPhone').textContent = phoneInputVal || '--';
        
        document.getElementById('pdfCustomerName').setAttribute('value', nameVal);
        document.getElementById('pdfCustomerPhone').setAttribute('value', phoneInputVal);
    }

}

// The customer's PDF (quotation or results report) built directly, without the print dialog.
async function buildModalPdf(isQuotation, publish = true) {
    syncPrintFields(isQuotation);
    const el = document.querySelector(isQuotation ? '.printable-quotation-content' : '.printable-results-pdf-content');
    const blob = await window.ShareTools.elementToPdf(el);
    if (isQuotation && publish) publishQuoteQuietly(blob);   // the QR in the quote opens this same PDF
    return blob;
}

function modalPdfName(isQuotation) {
    const stamp = window.ShareTools.stamp();
    if (isQuotation) {
        const num = (document.getElementById('quoteNumber') || {}).textContent || '';
        return `${(num.trim() || 'quote').replace(/[^\w-]/g, '')}-${stamp}.pdf`;
    }
    return `report-${stamp}.pdf`;
}

// Phones: share the PDF file itself (pick WhatsApp from the share sheet).
function shareModalPdfFile(isQuotation) {
    const phoneInputId = isQuotation ? 'quoteCustomerPhone' : 'pdfCustomerPhone';
    window.ShareTools.sharePdfFile({
        makePdf: () => buildModalPdf(isQuotation),
        name: modalPdfName(isQuotation),
        message: whatsappModalMessage(phoneInputId)
    });
}

function whatsappModalMessage(phoneInputId) {
    const isQuotation = (phoneInputId === 'quoteCustomerPhone');
    const ar = state.language !== 'en';
    const issued = (translations[state.language] && translations[state.language].calcAppLabel) || 'صادر من حاسبة الدهمشي الذكية';
    const nameVal = ((document.getElementById(isQuotation ? 'quoteCustomerName' : 'pdfCustomerName') || {}).value || '').trim();
    if (isQuotation) {
        const num = ((document.getElementById('quoteNumber') || {}).textContent || '').trim();
        const company = ((document.getElementById('quoteCompanyName') || {}).value || '').trim();
        const branch = ((document.getElementById('quoteBranchName') || {}).value || '').trim();
        const from = [company, branch].filter(Boolean).join(' - ');
        return ar
            ? `السلام عليكم${nameVal ? ' ' + nameVal : ''}،\nمرفق لكم عرض السعر${num ? ' رقم ' + num : ''}${from ? ' من ' + from : ''}.\n\n${issued}`
            : `Hello${nameVal ? ' ' + nameVal : ''},\nHere is the price quotation${num ? ' ' + num : ''}${from ? ' from ' + from : ''}.\n\n${issued}`;
    }
    return ar
        ? `السلام عليكم${nameVal ? ' ' + nameVal : ''}،\nمرفق لكم تقرير الحسابات والخصومات.\n\n${issued}`
        : `Hello${nameVal ? ' ' + nameVal : ''},\nHere is the calculation report.\n\n${issued}`;
}

// Computers: open WhatsApp Web straight away with a link to the PDF.
function executeWhatsAppSendPDF(phoneInputId) {
    const isQuotation = (phoneInputId === 'quoteCustomerPhone');
    const phoneVal = document.getElementById(phoneInputId) ? document.getElementById(phoneInputId).value.trim() : '';
    const message = whatsappModalMessage(phoneInputId);
    window.ShareTools.sendPdfToWhatsApp({
        makePdf: () => buildModalPdf(isQuotation, false),
        upload: isQuotation ? (blob => publishQuoteDoc(blob)) : undefined,   // same link as the quote's QR
        name: modalPdfName(isQuotation),
        phone: phoneVal,
        message
    });
}

// =====================================================================
// Central admin API (Vercel + Neon). Admin settings are published on the
// server and applied for every visitor; logins are verified server-side.
// =====================================================================
const API_BASE = (typeof window !== 'undefined' && window.location.hostname.endsWith('.vercel.app'))
    ? ''
    : 'https://dahmashy-calculator.vercel.app';
let authToken = null; // kept in memory only: closing the tab ends the session

// Settings controlled by the admin for everyone
const CENTRAL_ADMIN_KEYS = ['programTitle', 'programSubtitle', 'programTitleEn', 'programSubtitleEn', 'customProducts', 'tutorialLinks', 'customTutorials', 'visibleButtons',
    'lockTheme', 'lockedTheme', 'showProductList', 'disableOffline', 'calcHistory', 'calcProducts', 'calcClearConfirm', 'calcGuide', 'viewMode', 'terms'];
// Settings published as defaults: applied on a visitor's first visit only, the visitor can still change them
const CENTRAL_DEFAULT_KEYS = ['currency', 'customCurrency', 'applyVat', 'vatRate'];

class ApiError extends Error {
    constructor(status, code) { super(code || ('http_' + status)); this.status = status; this.code = code; }
}

async function apiRequest(path, { method = 'GET', body, auth = false } = {}) {
    const headers = {};
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    if (auth && authToken) headers['Authorization'] = 'Bearer ' + authToken;
    let res;
    try {
        res = await fetch(API_BASE + path, { method, headers, body: body !== undefined ? JSON.stringify(body) : undefined, cache: 'no-store' });
    } catch (e) {
        throw new ApiError(0, 'network');
    }
    let data = null;
    try { data = await res.json(); } catch (e) { data = null; }
    if (!res.ok) {
        if (res.status === 401 && auth && state.currentUser) {
            // session expired or revoked
            authToken = null;
            state.currentUser = null;
            updateUIForSession();
        }
        throw new ApiError(res.status, data && data.error);
    }
    return data;
}

function apiErrorMessage(err) {
    const ar = state.language !== 'en';
    const code = err && err.code;
    const map = {
        network: ar ? 'تعذّر الاتصال بالخادم. تحقق من الإنترنت وحاول مجدداً.' : 'Could not reach the server. Check your connection and try again.',
        invalid_credentials: ar ? 'خطأ في اسم المستخدم أو كلمة المرور' : 'Incorrect username or password',
        too_many_attempts: ar ? 'محاولات كثيرة خاطئة. حاول مجدداً بعد 15 دقيقة.' : 'Too many failed attempts. Try again in 15 minutes.',
        bad_setup_code: ar ? 'رمز الإعداد غير صحيح' : 'Incorrect setup code',
        weak_password: ar ? 'كلمة المرور يجب أن تكون 8 أحرف على الأقل' : 'Password must be at least 8 characters',
        bad_username: ar ? 'اسم المستخدم من 3 إلى 32 حرفاً أو رقماً، بدون مسافات' : 'Username must be 3-32 letters or digits, no spaces',
        user_exists: ar ? 'عذراً، هذا الموظف مسجل مسبقاً.' : 'Employee username already exists.',
        already_set_up: ar ? 'تم إعداد حساب المدير مسبقاً. سجّل الدخول.' : 'The admin account is already set up. Please sign in.',
        unauthorized: ar ? 'انتهت الجلسة. سجّل الدخول مجدداً.' : 'Session expired. Please sign in again.',
        forbidden: ar ? 'هذه العملية للمدير فقط.' : 'Admins only.',
        cannot_delete_self: ar ? 'لا يمكنك حذف حسابك الحالي.' : 'You cannot delete your own account.',
        last_admin: ar ? 'لا يمكن حذف آخر مدير.' : 'Cannot delete the last admin.',
        password_mismatch: ar ? 'كلمتا المرور غير متطابقتين' : 'Passwords do not match'
    };
    return map[code] || (ar ? 'حدث خطأ غير متوقع في الخادم. حاول لاحقاً.' : 'Unexpected server error. Please try later.');
}

// Re-apply every admin-driven part of the UI after settings change
function refreshAdminDrivenUI() {
    try {
        renderDatalist();
        if (typeof currencySelect !== 'undefined' && currencySelect) currencySelect.value = state.currency;
        if (typeof customCurrencyInput !== 'undefined' && customCurrencyInput) customCurrencyInput.value = state.customCurrency;
        if (typeof toggleCustomCurrencyVisibility === 'function') toggleCustomCurrencyVisibility();
        if (typeof applyVatCheckbox !== 'undefined' && applyVatCheckbox) applyVatCheckbox.checked = state.applyVat;
        if (typeof vatRateInput !== 'undefined' && vatRateInput) vatRateInput.value = state.vatRate;
        applyProgramTitle();
        applyVisibleButtons();
        checkOfflineStatus();
        if (window.CalcMode && window.CalcMode.applyLock) window.CalcMode.applyLock();
        if (state.lockTheme) {
            themeSelect.value = state.lockedTheme;
            themeSelect.disabled = true;
            applyTheme(state.lockedTheme);
        } else {
            themeSelect.disabled = false;
            themeSelect.value = state.theme;
            applyTheme(state.theme);
        }
        if (typeof populateTutorialSelect === 'function') populateTutorialSelect();
        renderGroups();
        calculate();
    } catch (e) {
        console.warn('UI refresh after settings sync failed', e);
    }
}

// Load the admin's published settings for this visitor
async function syncCentralSettings() {
    try {
        const data = await apiRequest('/api/settings');
        const s = data && data.settings;
        if (!s || Object.keys(s).length === 0) return; // nothing published yet: keep defaults
        CENTRAL_ADMIN_KEYS.forEach(k => {
            if (s[k] === undefined) return;
            state[k] = k === 'visibleButtons' ? { ...state.visibleButtons, ...s[k] } : s[k];
        });
        if (window.__calcFirstVisit) {
            CENTRAL_DEFAULT_KEYS.forEach(k => { if (s[k] !== undefined) state[k] = s[k]; });
        }
        saveState();
        refreshAdminDrivenUI();
    } catch (e) {
        // offline or server unavailable: the last synced copy in localStorage keeps working
    }
}

// Publish the admin's current settings for every visitor
async function publishCentralSettings() {
    const settings = {};
    CENTRAL_ADMIN_KEYS.concat(CENTRAL_DEFAULT_KEYS).forEach(k => { if (state[k] !== undefined) settings[k] = state[k]; });
    return apiRequest('/api/settings', { method: 'PUT', body: { settings }, auth: true });
}

function openSettingsModal() {
    const settingsModal = document.getElementById('settingsModal');
    if (!settingsModal) return;
    settingsModal.style.display = 'flex';
    document.getElementById('settingsToggleProductList').checked = state.showProductList;
    document.getElementById('settingsToggleDisableOffline').checked = !!state.disableOffline;
    document.getElementById('settingsToggleCalcHistory').checked = state.calcHistory !== false;
    document.getElementById('settingsToggleCalcProducts').checked = state.calcProducts !== false;
    document.getElementById('settingsToggleCalcClearConfirm').checked = !!state.calcClearConfirm;
    { const g = document.getElementById('settingsToggleCalcGuide'); if (g) g.checked = state.calcGuide !== false; }
    { const vm = document.getElementById('settingsViewMode'); if (vm) vm.value = state.viewMode || 'free'; }
    document.getElementById('settingsToggleThemeLock').checked = state.lockTheme;
    document.getElementById('settingsLockedThemeSelect').value = state.lockedTheme;
    document.getElementById('settingsProgramTitleInput').value = state.programTitle || '';
    document.getElementById('settingsProgramSubtitleInput').value = state.programSubtitle || '';
    document.getElementById('settingsProgramTitleEnInput').value = state.programTitleEn || '';
    document.getElementById('settingsProgramSubtitleEnInput').value = state.programSubtitleEn || '';
    renderSettingsUsersList();
    populateVisibilityCheckboxes();
    renderAdminSuggestionsList();
    renderAdminTutorialLinksList();
    renderAdminCustomVideosList();
}

// Login modal: normal sign-in, or first-time admin setup when no admin exists yet
let loginMode = 'login';
async function openLoginModal() {
    const loginModal = document.getElementById('loginModal');
    loginModal.style.display = 'flex';
    document.getElementById('loginUsername').value = '';
    document.getElementById('loginPassword').value = '';
    document.getElementById('loginPassword').type = 'password';
    const codeEl = document.getElementById('loginSetupCode');
    const confirmEl = document.getElementById('loginPasswordConfirm');
    if (codeEl) codeEl.value = '';
    if (confirmEl) confirmEl.value = '';
    document.getElementById('loginErrorMsg').style.display = 'none';
    setLoginMode('login');
    document.getElementById('loginUsername').focus();
    try {
        const st = await apiRequest('/api/status');
        setLoginMode(st && st.needsSetup ? 'setup' : 'login');
    } catch (e) { /* keep login mode */ }
}

function setLoginMode(mode) {
    loginMode = mode;
    const t = translations[state.language] || translations.ar;
    const card = document.querySelector('#loginModal .login-card');
    if (card) card.classList.toggle('setup-mode', mode === 'setup');
    const title = document.querySelector('#loginTitle span');
    const sub = document.querySelector('#loginModal .login-hero p span');
    const submit = document.querySelector('#loginModal .login-submit span');
    if (title) title.textContent = mode === 'setup' ? t.setupHeader : t.loginHeader;
    if (sub) sub.textContent = mode === 'setup' ? t.setupSubtitle : t.loginSubtitle;
    if (submit) submit.textContent = mode === 'setup' ? t.setupSubmit : t.btnLoginSubmit;
    const codeEl = document.getElementById('loginSetupCode');
    const confirmEl = document.getElementById('loginPasswordConfirm');
    if (codeEl) codeEl.required = mode === 'setup';
    if (confirmEl) confirmEl.required = mode === 'setup';
}

function showLoginError(message) {
    const box = document.getElementById('loginErrorMsg');
    const span = box.querySelector('span');
    if (span) span.textContent = message;
    box.style.display = 'flex';
    const loginCard = document.querySelector('#loginModal .login-card');
    if (loginCard) {
        loginCard.classList.remove('shake');
        void loginCard.offsetWidth;
        loginCard.classList.add('shake');
    }
}

function escapeHtml(v) {
    return String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Load state from localStorage on init
function init() {
    let savedState = safeGetLocalStorage('sales_calculator_state_v14');
    let migrated = false;
    if (!savedState) {
        savedState = safeGetLocalStorage('sales_calculator_state_v13');
        if (savedState) migrated = true;
    }
    if (!savedState) {
        savedState = safeGetLocalStorage('sales_calculator_state_v12');
        if (savedState) migrated = true;
    }
    if (!savedState) {
        savedState = safeGetLocalStorage('sales_calculator_state_v11');
        if (savedState) migrated = true;
    }
    if (!savedState) {
        // Try to migrate from v10
        savedState = safeGetLocalStorage('sales_calculator_state_v10');
        if (savedState) migrated = true;
    }
    if (!savedState) {
        // Try to migrate from v9
        savedState = safeGetLocalStorage('sales_calculator_state_v9');
        if (savedState) migrated = true;
    }
    
    if (savedState) {
        try {
            state = JSON.parse(savedState);
            // Migrate single products & discounts to groups array if coming from v9
            if (!state.groups && state.products) {
                state.groups = [
                    {
                        id: 'group_1',
                        name: state.language === 'ar' ? 'المجموعة الأولى' : 'Group One',
                        products: state.products || [{ id: generateId(), name: '', price: '', quantity: '' }],
                        discounts: [],
                        activePresetId: ''
                    }
                ];
                delete state.products;
                delete state.discounts;
                delete state.activePresetId;
            } else if (migrated) {
                // Reset workspace groups to the new clean default (no discounts) on migration
                state.groups = [
                    {
                        id: 'group_1',
                        name: state.language === 'ar' ? 'المجموعة الأولى' : 'Group One',
                        products: [{ id: generateId(), name: '', price: '', quantity: '' }],
                        discounts: [],
                        activePresetId: ''
                    }
                ];
            }

            // Verify structure of groups
            if (!Array.isArray(state.groups) || state.groups.length === 0) {
                state.groups = [
                    {
                        id: 'group_1',
                        name: state.language === 'ar' ? 'المجموعة الأولى' : 'Group One',
                        products: [{ id: generateId(), name: '', price: '', quantity: '' }],
                        discounts: [],
                        activePresetId: ''
                    }
                ];
            }

            state.groups.forEach(g => {
                if (!Array.isArray(g.products)) {
                    g.products = [{ id: generateId(), name: '', price: '', quantity: '' }];
                } else {
                    g.products.forEach(p => {
                        if (p.name && (p.name.includes('\n') || p.name.includes('تقرير بنتيجة') || p.name.includes('Result Report') || p.name.includes('🛍️') || p.name.includes('-----\n'))) {
                            p.name = '';
                        }
                    });
                }
                if (!Array.isArray(g.discounts)) g.discounts = [];
                if (g.collapsed === undefined) g.collapsed = false;
            });

            if (!Array.isArray(state.presets)) {
                state.presets = [
                    {
                        id: 'preset_1',
                        isSystem: true,
                        nameKey: 'defaultPreset1',
                        discounts: [
                            { type: 'percent', value: 35 },
                            { type: 'percent', value: 5 },
                            { type: 'percent', value: 5 }
                        ]
                    },
                    {
                        id: 'preset_2',
                        isSystem: true,
                        nameKey: 'defaultPreset2',
                        discounts: [
                            { type: 'percent', value: 6 }
                        ]
                    }
                ];
            }
            
            // Migrate to v11 fields
            if (state.showProductList === undefined) state.showProductList = true;
            if (state.disableOffline === undefined) state.disableOffline = false;
            if (state.calcHistory === undefined) state.calcHistory = true;
            if (state.calcProducts === undefined) state.calcProducts = true;
            if (state.calcClearConfirm === undefined) state.calcClearConfirm = false;
            if (state.calcGuide === undefined) state.calcGuide = true;
            if (!['free', 'calc', 'detailed'].includes(state.viewMode)) state.viewMode = 'free';
            if (state.lockTheme === undefined) state.lockTheme = false;
            if (state.lockedTheme === undefined) state.lockedTheme = 'luxury-gold';
            if (state.programTitle === undefined) state.programTitle = '';
            
            if (!state.visibleButtons) {
                state.visibleButtons = {
                    copyReport: true,
                    exportPdf: true,
                    exportCsv: true,
                    whatsappSendPdf: true,
                    createQuotation: true,
                    saveProject: true,
                    loadProject: true
                };
            } else {
                if (state.visibleButtons.copyReport === undefined) state.visibleButtons.copyReport = true;
                if (state.visibleButtons.exportPdf === undefined) state.visibleButtons.exportPdf = true;
                if (state.visibleButtons.exportCsv === undefined) state.visibleButtons.exportCsv = true;
                if (state.visibleButtons.whatsappSendPdf === undefined) state.visibleButtons.whatsappSendPdf = true;
                if (state.visibleButtons.createQuotation === undefined) state.visibleButtons.createQuotation = true;
                if (state.visibleButtons.saveProject === undefined) state.visibleButtons.saveProject = true;
                if (state.visibleButtons.loadProject === undefined) state.visibleButtons.loadProject = true;
            }

            // Accounts are verified on the server now: drop any locally stored credentials
            state.users = [];
            state.currentUser = null; // reset session at startup
            if (!state.language) state.language = 'ar';
            if (!Array.isArray(state.terms) || state.terms.length === 0) {
                state.terms = [
                    "هذا العرض ساري المفعول لمدة 15 يوماً من تاريخ صدوره.",
                    "الأسعار المذكورة أعلاه تشمل التركيب الأساسي (إن كان متفقاً عليه).",
                    "لاعتراض أو تعديل العرض يرجى مراجعة إدارة الفرع بحفر الباطن."
                ];
            }
            if (!Array.isArray(state.customProducts) || state.customProducts.length === 0) {
                state.customProducts = [...defaultProducts];
            }
            if (!state.tutorialLinks) {
                state.tutorialLinks = [
                    { key: 'product', label: 'إضافة منتج وحذفه', url: 'https://www.youtube.com/results?search_query=حاسبة+الدهمشي+شرح+اضافة+منتج+وحذفه' },
                    { key: 'discount', label: 'إضافة نسبة وحذفها', url: 'https://www.youtube.com/results?search_query=حاسبة+الدهمشي+شرح+اضافة+نسبة+وخصم' },
                    { key: 'group', label: 'إضافة مجموعة وحذفها', url: 'https://www.youtube.com/results?search_query=حاسبة+الدهمشي+شرح+اضافة+مجموعة' },
                    { key: 'pdf', label: 'تصدير النتيجة إلى ملف PDF', url: 'https://www.youtube.com/results?search_query=حاسبة+الدهمشي+شرح+تصدير+النتيجة+PDF' },
                    { key: 'quote', label: 'عرض سعر', url: 'https://www.youtube.com/results?search_query=حاسبة+الدهمشي+شرح+تجهيز+عرض+سعر' },
                    { key: 'copy', label: 'نسخ التقرير المنسق', url: 'https://www.youtube.com/results?search_query=حاسبة+الدهمشي+شرح+نسخ+التقرير+المنسق' }
                ];
            } else if (!Array.isArray(state.tutorialLinks)) {
                const obj = state.tutorialLinks;
                const defaults = [
                    { key: 'product', label: 'إضافة منتج وحذفه' },
                    { key: 'discount', label: 'إضافة نسبة وحذفها' },
                    { key: 'group', label: 'إضافة مجموعة وحذفها' },
                    { key: 'pdf', label: 'تصدير النتيجة إلى ملف PDF' },
                    { key: 'quote', label: 'عرض سعر' },
                    { key: 'copy', label: 'نسخ التقرير المنسق' }
                ];
                state.tutorialLinks = defaults.map(item => ({
                    key: item.key,
                    label: item.label,
                    url: obj[item.key] || ''
                }));
            }
            if (!state.customTutorials) {
                state.customTutorials = [];
            }
            
            saveState(); // save migrated state
        } catch (e) {
            console.error('Failed to parse saved state, using defaults', e);
        }
    } else {
        window.__calcFirstVisit = true;
        saveState();
    }

    renderDatalist();

    // Load initial values to currency list based on currency option
    currencySelect.value = state.currency;
    customCurrencyInput.value = state.customCurrency;

    // Toggle custom currency field visibility
    toggleCustomCurrencyVisibility();

    // Set initial VAT values
    if (state.applyVat === undefined) state.applyVat = true;
    if (state.vatRate === undefined) state.vatRate = 15;
    applyVatCheckbox.checked = state.applyVat;
    vatRateInput.value = state.vatRate;

    // Apply theme values based on theme lock
    if (state.lockTheme) {
        themeSelect.value = state.lockedTheme;
        themeSelect.disabled = true;
        applyTheme(state.lockedTheme);
    } else {
        themeSelect.disabled = false;
        // Set theme values based on device type
        if (isMobileDevice()) {
            state.theme = 'luxury-gold';
        } else {
            // If computer: if no saved theme in localStorage, default to royal-dark
            const hasSavedTheme = safeGetLocalStorage('sales_calculator_state_v9') !== null;
            if (!hasSavedTheme) {
                state.theme = 'royal-dark';
            }
        }
        themeSelect.value = state.theme;
        applyTheme(state.theme);
    }

    // Switch Language Setup
    setLanguage(state.language);

    setupEventListeners();
    applyVisibleButtons();
    updateUIForSession();
    handleStats();
    checkAdminHash();
    syncCentralSettings();
}

function checkAdminHash() {
    const hash = window.location.hash.toLowerCase();
    const search = window.location.search.toLowerCase();
    const path = (window.location.pathname || '').toLowerCase();

    // 1. Detect language from pathname (e.g. /ar/login or /ar or /en/login or /en)
    if (path.startsWith('/ar') || path === '/ar') {
        if (state.language !== 'ar') {
            state.language = 'ar';
            setLanguage('ar');
        }
    } else if (path.startsWith('/en') || path === '/en') {
        if (state.language !== 'en') {
            state.language = 'en';
            setLanguage('en');
        }
    }

    const wantsSettings = hash === '#settings' || hash === '#admin' || 
                         search.includes('settings') || search.includes('admin') ||
                         path.includes('/settings') || path.includes('/admin');

    const wantsLogin = hash === '#login' || search.includes('login') || path.includes('/login');

    if (wantsSettings || wantsLogin) {
        const loginModal = document.getElementById('loginModal');
        const settingsModal = document.getElementById('settingsModal');
        if (state.currentUser) {
            if (wantsSettings && state.currentUser.isAdmin) openSettingsModal();
        } else {
            openLoginModal();
        }
    }
}

// User / Session UI Updates
function updateUIForSession() {
    const lang = state.language;
    const btnUserLogin = document.getElementById('btnUserLogin');
    const loginBtnText = document.getElementById('loginBtnText');
    const btnAdminSettings = document.getElementById('btnAdminSettings');
    
    if (state.currentUser) {
        loginBtnText.textContent = translations[lang].navLogout + " (" + state.currentUser.username + ")";
        btnUserLogin.classList.add('active');
        btnAdminSettings.style.display = state.currentUser.isAdmin ? 'flex' : 'none';
    } else {
        loginBtnText.textContent = translations[lang].navLogin;
        btnUserLogin.classList.remove('active');
        btnAdminSettings.style.display = 'none';
    }
    if (window.CalcMode && window.CalcMode.applyLock) window.CalcMode.applyLock();
}

// Login / Logout operations
async function handleLogin(username, password) {
    const data = await apiRequest('/api/login', { method: 'POST', body: { username: username.trim(), password } });
    authToken = data.token;
    state.currentUser = { username: data.user.username, isAdmin: !!data.user.isAdmin, permissions: { ...(data.user.permissions || {}) } };
    saveState();
    updateUIForSession();
    return state.currentUser;
}

async function handleSetupAdmin(setupCode, username, password) {
    const data = await apiRequest('/api/setup', { method: 'POST', body: { setupCode: setupCode.trim(), username: username.trim(), password } });
    authToken = data.token;
    state.currentUser = { username: data.user.username, isAdmin: true, permissions: { ...(data.user.permissions || {}) } };
    saveState();
    updateUIForSession();
    return state.currentUser;
}

function handleLogout() {
    authToken = null;
    state.currentUser = null;
    saveState();
    updateUIForSession();
    document.getElementById('settingsModal').style.display = 'none';
}

// User Management
async function addUser(username, password, permQuotation) {
    await apiRequest('/api/users', { method: 'POST', auth: true, body: { username: username.trim(), password, permissions: { createQuotation: !!permQuotation } } });
    await renderSettingsUsersList();
    return true;
}

async function deleteUser(username) {
    const ar = state.language !== 'en';
    if (!confirm(ar ? `حذف الموظف "${username}"؟` : `Delete employee "${username}"?`)) return false;
    try {
        await apiRequest('/api/users?username=' + encodeURIComponent(username), { method: 'DELETE', auth: true });
        await renderSettingsUsersList();
        return true;
    } catch (e) {
        alert(apiErrorMessage(e));
        return false;
    }
}

async function renderSettingsUsersList() {
    const container = document.getElementById('adminUsersListContainer');
    if (!container) return;
    const lang = state.language;
    container.innerHTML = `<div style="text-align:center; color: var(--text-muted); padding: 0.5rem;"><i class="fa-solid fa-spinner fa-spin"></i></div>`;
    let users = [];
    try {
        const data = await apiRequest('/api/users', { auth: true });
        users = (data && data.users) || [];
    } catch (e) {
        container.innerHTML = `<div style="color: var(--danger); font-weight: 700; padding: 0.5rem;">${escapeHtml(apiErrorMessage(e))}</div>`;
        return;
    }
    state.users = users.map(u => ({ username: u.username, isAdmin: u.isAdmin, permissions: u.permissions }));
    container.innerHTML = '';
    const me = state.currentUser ? state.currentUser.username.toLowerCase() : '';

    users.forEach(user => {
        const row = document.createElement('div');
        row.className = 'settings-user-row';
        const canQuote = user.permissions && user.permissions.createQuotation;
        const permText = canQuote ? translations[lang].permQuotation : (lang === 'ar' ? 'بدون صلاحيات' : 'No permissions');
        const isMe = user.username.toLowerCase() === me;
        row.innerHTML = `
            <div class="settings-user-info">
                <span class="settings-user-name">${escapeHtml(user.username)}${isMe ? (lang === 'ar' ? ' (أنت)' : ' (you)') : ''}</span>
                <span class="settings-user-perm">${user.isAdmin ? (lang === 'ar' ? 'مدير النظام' : 'Administrator') : escapeHtml(permText)}</span>
            </div>
            ${!isMe ? `
                <button type="button" class="btn-delete delete-user-btn" title="${lang === 'ar' ? 'حذف المستخدم' : 'Delete User'}" style="width: 2rem; height: 2rem;">
                    <i class="fa-solid fa-trash-can" style="font-size: 0.85rem;"></i>
                </button>
            ` : `<span style="font-size: 0.85rem; color: var(--primary); font-weight: bold;">${lang === 'ar' ? 'مدير النظام' : 'Admin'}</span>`}
        `;
        const deleteBtn = row.querySelector('.delete-user-btn');
        if (deleteBtn) deleteBtn.addEventListener('click', () => deleteUser(user.username));
        container.appendChild(row);
    });
}

// Admin product entries may carry a price after a bar: "Split AC 18 | 2350"
function parseProductEntry(entry) {
    const raw = String(entry || '');
    const m = raw.match(/^(.*?)\s*[|｜]\s*([\d٠-٩.,]+)\s*$/);
    if (!m) return { name: raw.trim(), price: 0 };
    const price = parseFloat(toEnglishDigits(m[2]).replace(/,/g, ''));
    return { name: m[1].trim(), price: isNaN(price) ? 0 : price };
}

// Render autocomplete datalist in index.html dynamically
function renderDatalist() {
    const datalist = document.getElementById('defaultProductNames');
    if (!datalist) return;
    datalist.innerHTML = '';
    if (state.customProducts) {
        state.customProducts.forEach(name => {
            if (name && name.trim()) {
                const opt = document.createElement('option');
                opt.value = parseProductEntry(name).name;
                datalist.appendChild(opt);
            }
        });
    }
}

// Render product autocomplete suggestions list in Admin Settings
function renderAdminSuggestionsList() {
    const container = document.getElementById('adminSuggestionsListContainer');
    if (!container) return;
    container.innerHTML = '';
    const lang = state.language;

    if (!state.customProducts) {
        state.customProducts = [];
    }

    state.customProducts.forEach((productName, index) => {
        const row = document.createElement('div');
        row.style.cssText = 'display: flex; align-items: center; gap: 0.5rem; background: rgba(255, 255, 255, 0.02); padding: 0.4rem 0.5rem; border-radius: var(--radius-sm); border: 1px solid rgba(255,255,255,0.04);';
        
        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'btn-delete';
        deleteBtn.style.cssText = 'width: 1.8rem; height: 1.8rem; display: flex; justify-content: center; align-items: center; min-height: unset;';
        deleteBtn.title = lang === 'ar' ? 'حذف المقترح' : 'Delete Suggestion';
        deleteBtn.innerHTML = '<i class="fa-solid fa-trash-can" style="font-size: 0.75rem;"></i>';
        
        deleteBtn.addEventListener('click', () => {
            state.customProducts.splice(index, 1);
            saveState();
            renderAdminSuggestionsList();
            renderDatalist();
        });
        
        const input = document.createElement('input');
        input.type = 'text';
        input.value = productName;
        input.style.cssText = 'flex-grow: 1; font-size: 0.85rem; padding: 0.35rem 0.6rem; text-align: right; border: 1px dashed rgba(255,255,255,0.15); border-radius: 4px; background: transparent; color: var(--text-primary); font-family: var(--font-family) !important;';
        
        input.addEventListener('input', () => {
            state.customProducts[index] = input.value;
            saveState();
            renderDatalist();
        });
        
        row.appendChild(deleteBtn);
        row.appendChild(input);
        container.appendChild(row);
    });
}

// Render tutorial links manager in Admin Settings
function renderAdminTutorialLinksList() {
    const container = document.getElementById('adminTutorialLinksContainer');
    if (!container) return;
    container.innerHTML = '';
    const lang = state.language || 'ar';
    
    if (!Array.isArray(state.tutorialLinks)) {
        state.tutorialLinks = [];
    }
    
    if (state.tutorialLinks.length === 0) {
        const emptyMsg = document.createElement('div');
        emptyMsg.style.cssText = 'text-align: center; color: var(--text-muted); font-size: 0.9rem; padding: 1rem 0;';
        emptyMsg.textContent = lang === 'ar' ? 'لا توجد شروحات مضافة حالياً.' : 'No tutorial links added yet.';
        container.appendChild(emptyMsg);
        return;
    }
    
    state.tutorialLinks.forEach((item, index) => {
        const row = document.createElement('div');
        row.style.cssText = 'display: flex; align-items: center; gap: 0.5rem; background: rgba(255, 255, 255, 0.02); padding: 0.55rem 0.75rem; border-radius: var(--radius-sm); border: 1px solid rgba(255,255,255,0.04); margin-bottom: 0.4rem; flex-wrap: wrap;';
        
        // Delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'lang-btn';
        deleteBtn.style.cssText = 'background: rgba(220, 53, 69, 0.15); border-color: rgba(220, 53, 69, 0.3); color: #f87171; padding: 0.25rem 0.5rem; font-size: 0.8rem; height: auto; min-height: unset; display: flex; align-items: center; justify-content: center;';
        deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
        deleteBtn.title = lang === 'ar' ? 'حذف رابط الشرح' : 'Delete Tutorial Link';
        
        deleteBtn.addEventListener('click', () => {
            const confirmMsg = lang === 'ar'
                ? `هل أنت متأكد من حذف رابط الشرح "${item.label}"؟`
                : `Are you sure you want to delete the tutorial link "${item.label}"?`;
            if (confirm(confirmMsg)) {
                state.tutorialLinks.splice(index, 1);
                saveState();
                renderAdminTutorialLinksList();
                populateTutorialSelect();
            }
        });
        
        // Title input
        const titleInput = document.createElement('input');
        titleInput.type = 'text';
        titleInput.value = item.label || '';
        titleInput.placeholder = lang === 'ar' ? 'عنوان الشرح' : 'Tutorial Title';
        titleInput.style.cssText = 'flex: 1 1 150px; font-size: 0.85rem; padding: 0.35rem 0.6rem; text-align: right; border: 1px solid rgba(255,255,255,0.15); border-radius: 4px; background: rgba(0, 0, 0, 0.25); color: var(--text-primary); font-family: var(--font-family) !important;';
        
        titleInput.addEventListener('input', () => {
            state.tutorialLinks[index].label = titleInput.value.trim();
            saveState();
            populateTutorialSelect();
        });
        
        // URL input
        const urlInput = document.createElement('input');
        urlInput.type = 'url';
        urlInput.value = item.url || '';
        urlInput.placeholder = 'https://...';
        urlInput.style.cssText = 'flex: 2 1 250px; font-size: 0.85rem; padding: 0.35rem 0.6rem; text-align: left; direction: ltr; border: 1px solid rgba(255,255,255,0.15); border-radius: 4px; background: rgba(0, 0, 0, 0.25); color: var(--text-primary);';
        
        urlInput.addEventListener('input', () => {
            state.tutorialLinks[index].url = urlInput.value.trim();
            saveState();
        });
        
        row.appendChild(deleteBtn);
        row.appendChild(titleInput);
        row.appendChild(urlInput);
        container.appendChild(row);
    });
}

// Quote numbers come from the central server so they are sequential and never repeat.
// If the server cannot be reached, a time-based number (QD-YYMMDD-HHMMSS) is used instead,
// which is still unique on this device.
let quoteNumberRequestId = 0;
async function assignQuoteNumber(el) {
    const requestId = ++quoteNumberRequestId;
    el.textContent = '...';
    let text;
    try {
        const data = await apiRequest('/api/quote', { method: 'POST' });
        if (!data || !Number.isFinite(Number(data.number))) throw new Error('bad_response');
        text = 'QD-' + Number(data.number);
    } catch (e) {
        const d = new Date();
        const p = n => String(n).padStart(2, '0');
        text = 'QD-' + p(d.getFullYear() % 100) + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes()) + p(d.getSeconds());
    }
    if (requestId === quoteNumberRequestId) { el.textContent = text; if (el.id === 'quoteNumber') updateQuoteQr(); }
}

// the QR follows what is typed in the quotation
document.addEventListener('input', e => {
    if (e.target && e.target.id === 'quoteValidityDays') {
        updateQuoteValidity();
        const d = Math.round(Number(e.target.value));
        if (d >= 1 && d <= 90) { state.quoteValidityDays = d; saveState(); }
    }
});

// QR code of the quotation: a link to this very quotation's PDF, which stops working when the quote expires.
// The id is chosen here (it must be printed before the PDF exists); the secret key lets only this browser
// replace the stored PDF later. Every time the quote's PDF is made (download, WhatsApp, print) it is
// stored under that id with the validity date as its end (api/share.js).
let quoteDoc = null;   // { id, key, until: Date }
function randomToken(len) {
    const abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    const bytes = new Uint8Array(len);
    (window.crypto || window.msCrypto).getRandomValues(bytes);
    return Array.from(bytes, b => abc[b % abc.length]).join('');
}
function quoteValidityDays() {
    const el = document.getElementById('quoteValidityDays');
    let d = Math.round(Number(el ? el.value : state.quoteValidityDays) || 15);
    return Math.min(90, Math.max(1, d));
}
function quoteLinkUrl() {
    const origin = API_BASE || window.location.origin;
    return quoteDoc ? `${origin}/f/${quoteDoc.id}` : '';
}
function updateQuoteValidity() {
    if (!quoteDoc) return;
    const days = quoteValidityDays();
    const until = new Date();
    until.setDate(until.getDate() + days);
    until.setHours(23, 59, 59, 0);        // valid to the end of that day
    quoteDoc.until = until;
    const lang = state.language;
    const el = document.getElementById('quoteValidUntil');
    if (el) {
        el.textContent = until.toLocaleDateString(lang === 'ar' ? 'ar-SA-u-ca-gregory-nu-latn' : 'en-GB', { year: 'numeric', month: 'long', day: 'numeric' });
        el.dir = lang === 'ar' ? 'rtl' : 'ltr';
    }
    const hint = document.getElementById('quoteQrHint');
    if (hint) hint.textContent = lang === 'ar'
        ? `امسح الرمز بكاميرا الجوال لفتح نسخة من عرض السعر هذا. يعمل حتى ${el ? el.textContent : ''} ثم يتوقف.`
        : `Scan with a phone camera to open this quotation. Works until ${el ? el.textContent : ''}, then stops.`;
}
function updateQuoteQr() {
    const img = document.getElementById('quoteQrImg');
    if (!img || typeof qrcode !== 'function' || !quoteDoc) return;
    try {
        const qr = qrcode(0, 'M');
        qr.addData(quoteLinkUrl());
        qr.make();
        img.src = qr.createDataURL(6, 2);
    } catch (e) { /* leave the old picture */ }
    const n = document.getElementById('quoteQrNumber');
    const num = (document.getElementById('quoteNumber') || {}).textContent || '';
    if (n) n.textContent = num.trim();
}
// store (or replace) this quotation's PDF under its QR link; resolves to the link
async function publishQuoteDoc(blob) {
    if (!quoteDoc) throw new Error('no_quote');
    updateQuoteValidity();
    const data = await window.ShareTools.blobToBase64(blob);
    const res = await apiRequest('/api/share', { method: 'POST', body: {
        id: quoteDoc.id, key: quoteDoc.key, data, name: modalPdfName(true), expiresAt: quoteDoc.until.toISOString(), kind: 'quote'
    } });
    if (!res || !res.url) throw new Error('no_url');
    return res.url;
}
function publishQuoteQuietly(blob) {
    publishQuoteDoc(blob).catch(e => {
        console.warn('quote link not stored', e);
        showToast(state.language === 'en' ? 'The QR copy could not be stored (no connection?)' : 'تعذّر حفظ نسخة الرمز على الخادم (تحقق من الإنترنت)');
    });
}

// Quotation Formatter
function renderQuotation() {
    const lang = state.language;
    const currency = getActiveCurrency();
    
    // Set date
    const dateEl = document.getElementById('quoteDate');
    const today = new Date();
    const formattedDate = today.toLocaleDateString(lang === 'ar' ? 'ar-SA-u-ca-gregory-nu-latn' : 'en-GB', {
        year: 'numeric', month: 'long', day: 'numeric'
    });
    dateEl.textContent = formattedDate;
    dateEl.dir = lang === 'ar' ? 'rtl' : 'ltr';
    
    // a new quotation: new number, new QR link
    quoteDoc = { id: randomToken(24), key: randomToken(32), until: null };
    const daysEl = document.getElementById('quoteValidityDays');
    if (daysEl) daysEl.value = Math.min(90, Math.max(1, Math.round(Number(state.quoteValidityDays) || 15)));
    updateQuoteValidity();

    // Set quote number
    const quoteNumEl = document.getElementById('quoteNumber');
    assignQuoteNumber(quoteNumEl);
    
    // Set prepared by
    const preparedByInput = document.getElementById('quotePreparedByInput');
    preparedByInput.value = state.currentUser ? state.currentUser.username : (lang === 'ar' ? 'الموظف' : 'Staff');
    
    // Fill items table
    const tbody = document.querySelector('#quoteItemsTable tbody');
    tbody.innerHTML = '';
    
    let itemIndex = 1;
    let grandOriginalSum = 0;
    let grandNetSum = 0;
    
    state.groups.forEach((group, gIndex) => {
        let groupOriginalTotal = 0;
        group.products.forEach(p => groupOriginalTotal += p.price * p.quantity);
        
        let currentPrice = groupOriginalTotal;
        const totalQuantity = group.products.reduce((sum, p) => sum + ((Number(p.price) || 0) > 0 ? (Number(p.quantity) || 0) : 0), 0);
        
        // Calculate group net price after discounts
        let groupNetPrice = groupOriginalTotal;
        if (group.discounts.length > 0 && groupOriginalTotal > 0) {
            group.discounts.forEach(discount => {
                let discountAmount = 0;
                if (discount.type === 'percent') {
                    discountAmount = preciseRound(currentPrice * (discount.value / 100));
                } else {
                    discountAmount = preciseRound(discount.value * totalQuantity);
                }
                currentPrice = Math.max(0, preciseRound(currentPrice - discountAmount));
            });
            groupNetPrice = currentPrice;
        }
        
        const groupDiscountRatio = groupOriginalTotal > 0 ? (groupOriginalTotal - groupNetPrice) / groupOriginalTotal : 0;
        
        group.products.forEach((product, pIndex) => {
            const prodName = product.name.trim() || (lang === 'ar' ? `منتج المجموعة ${gIndex+1} - رقم ${pIndex+1}` : `Product G${gIndex+1} - #${pIndex+1}`);
            const originalLineVal = product.price * product.quantity;
            const discountLineVal = originalLineVal * groupDiscountRatio;
            const netLineVal = originalLineVal - discountLineVal;
            
            const tr = document.createElement('tr');
            const discountPctText = (groupDiscountRatio * 100).toFixed(1) + "%";
            const safeName = String(prodName).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
            tr.innerHTML = `
                <td class="qx-c qx-idx">${itemIndex++}</td>
                <td class="qx-name">${safeName}</td>
                <td class="qx-c">${product.quantity}</td>
                <td class="qx-c qx-num">${formatNumber(Number(product.price) || 0)}</td>
                <td class="qx-c qx-num">${formatNumber(originalLineVal)}</td>
                <td class="qx-c qx-disc">${groupDiscountRatio > 0 ? discountPctText : '—'}</td>
                <td class="qx-c qx-num qx-net">${formatNumber(netLineVal)}</td>
            `;
            tbody.appendChild(tr);
        });
        
        grandOriginalSum += groupOriginalTotal;
        grandNetSum += groupNetPrice;
    });
    
    // Fill Totals Block
    const quoteOriginalSumEl = document.getElementById('quoteOriginalSum');
    const quoteDiscountSumEl = document.getElementById('quoteDiscountSum');
    const quoteBeforeVatSumEl = document.getElementById('quoteBeforeVatSum');
    const quoteVatRowEl = document.getElementById('quoteVatRow');
    const quoteVatSumEl = document.getElementById('quoteVatSum');
    const quoteVatRateLabelEl = document.getElementById('quoteVatRateLabel');
    const quoteFinalSumEl = document.getElementById('quoteFinalSum');
    
    const grandTotalSavedValue = Math.max(0, preciseRound(grandOriginalSum - grandNetSum));
    
    quoteOriginalSumEl.textContent = `${formatNumber(grandOriginalSum)} ${currency}`;
    const curLabel = document.getElementById('quoteCurrencyLabel');
    if (curLabel) curLabel.textContent = currency;
    updateQuoteQr();
    quoteDiscountSumEl.textContent = `-${formatNumber(grandTotalSavedValue)} ${currency}`;
    quoteBeforeVatSumEl.textContent = `${formatNumber(grandNetSum)} ${currency}`;
    
    let vatAmount = 0;
    if (state.applyVat) {
        vatAmount = preciseRound(grandNetSum * (state.vatRate / 100));
        quoteVatRowEl.style.display = 'flex';
        quoteVatRateLabelEl.textContent = formatNumberForVatLabel(state.vatRate);
        quoteVatSumEl.textContent = `${formatNumber(vatAmount)} ${currency}`;
    } else {
        quoteVatRowEl.style.display = 'none';
    }
    
    const grandFinalNet = preciseRound(grandNetSum + vatAmount);
    quoteFinalSumEl.textContent = `${formatNumber(grandFinalNet)} ${currency}`;
    
    renderTerms();
}

// Render dynamic terms and conditions
function renderTerms() {
    const editContainer = document.getElementById('quoteTermsEditContainer');
    const printList = document.getElementById('quoteTermsPrintList');
    if (!editContainer || !printList) return;
    
    editContainer.innerHTML = '';
    printList.innerHTML = '';
    
    state.terms.forEach((term, index) => {
        const row = document.createElement('div');
        row.style.display = 'flex';
        row.style.alignItems = 'center';
        row.style.gap = '0.5rem';
        row.style.marginBottom = '0.25rem';
        
        const input = document.createElement('input');
        input.type = 'text';
        input.value = term;
        input.style.flexGrow = '1';
        input.style.fontSize = '0.85rem';
        input.style.padding = '0.3rem 0.5rem';
        input.style.border = '1px dashed #cbd5e1';
        input.style.background = '#fff';
        input.style.color = '#333';
        input.style.borderRadius = '4px';
        input.style.textAlign = 'right';
        
        input.addEventListener('input', () => {
            state.terms[index] = input.value;
            li.textContent = input.value;
            saveState();
        });
        
        const removeBtn = document.createElement('button');
        removeBtn.type = 'button';
        removeBtn.innerHTML = '&times;';
        removeBtn.style.color = '#ef4444';
        removeBtn.style.fontSize = '1.3rem';
        removeBtn.style.cursor = 'pointer';
        removeBtn.style.padding = '0 0.25rem';
        removeBtn.style.border = 'none';
        removeBtn.style.background = 'transparent';
        removeBtn.style.lineHeight = '1';
        removeBtn.title = state.language === 'ar' ? 'حذف الشرط' : 'Delete Term';
        
        removeBtn.addEventListener('click', () => {
            state.terms.splice(index, 1);
            saveState();
            renderTerms();
        });
        
        row.appendChild(removeBtn);
        row.appendChild(input);
        editContainer.appendChild(row);
        
        const li = document.createElement('li');
        li.textContent = term;
        printList.appendChild(li);
    });
}


// Results PDF Formatter
function renderResultsPdf() {
    const lang = state.language;
    const currency = getActiveCurrency();
    
    // Set date
    const dateEl = document.getElementById('pdfReportDate');
    const today = new Date();
    const formattedDate = today.toLocaleDateString(lang === 'ar' ? 'ar-SA-u-ca-gregory-nu-latn' : 'en-GB', {
        year: 'numeric', month: 'long', day: 'numeric'
    });
    dateEl.textContent = formattedDate;
    
    // Fill groups results container
    const pdfGroupsContainer = document.getElementById('pdfGroupsContainer');
    pdfGroupsContainer.innerHTML = '';
    
    let grandOriginalSum = 0;
    let grandNetSum = 0;
    
    state.groups.forEach((group, gIndex) => {
        let groupOriginalTotal = 0;
        group.products.forEach(p => groupOriginalTotal += p.price * p.quantity);
        grandOriginalSum += groupOriginalTotal;
        
        const totalQuantity = group.products.reduce((sum, p) => sum + ((Number(p.price) || 0) > 0 ? (Number(p.quantity) || 0) : 0), 0);
        
        // Products rows html
        let productsRowsHtml = '';
        group.products.forEach((product, pIndex) => {
            const prodName = product.name.trim() || (lang === 'ar' ? `منتج المجموعة ${gIndex+1} - رقم ${pIndex+1}` : `Product G${gIndex+1} - #${pIndex+1}`);
            const lineTotal = product.price * product.quantity;
            productsRowsHtml += `
                <tr style="border-bottom: 1px solid #e2e8f0;">
                    <td style="padding: 0.5rem; text-align: center; border: 1px solid #e2e8f0;">${pIndex + 1}</td>
                    <td style="padding: 0.5rem; border: 1px solid #e2e8f0;">${prodName}</td>
                    <td style="padding: 0.5rem; text-align: center; border: 1px solid #e2e8f0;">${product.quantity}</td>
                    <td style="padding: 0.5rem; text-align: center; border: 1px solid #e2e8f0; font-family: monospace;">${formatNumber(product.price)} ${currency}</td>
                    <td style="padding: 0.5rem; text-align: center; border: 1px solid #e2e8f0; font-family: monospace;">${lineTotal ? formatNumber(lineTotal) : '0.00'} ${currency}</td>
                </tr>
            `;
        });
        
        // Trace steps and build discount steps html
        let discountStepsHtml = '';
        let currentPrice = groupOriginalTotal;
        let groupNetPrice = groupOriginalTotal;
        
        if (group.discounts.length === 0 || groupOriginalTotal <= 0) {
            discountStepsHtml = `<div style="color: #64748b; font-style: italic;">${translations[lang].noDiscounts}</div>`;
        } else {
            group.discounts.forEach((discount, dIndex) => {
                const startValue = currentPrice;
                let discountAmount = 0;
                let detailsText = '';
                
                if (discount.type === 'percent') {
                    const pct = discount.value || 0;
                    discountAmount = startValue * (pct / 100);
                    discountAmount = preciseRound(discountAmount);
                    detailsText = `${pct}%`;
                } else {
                    const val = discount.value || 0;
                    discountAmount = preciseRound(val * totalQuantity);
                    if (totalQuantity > 1) {
                        detailsText = `${formatNumber(val)} ${currency} × ${totalQuantity}`;
                    } else {
                        detailsText = `${formatNumber(val)} ${currency}`;
                    }
                }
                
                const endValue = Math.max(0, preciseRound(startValue - discountAmount));
                currentPrice = endValue;
                
                discountStepsHtml += `
                    <div style="display: flex; justify-content: space-between; gap: 0.5rem; border-bottom: 1px dashed #e2e8f0; padding-bottom: 0.25rem;">
                        <span style="color: #64748b;">${translations[lang].stepLabel} ${dIndex + 1}:</span>
                        <span>
                            ${formatNumber(startValue)} 
                            <span style="color: #e11d48; font-weight: bold;"> - ${detailsText} (${formatNumber(discountAmount)})</span>
                            ➔ <span style="font-weight: bold; color: #0f172a;">${formatNumber(endValue)} ${currency}</span>
                        </span>
                    </div>
                `;
            });
            groupNetPrice = currentPrice;
        }
        grandNetSum += groupNetPrice;
        
        // VAT & Final sums per group
        let groupVatAmount = 0;
        let groupFinalPrice = groupNetPrice;
        if (state.applyVat) {
            groupVatAmount = preciseRound(groupNetPrice * (state.vatRate / 100));
            groupFinalPrice = preciseRound(groupNetPrice + groupVatAmount);
        }
        
        const groupTitle = group.name.trim() || `${translations[lang].groupTitle} ${gIndex + 1}`;
        
        const groupSection = document.createElement('div');
        groupSection.className = 'pdf-group-card';
        groupSection.style.cssText = 'border: 1px solid #e2e8f0; border-radius: 8px; padding: 1.25rem; background: #fff; margin-bottom: 1rem; page-break-inside: avoid;';
        groupSection.innerHTML = `
            <h3 style="font-size: 1.15rem; font-weight: 800; color: #1e293b; border-bottom: 2px solid #cbd5e1; padding-bottom: 0.5rem; margin: 0 0 0.75rem 0; display: flex; justify-content: space-between;">
                <span>${groupTitle}</span>
            </h3>
            
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 0.75rem; font-size: 0.9rem; text-align: right;">
                <thead>
                    <tr style="background: #f8fafc; border-bottom: 2px solid #cbd5e1;">
                        <th style="padding: 0.5rem; border: 1px solid #e2e8f0; width: 40px; text-align: center;">م</th>
                        <th style="padding: 0.5rem; border: 1px solid #e2e8f0;">اسم الصنف</th>
                        <th style="padding: 0.5rem; border: 1px solid #e2e8f0; text-align: center; width: 60px;">الكمية</th>
                        <th style="padding: 0.5rem; border: 1px solid #e2e8f0; text-align: center; width: 100px;">سعر الوحدة</th>
                        <th style="padding: 0.5rem; border: 1px solid #e2e8f0; text-align: center; width: 100px;">الإجمالي</th>
                    </tr>
                </thead>
                <tbody>
                    ${productsRowsHtml}
                </tbody>
            </table>
            
            <div style="display: grid; grid-template-columns: 1.5fr 1fr; gap: 1rem; font-size: 0.85rem; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 0.75rem;">
                <div>
                    <h4 style="font-weight: 700; color: #475569; margin: 0 0 0.35rem 0;">خطوات الخصم المتسلسل:</h4>
                    <div style="display: flex; flex-direction: column; gap: 0.25rem;">
                        ${discountStepsHtml}
                    </div>
                </div>
                <div style="display: flex; flex-direction: column; gap: 0.3rem; justify-content: center; border-right: 1px solid #cbd5e1; padding-right: 1rem;">
                    <div style="display: flex; justify-content: space-between; gap: 0.5rem;">
                        <span style="color: #64748b;">إجمالي السعر الأصلي:</span>
                        <span style="font-weight: 700;">${formatNumber(groupOriginalTotal)} ${currency}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; gap: 0.5rem;">
                        <span style="color: #64748b;">مبلغ الخصم الكلي:</span>
                        <span style="font-weight: 700; color: #e11d48;">-${formatNumber(groupOriginalTotal - groupNetPrice)} ${currency}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; gap: 0.5rem;">
                        <span style="color: #64748b;">الصافي قبل الضريبة:</span>
                        <span style="font-weight: 700; color: #0f766e;">${formatNumber(groupNetPrice)} ${currency}</span>
                    </div>
                    ${state.applyVat ? `
                    <div style="display: flex; justify-content: space-between; gap: 0.5rem;">
                        <span style="color: #64748b;">الضريبة (${formatNumberForVatLabel(state.vatRate)}%):</span>
                        <span style="font-weight: 700;">${formatNumber(groupVatAmount)} ${currency}</span>
                    </div>
                    <div style="display: flex; justify-content: space-between; gap: 0.5rem; border-top: 1px dashed #cbd5e1; padding-top: 0.25rem; margin-top: 0.25rem; font-weight: 800; font-size: 0.9rem;">
                        <span style="color: #1e293b;">الصافي النهائي:</span>
                        <span style="color: #059669;">${formatNumber(groupFinalPrice)} ${currency}</span>
                    </div>
                    ` : ''}
                </div>
            </div>
        `;
        
        pdfGroupsContainer.appendChild(groupSection);
    });
    
    // Fill overall totals
    const pdfGrandOriginalSum = document.getElementById('pdfGrandOriginalSum');
    const pdfGrandDiscountSum = document.getElementById('pdfGrandDiscountSum');
    const pdfGrandBeforeVatSum = document.getElementById('pdfGrandBeforeVatSum');
    const pdfGrandVatRow = document.getElementById('pdfGrandVatRow');
    const pdfGrandVatSum = document.getElementById('pdfGrandVatSum');
    const pdfGrandVatRateLabel = document.getElementById('pdfGrandVatRateLabel');
    const pdfGrandFinalSum = document.getElementById('pdfGrandFinalSum');
    
    const grandTotalSavedValue = Math.max(0, preciseRound(grandOriginalSum - grandNetSum));
    
    pdfGrandOriginalSum.textContent = `${formatNumber(grandOriginalSum)} ${currency}`;
    pdfGrandDiscountSum.textContent = `-${formatNumber(grandTotalSavedValue)} ${currency}`;
    pdfGrandBeforeVatSum.textContent = `${formatNumber(grandNetSum)} ${currency}`;
    
    let vatAmount = 0;
    if (state.applyVat) {
        vatAmount = preciseRound(grandNetSum * (state.vatRate / 100));
        pdfGrandVatRow.style.display = 'flex';
        pdfGrandVatRateLabel.textContent = formatNumberForVatLabel(state.vatRate);
        pdfGrandVatSum.textContent = `${formatNumber(vatAmount)} ${currency}`;
    } else {
        pdfGrandVatRow.style.display = 'none';
    }
    
    const grandFinalNet = preciseRound(grandNetSum + vatAmount);
    pdfGrandFinalSum.textContent = `${formatNumber(grandFinalNet)} ${currency}`;
}

// openPrintWindow removed - printing is now inline

// Setup all event listeners
function setupEventListeners() {
    btnLangAr.addEventListener('click', () => setLanguage('ar'));
    btnLangEn.addEventListener('click', () => setLanguage('en'));

    themeSelect.addEventListener('change', () => {
        if (state.lockTheme) {
            themeSelect.value = state.lockedTheme;
            return;
        }
        state.theme = themeSelect.value;
        applyTheme(state.theme);
        saveState();
    });

    btnAddGroup.addEventListener('click', () => {
        state.groups.push({
            id: generateId(),
            name: getGroupName(state.groups.length, state.language),
            products: [{ id: generateId(), name: '', price: '', quantity: '' }],
            discounts: [],
            activePresetId: null
        });
        saveState();
        renderGroups();
        calculate();
    });

    currencySelect.addEventListener('change', () => {
        state.currency = currencySelect.value;
        toggleCustomCurrencyVisibility();
        saveState();
        renderGroups();
        calculate();
    });

    customCurrencyInput.addEventListener('input', () => {
        state.customCurrency = customCurrencyInput.value;
        saveState();
        renderGroups();
        calculate();
    });

    applyVatCheckbox.addEventListener('change', () => {
        state.applyVat = applyVatCheckbox.checked;
        saveState();
        calculate();
    });

    vatRateInput.addEventListener('input', () => {
        let val = vatRateInput.value;
        val = toEnglishDigits(val);
        val = val.replace(/[^0-9.]/g, '');
        const parts = val.split('.');
        if (parts.length > 2) {
            val = parts[0] + '.' + parts.slice(1).join('');
        }
        vatRateInput.value = val;
        state.vatRate = parseFloat(val) || 0;
        saveState();
        calculate();
    });

    vatRateInput.addEventListener('blur', () => {
        vatRateInput.value = state.vatRate;
    });

    btnCopyReport.addEventListener('click', copyReportToClipboard);

    // Modal toggle buttons & elements
    const btnUserLogin = document.getElementById('btnUserLogin');
    const btnAdminSettings = document.getElementById('btnAdminSettings');
    const btnCreateQuotation = document.getElementById('btnCreateQuotation');
    
    const loginModal = document.getElementById('loginModal');
    const settingsModal = document.getElementById('settingsModal');
    const quotationModal = document.getElementById('quotationModal');
    
    const btnCloseLogin = document.getElementById('btnCloseLogin');
    const btnCloseSettings = document.getElementById('btnCloseSettings');
    const btnCloseQuotation = document.getElementById('btnCloseQuotation');
    const btnCloseQuotationFooter = document.getElementById('btnCloseQuotationFooter');
    
    // Login Modal events
    btnUserLogin.addEventListener('click', () => {
        if (state.currentUser) {
            handleLogout();
        } else {
            openLoginModal();
        }
    });
    
    btnCloseLogin.addEventListener('click', () => {
        loginModal.style.display = 'none';
    });
    
    document.getElementById('loginForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const usernameInput = document.getElementById('loginUsername').value;
        const passwordInput = document.getElementById('loginPassword').value;
        const submitBtn = loginModal.querySelector('.login-submit');
        document.getElementById('loginErrorMsg').style.display = 'none';
        if (loginMode === 'setup') {
            const confirmVal = (document.getElementById('loginPasswordConfirm') || {}).value;
            if (passwordInput !== confirmVal) return showLoginError(apiErrorMessage({ code: 'password_mismatch' }));
        }
        submitBtn.disabled = true;
        submitBtn.classList.add('loading');
        try {
            const user = loginMode === 'setup'
                ? await handleSetupAdmin(document.getElementById('loginSetupCode').value, usernameInput, passwordInput)
                : await handleLogin(usernameInput, passwordInput);
            loginModal.style.display = 'none';
            document.getElementById('loginPassword').value = '';
            if (user.isAdmin) {
                openSettingsModal();
            } else {
                showToast(state.language === 'ar' ? `أهلاً ${user.username} 👋` : `Welcome ${user.username} 👋`);
            }
        } catch (err) {
            if (err.code === 'already_set_up') setLoginMode('login');
            showLoginError(apiErrorMessage(err));
            document.getElementById('loginPassword').select();
        } finally {
            submitBtn.disabled = false;
            submitBtn.classList.remove('loading');
        }
    });

    // Login: show/hide password + Caps Lock warning
    const btnToggleLoginPassword = document.getElementById('btnToggleLoginPassword');
    const loginPasswordEl = document.getElementById('loginPassword');
    if (btnToggleLoginPassword && loginPasswordEl) {
        btnToggleLoginPassword.addEventListener('click', () => {
            const show = loginPasswordEl.type === 'password';
            loginPasswordEl.type = show ? 'text' : 'password';
            btnToggleLoginPassword.innerHTML = show ? '<i class="fa-solid fa-eye-slash"></i>' : '<i class="fa-solid fa-eye"></i>';
            loginPasswordEl.focus();
        });
        const capsWarn = document.getElementById('loginCapsWarn');
        const checkCaps = (e) => {
            if (capsWarn && e.getModifierState) capsWarn.classList.toggle('show', e.getModifierState('CapsLock'));
        };
        loginPasswordEl.addEventListener('keydown', checkCaps);
        loginPasswordEl.addEventListener('keyup', checkCaps);
    }
    ['loginUsername', 'loginPassword'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('input', () => { document.getElementById('loginErrorMsg').style.display = 'none'; });
    });

    // Hash change and popstate event listeners for settings and routing
    window.addEventListener('hashchange', checkAdminHash);
    window.addEventListener('popstate', checkAdminHash);

    // Logout from admin settings
    const btnAdminLogout = document.getElementById('btnAdminLogout');
    if (btnAdminLogout) {
        btnAdminLogout.addEventListener('click', () => {
            handleLogout();
            window.location.hash = '';
        });
    }
    
    // Settings Modal events
    btnAdminSettings.addEventListener('click', () => {
        settingsModal.style.display = 'flex';
        document.getElementById('settingsToggleProductList').checked = state.showProductList;
        document.getElementById('settingsToggleDisableOffline').checked = !!state.disableOffline;
        document.getElementById('settingsToggleCalcHistory').checked = state.calcHistory !== false;
        document.getElementById('settingsToggleCalcProducts').checked = state.calcProducts !== false;
        document.getElementById('settingsToggleCalcClearConfirm').checked = !!state.calcClearConfirm;
    { const g = document.getElementById('settingsToggleCalcGuide'); if (g) g.checked = state.calcGuide !== false; }
    { const vm = document.getElementById('settingsViewMode'); if (vm) vm.value = state.viewMode || 'free'; }
        document.getElementById('settingsToggleThemeLock').checked = state.lockTheme;
        document.getElementById('settingsLockedThemeSelect').value = state.lockedTheme;
        document.getElementById('settingsProgramTitleInput').value = state.programTitle || '';
        document.getElementById('settingsProgramSubtitleInput').value = state.programSubtitle || '';
        document.getElementById('settingsProgramTitleEnInput').value = state.programTitleEn || '';
        document.getElementById('settingsProgramSubtitleEnInput').value = state.programSubtitleEn || '';
        renderSettingsUsersList();
        populateVisibilityCheckboxes();
        renderAdminSuggestionsList();
        renderAdminTutorialLinksList();
        renderAdminCustomVideosList();
    });
    
    btnCloseSettings.addEventListener('click', () => {
        settingsModal.style.display = 'none';
    });
    
    document.getElementById('settingsToggleProductList').addEventListener('change', () => {
        state.showProductList = document.getElementById('settingsToggleProductList').checked;
        saveState();
        renderGroups();
    });

    document.getElementById('settingsToggleDisableOffline').addEventListener('change', () => {
        state.disableOffline = document.getElementById('settingsToggleDisableOffline').checked;
        saveState();
        checkOfflineStatus();
    });

    const viewModeSel = document.getElementById('settingsViewMode');
    if (viewModeSel) viewModeSel.addEventListener('change', () => {
        state.viewMode = ['free', 'calc', 'detailed'].includes(viewModeSel.value) ? viewModeSel.value : 'free';
        saveState();
        if (window.CalcMode && window.CalcMode.applyLock) window.CalcMode.applyLock();
    });

    const CALC_TOGGLES = { CalcHistory: 'calcHistory', CalcProducts: 'calcProducts', CalcClearConfirm: 'calcClearConfirm', CalcGuide: 'calcGuide' };
    Object.keys(CALC_TOGGLES).forEach(name => {
        const cb = document.getElementById('settingsToggle' + name);
        if (!cb) return;
        cb.addEventListener('change', () => {
            state[CALC_TOGGLES[name]] = cb.checked;
            saveState();
            if (window.CalcMode) window.CalcMode.render();
        });
    });

    // Button visibility settings listeners
    const btnVisibilityToggles = [
        { id: 'visibilityBtnCopyReport', key: 'copyReport' },
        { id: 'visibilityBtnCreateResultsPdf', key: 'exportPdf' },
        { id: 'visibilityBtnExportCSV', key: 'exportCsv' },
        { id: 'visibilityBtnWhatsAppSendPdf', key: 'whatsappSendPdf' },
        { id: 'visibilityBtnCreateQuotation', key: 'createQuotation' },
        { id: 'visibilityBtnSaveProject', key: 'saveProject' },
        { id: 'visibilityBtnLoadProject', key: 'loadProject' }
    ];

    btnVisibilityToggles.forEach(item => {
        const el = document.getElementById(item.id);
        if (el) {
            el.addEventListener('change', () => {
                state.visibleButtons[item.key] = el.checked;
                saveState();
                applyVisibleButtons();
            });
        }
    });
    
    document.getElementById('settingsToggleThemeLock').addEventListener('change', () => {
        state.lockTheme = document.getElementById('settingsToggleThemeLock').checked;
        if (state.lockTheme) {
            themeSelect.disabled = true;
            themeSelect.value = state.lockedTheme;
            applyTheme(state.lockedTheme);
        } else {
            themeSelect.disabled = false;
            themeSelect.value = state.theme;
            applyTheme(state.theme);
        }
        saveState();
    });
    
    document.getElementById('settingsLockedThemeSelect').addEventListener('change', () => {
        state.lockedTheme = document.getElementById('settingsLockedThemeSelect').value;
        if (state.lockTheme) {
            themeSelect.value = state.lockedTheme;
            applyTheme(state.lockedTheme);
        }
        saveState();
    });
    
    document.getElementById('settingsProgramTitleInput').addEventListener('input', () => {
        state.programTitle = document.getElementById('settingsProgramTitleInput').value;
        saveState();
        applyProgramTitle();
    });

    document.getElementById('settingsProgramSubtitleInput').addEventListener('input', () => {
        state.programSubtitle = document.getElementById('settingsProgramSubtitleInput').value;
        saveState();
        applyProgramTitle();
    });

    document.getElementById('settingsProgramTitleEnInput').addEventListener('input', () => {
        state.programTitleEn = document.getElementById('settingsProgramTitleEnInput').value;
        saveState();
        applyProgramTitle();
    });

    document.getElementById('settingsProgramSubtitleEnInput').addEventListener('input', () => {
        state.programSubtitleEn = document.getElementById('settingsProgramSubtitleEnInput').value;
        saveState();
        applyProgramTitle();
    });
    
    document.getElementById('addUserForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const newUsernameInput = document.getElementById('newUsername');
        const newUserPasswordInput = document.getElementById('newUserPassword');
        const newUserPermQuotationInput = document.getElementById('newUserPermQuotation');
        const submitBtn = e.target.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.disabled = true;
        try {
            await addUser(newUsernameInput.value, newUserPasswordInput.value, newUserPermQuotationInput.checked);
            newUsernameInput.value = '';
            newUserPasswordInput.value = '';
            newUserPermQuotationInput.checked = true;
        } catch (err) {
            alert(apiErrorMessage(err));
        } finally {
            if (submitBtn) submitBtn.disabled = false;
        }
    });

    // Change own password (server-side)
    const changePasswordForm = document.getElementById('changePasswordForm');
    if (changePasswordForm) {
        changePasswordForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const cur = document.getElementById('cpCurrent');
            const nw = document.getElementById('cpNew');
            const cf = document.getElementById('cpConfirm');
            const msg = document.getElementById('cpMsg');
            const ar = state.language !== 'en';
            const show = (text, ok) => { msg.textContent = text; msg.style.display = 'block'; msg.style.color = ok ? 'var(--success)' : 'var(--danger)'; };
            if (nw.value !== cf.value) return show(apiErrorMessage({ code: 'password_mismatch' }), false);
            const btn = changePasswordForm.querySelector('button[type="submit"]');
            btn.disabled = true;
            try {
                const data = await apiRequest('/api/password', { method: 'POST', auth: true, body: { currentPassword: cur.value, newPassword: nw.value } });
                authToken = data.token;
                cur.value = nw.value = cf.value = '';
                show(ar ? 'تم تغيير كلمة المرور، وأُغلقت جلساتك الأخرى.' : 'Password changed. Your other sessions were signed out.', true);
            } catch (err) {
                show(apiErrorMessage(err), false);
            } finally {
                btn.disabled = false;
            }
        });
    }

    // Expand all groups globally (Uncollapse all)
    document.getElementById('btnExpandAll').addEventListener('click', () => {
        state.groups.forEach(g => g.collapsed = false);
        saveState();
        renderGroups();
    });

    // Collapse all except first group globally
    document.getElementById('btnCollapseAllExceptFirst').addEventListener('click', () => {
        state.groups.forEach((g, index) => {
            g.collapsed = (index !== 0);
        });
        saveState();
        renderGroups();
    });

    // Clear the whole calculation: keep a single empty group ready for a new one
    const btnResetCalculation = document.getElementById('btnResetCalculation');
    if (btnResetCalculation) {
        btnResetCalculation.addEventListener('click', () => {
            const lang = state.language === 'en' ? 'en' : 'ar';
            const hasData = state.groups.length > 1 || state.groups.some(g =>
                (Array.isArray(g.discounts) && g.discounts.length > 0) ||
                (Array.isArray(g.products) && g.products.some(p => String(p.name || '').trim() || String(p.price || '').trim() || String(p.quantity || '').trim())));
            if (hasData && !confirm(translations[lang].resetCalculationConfirm)) return;
            state.groups = [{
                id: generateId(),
                name: getGroupName(0, lang),
                products: [{ id: generateId(), name: '', price: '', quantity: '' }],
                discounts: [],
                activePresetId: '',
                collapsed: false
            }];
            const targetInput = document.getElementById('targetFinalPriceInput');
            if (targetInput) targetInput.value = '';
            const badge = document.getElementById('reverseDiscountBadge');
            if (badge) badge.style.display = 'none';
            saveState();
            renderGroups();
            calculate();
            const container = document.getElementById('groupsContainer');
            const headerBar = document.querySelector('.groups-header-bar');
            if (container) {
                (headerBar || container).scrollIntoView({ behavior: 'smooth', block: 'start' });
                const firstInput = container.querySelector('input');
                if (firstInput) setTimeout(() => firstInput.focus({ preventScroll: true }), 350);
            }
            showToast(translations[lang].resetCalculationDone);
        });
    }

    // Tutorial dropdown navigation -> Video Gallery Modal
    document.getElementById('tutorialSelect').addEventListener('change', (e) => {
        const val = e.target.value;
        if (!val) return;
        
        const allVideos = getAllVideosList();
        let activeIdx = -1;
        
        if (val.startsWith('custom_')) {
            const idx = parseInt(val.replace('custom_', ''), 10);
            activeIdx = allVideos.findIndex(v => v.isCustom && v.customIndex === idx);
        } else {
            activeIdx = allVideos.findIndex(v => !v.isCustom && v.key === val);
        }
        
        if (activeIdx !== -1) {
            openVideoGallery(activeIdx);
        }
        
        e.target.value = ''; // Reset select placeholder
    });

    // Form to add autocomplete product suggestions
    const addSuggestionForm = document.getElementById('addSuggestionForm');
    if (addSuggestionForm) {
        addSuggestionForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const input = document.getElementById('newSuggestionName');
            const val = input.value.trim();
            if (val) {
                if (!state.customProducts) {
                    state.customProducts = [];
                }
                if (!state.customProducts.includes(val)) {
                    state.customProducts.unshift(val);
                    saveState();
                    renderAdminSuggestionsList();
                    renderDatalist();
                    input.value = '';
                } else {
                    alert(state.language === 'ar' ? 'هذا المقترح مضاف بالفعل.' : 'This suggestion already exists.');
                }
            }
        });
    }

    // Form to bulk add autocomplete product suggestions
    const bulkAddSuggestionsForm = document.getElementById('bulkAddSuggestionsForm');
    if (bulkAddSuggestionsForm) {
        bulkAddSuggestionsForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const textarea = document.getElementById('bulkSuggestionsTextarea');
            const lines = textarea.value.split('\n');
            let addedCount = 0;
            if (!state.customProducts) {
                state.customProducts = [];
            }
            lines.forEach(line => {
                const val = line.trim();
                if (val && !state.customProducts.includes(val)) {
                    state.customProducts.unshift(val);
                    addedCount++;
                }
            });
            if (addedCount > 0) {
                saveState();
                renderAdminSuggestionsList();
                renderDatalist();
                textarea.value = '';
                alert(state.language === 'ar' ? `تم إضافة ${addedCount} مقترح بنجاح.` : `Successfully added ${addedCount} suggestions.`);
            } else {
                alert(state.language === 'ar' ? 'لم يتم إضافة أي مقترحات جديدة (قد تكون مضافة مسبقاً أو الحقل فارغ).' : 'No new suggestions were added (they might already exist).');
            }
        });
    }

    // Bulk Search and Replace Suggestions
    const btnBulkReplace = document.getElementById('btnBulkReplace');
    if (btnBulkReplace) {
        btnBulkReplace.addEventListener('click', () => {
            const searchVal = document.getElementById('replaceSearchTerm').value.trim();
            const replaceVal = document.getElementById('replaceValue').value.trim();
            if (!searchVal) {
                alert(state.language === 'ar' ? 'يرجى كتابة الكلمة المراد البحث عنها.' : 'Please enter the term to search for.');
                return;
            }
            if (!state.customProducts || state.customProducts.length === 0) {
                alert(state.language === 'ar' ? 'لا توجد مقترحات منتجات لتعديلها.' : 'No product suggestions found to update.');
                return;
            }

            let count = 0;
            state.customProducts = state.customProducts.map(name => {
                if (name.includes(searchVal)) {
                    const updated = name.split(searchVal).join(replaceVal);
                    count++;
                    return updated;
                }
                return name;
            });

            if (count > 0) {
                saveState();
                renderAdminSuggestionsList();
                renderDatalist();
                alert(state.language === 'ar' ? `تم استبدال الكلمة بنجاح في ${count} مقترح.` : `Successfully replaced term in ${count} suggestions.`);
                document.getElementById('replaceSearchTerm').value = '';
                document.getElementById('replaceValue').value = '';
            } else {
                alert(state.language === 'ar' ? 'لم يتم العثور على الكلمة في أي من المقترحات.' : 'Term not found in any suggestions.');
            }
        });
    }

    // Form to add a new tutorial link
    const addTutorialLinkForm = document.getElementById('addTutorialLinkForm');
    if (addTutorialLinkForm) {
        addTutorialLinkForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const titleInput = document.getElementById('newTutorialTitle');
            const urlInput = document.getElementById('newTutorialUrl');
            const title = titleInput.value.trim();
            const url = urlInput.value.trim();
            
            if (title && url) {
                if (!Array.isArray(state.tutorialLinks)) {
                    state.tutorialLinks = [];
                }
                state.tutorialLinks.push({
                    key: generateId(),
                    label: title,
                    url: url
                });
                saveState();
                renderAdminTutorialLinksList();
                populateTutorialSelect();
                
                titleInput.value = '';
                urlInput.value = '';
                alert(state.language === 'ar' ? 'تم إضافة رابط الشرح بنجاح.' : 'Tutorial link added successfully.');
            }
        });
    }

    // Download suggestions backup
    const btnDownloadSuggestions = document.getElementById('btnDownloadSuggestions');
    if (btnDownloadSuggestions) {
        btnDownloadSuggestions.addEventListener('click', () => {
            if (!state.customProducts || state.customProducts.length === 0) {
                alert(state.language === 'ar' ? 'لا توجد مقترحات منتجات لأخذ نسخة احتياطية لها.' : 'No suggestions available to back up.');
                return;
            }
            const fileContent = state.customProducts.join('\n');
            const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = 'suggestions_backup.txt';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        });
    }

    // Trigger upload file input
    const btnTriggerUploadSuggestions = document.getElementById('btnTriggerUploadSuggestions');
    const uploadSuggestionsFile = document.getElementById('uploadSuggestionsFile');
    if (btnTriggerUploadSuggestions && uploadSuggestionsFile) {
        btnTriggerUploadSuggestions.addEventListener('click', () => {
            uploadSuggestionsFile.click();
        });
    }

    // Handle file upload
    if (uploadSuggestionsFile) {
        uploadSuggestionsFile.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;
            
            const reader = new FileReader();
            reader.onload = function(evt) {
                const text = evt.target.result;
                const imported = text.split('\n')
                                     .map(line => line.trim())
                                     .filter(line => line.length > 0);
                
                if (imported.length === 0) {
                    alert(state.language === 'ar' ? 'الملف فارغ أو لا يحتوي على مقترحات صالحة.' : 'The file is empty or does not contain valid suggestions.');
                    return;
                }
                
                const confirmReplace = confirm(
                    state.language === 'ar'
                        ? `تم العثور على ${imported.length} مقترح.\n\nهل تريد استبدال (مسح) المقترحات الحالية بالمقترحات المستوردة؟\nاضغط "موافق" للاستبدال، أو "إلغاء" للإضافة للمقترحات الحالية.`
                        : `Found ${imported.length} suggestions.\n\nDo you want to replace (clear) the current suggestions with the imported ones?\nClick "OK" to replace, or "Cancel" to append/add them.`
                );
                
                if (!state.customProducts) {
                    state.customProducts = [];
                }
                
                if (confirmReplace) {
                    state.customProducts = imported;
                } else {
                    // Append unique items
                    const set = new Set([...state.customProducts, ...imported]);
                    state.customProducts = Array.from(set);
                }
                
                saveState();
                renderAdminSuggestionsList();
                renderDatalist();
                
                alert(state.language === 'ar' ? 'تم استيراد النسخة الاحتياطية بنجاح! 🎉' : 'Backup imported successfully! 🎉');
                e.target.value = ''; // reset file input
            };
            reader.readAsText(file);
        });
    }

    // Save settings explicitly and notify user
    const btnSaveAdminSettings = document.getElementById('btnSaveAdminSettings');
    if (btnSaveAdminSettings) {
        btnSaveAdminSettings.addEventListener('click', () => {
            // Explicitly sync input values to state to ensure no updates are missed
            const showProdCb = document.getElementById('settingsToggleProductList');
            if (showProdCb) state.showProductList = showProdCb.checked;
            
            const disableOfflineCb = document.getElementById('settingsToggleDisableOffline');
            if (disableOfflineCb) state.disableOffline = disableOfflineCb.checked;

            const calcHistoryCb = document.getElementById('settingsToggleCalcHistory');
            if (calcHistoryCb) state.calcHistory = calcHistoryCb.checked;
            const calcProductsCb = document.getElementById('settingsToggleCalcProducts');
            if (calcProductsCb) state.calcProducts = calcProductsCb.checked;
            const calcClearCb = document.getElementById('settingsToggleCalcClearConfirm');
            if (calcClearCb) state.calcClearConfirm = calcClearCb.checked;
            const calcGuideCb = document.getElementById('settingsToggleCalcGuide');
            if (calcGuideCb) state.calcGuide = calcGuideCb.checked;
            const viewModeEl = document.getElementById('settingsViewMode');
            if (viewModeEl && ['free', 'calc', 'detailed'].includes(viewModeEl.value)) state.viewMode = viewModeEl.value;
            
            const lockThemeCb = document.getElementById('settingsToggleThemeLock');
            if (lockThemeCb) state.lockTheme = lockThemeCb.checked;
            
            const lockedThemeSelect = document.getElementById('settingsLockedThemeSelect');
            if (lockedThemeSelect) state.lockedTheme = lockedThemeSelect.value;
            
            const programTitleInput = document.getElementById('settingsProgramTitleInput');
            if (programTitleInput) state.programTitle = programTitleInput.value.trim();

            const programSubtitleInput = document.getElementById('settingsProgramSubtitleInput');
            if (programSubtitleInput) state.programSubtitle = programSubtitleInput.value.trim();

            const programTitleEnInput = document.getElementById('settingsProgramTitleEnInput');
            if (programTitleEnInput) state.programTitleEn = programTitleEnInput.value.trim();

            const programSubtitleEnInput = document.getElementById('settingsProgramSubtitleEnInput');
            if (programSubtitleEnInput) state.programSubtitleEn = programSubtitleEnInput.value.trim();
            
            // Button visibility checkboxes
            const btnVisibilityToggles = [
                { id: 'visibilityBtnCopyReport', key: 'copyReport' },
                { id: 'visibilityBtnCreateResultsPdf', key: 'exportPdf' },
                { id: 'visibilityBtnExportCSV', key: 'exportCsv' },
                { id: 'visibilityBtnWhatsAppSendPdf', key: 'whatsappSendPdf' },
                { id: 'visibilityBtnCreateQuotation', key: 'createQuotation' },
                { id: 'visibilityBtnSaveProject', key: 'saveProject' },
                { id: 'visibilityBtnLoadProject', key: 'loadProject' }
            ];
            btnVisibilityToggles.forEach(item => {
                const el = document.getElementById(item.id);
                if (el) {
                    state.visibleButtons[item.key] = el.checked;
                }
            });
            
            saveState();
            checkOfflineStatus();
            
            // Force apply and verify changes immediately in the UI
            applyProgramTitle();
            applyVisibleButtons();
            renderGroups();
            
            if (state.lockTheme) {
                if (themeSelect) {
                    themeSelect.value = state.lockedTheme;
                    themeSelect.disabled = true;
                }
                applyTheme(state.lockedTheme);
            } else {
                if (themeSelect) {
                    themeSelect.value = state.theme;
                    themeSelect.disabled = false;
                }
                applyTheme(state.theme);
            }
            
            const saveBtn = btnSaveAdminSettings;
            saveBtn.disabled = true;
            publishCentralSettings().then(() => {
                alert(state.language === 'ar' ? 'تم حفظ التعديلات ونشرها لجميع زوار الحاسبة! 🎉' : 'Settings saved and published for every visitor! 🎉');
                const settingsModal = document.getElementById('settingsModal');
                if (settingsModal) settingsModal.style.display = 'none';
            }).catch(err => {
                alert((state.language === 'ar' ? 'حُفظت التعديلات في هذا المتصفح فقط، ولم تُنشر: ' : 'Saved in this browser only, not published: ') + apiErrorMessage(err));
            }).finally(() => { saveBtn.disabled = false; });
        });
    }

    // Export all program settings as a JSON file
    const btnExportSettings = document.getElementById('btnExportSettings');
    if (btnExportSettings) {
        btnExportSettings.addEventListener('click', () => {
            const settingsData = {
                programTitle: state.programTitle || '',
                programSubtitle: state.programSubtitle || '',
                programTitleEn: state.programTitleEn || '',
                programSubtitleEn: state.programSubtitleEn || '',
                customProducts: state.customProducts || [],
                tutorialLinks: state.tutorialLinks || [],
                customTutorials: state.customTutorials || [],
                visibleButtons: state.visibleButtons || {},
                lockTheme: state.lockTheme || false,
                lockedTheme: state.lockedTheme || 'luxury-gold',
                showProductList: state.showProductList !== false,
                disableOffline: !!state.disableOffline,
                calcHistory: state.calcHistory !== false,
                calcProducts: state.calcProducts !== false,
                calcClearConfirm: !!state.calcClearConfirm,
                calcGuide: state.calcGuide !== false,
                viewMode: state.viewMode || 'free',
                currency: state.currency || 'SAR',
                customCurrency: state.customCurrency || '',
                applyVat: state.applyVat !== false,
                vatRate: state.vatRate || 15,
                terms: state.terms || []
            };
            const blob = new Blob([JSON.stringify(settingsData, null, 4)], { type: 'application/json;charset=utf-8' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = 'calculator_settings_backup.json';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        });
    }

    // Trigger full settings JSON file upload
    const btnTriggerImportSettings = document.getElementById('btnTriggerImportSettings');
    const importSettingsFile = document.getElementById('importSettingsFile');
    if (btnTriggerImportSettings && importSettingsFile) {
        btnTriggerImportSettings.addEventListener('click', () => {
            importSettingsFile.click();
        });
    }

    // Handle full settings JSON file import
    if (importSettingsFile) {
        importSettingsFile.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (!file) return;
            
            const reader = new FileReader();
            reader.onload = function(evt) {
                try {
                    const data = JSON.parse(evt.target.result);
                    
                    if (data.customProducts && Array.isArray(data.customProducts)) {
                        state.customProducts = data.customProducts;
                    }
                    if (data.tutorialLinks && Array.isArray(data.tutorialLinks)) {
                        state.tutorialLinks = data.tutorialLinks;
                    }
                    if (data.customTutorials && Array.isArray(data.customTutorials)) {
                        state.customTutorials = data.customTutorials;
                    }
                    if (data.visibleButtons) {
                        state.visibleButtons = { ...state.visibleButtons, ...data.visibleButtons };
                    }
                    if (data.programTitle !== undefined) state.programTitle = data.programTitle;
                    if (data.programSubtitle !== undefined) state.programSubtitle = data.programSubtitle;
                    if (data.programTitleEn !== undefined) state.programTitleEn = data.programTitleEn;
                    if (data.programSubtitleEn !== undefined) state.programSubtitleEn = data.programSubtitleEn;
                    if (data.lockTheme !== undefined) state.lockTheme = data.lockTheme;
                    if (data.lockedTheme !== undefined) state.lockedTheme = data.lockedTheme;
                    if (data.showProductList !== undefined) state.showProductList = data.showProductList;
                    if (data.disableOffline !== undefined) state.disableOffline = data.disableOffline;
                    if (data.calcHistory !== undefined) state.calcHistory = data.calcHistory;
                    if (data.calcProducts !== undefined) state.calcProducts = data.calcProducts;
                    if (data.calcClearConfirm !== undefined) state.calcClearConfirm = data.calcClearConfirm;
                    if (data.calcGuide !== undefined) state.calcGuide = data.calcGuide;
                    if (['free', 'calc', 'detailed'].includes(data.viewMode)) state.viewMode = data.viewMode;
                    if (data.currency !== undefined) state.currency = data.currency;
                    if (data.customCurrency !== undefined) state.customCurrency = data.customCurrency;
                    if (data.applyVat !== undefined) state.applyVat = data.applyVat;
                    if (data.vatRate !== undefined) state.vatRate = data.vatRate;
                    if (data.terms && Array.isArray(data.terms)) {
                        state.terms = data.terms;
                    }
                    
                    saveState();
                    const finish = (published) => {
                        alert(state.language === 'ar'
                            ? (published ? 'تم استيراد الإعدادات ونشرها لجميع الزوار! 💾🎉 سيتم تحديث الصفحة الآن.' : 'تم استيراد الإعدادات في هذا المتصفح فقط (لم تُنشر). سيتم تحديث الصفحة الآن.')
                            : (published ? 'Settings imported and published for everyone! 💾🎉 Reloading now.' : 'Settings imported in this browser only (not published). Reloading now.'));
                        window.location.reload();
                    };
                    publishCentralSettings().then(() => finish(true)).catch(() => finish(false));
                } catch (err) {
                    alert(state.language === 'ar' ? 'فشل استيراد ملف الإعدادات. يرجى التأكد من صحة ملف الـ JSON.' : 'Failed to import settings. Please check the JSON file.');
                }
            };
            reader.readAsText(file);
            e.target.value = '';
        });
    }

    const resultsPdfModal = document.getElementById('resultsPdfModal');
    const aboutModal = document.getElementById('aboutModal');
    const videoGalleryModal = document.getElementById('videoGalleryModal');
    const whatsappAlertModal = document.getElementById('whatsappAlertModal');
    // Close modal when clicking outside card
    window.addEventListener('click', (e) => {
        if (e.target === loginModal) loginModal.style.display = 'none';
        if (e.target === settingsModal) settingsModal.style.display = 'none';
        if (e.target === quotationModal) quotationModal.style.display = 'none';
        if (e.target === resultsPdfModal) resultsPdfModal.style.display = 'none';
        if (e.target === aboutModal) aboutModal.style.display = 'none';
        if (e.target === videoGalleryModal) closeVideoGallery();
        if (e.target === whatsappAlertModal) whatsappAlertModal.style.display = 'none';
    });
    
    // Video Gallery Buttons listeners
    const btnCloseVideoGallery = document.getElementById('btnCloseVideoGallery');
    if (btnCloseVideoGallery) {
        btnCloseVideoGallery.addEventListener('click', closeVideoGallery);
    }
    const btnGalleryPrev = document.getElementById('btnGalleryPrev');
    if (btnGalleryPrev) {
        btnGalleryPrev.addEventListener('click', prevVideo);
    }
    const btnGalleryNext = document.getElementById('btnGalleryNext');
    if (btnGalleryNext) {
        btnGalleryNext.addEventListener('click', nextVideo);
    }

    // Form to add custom video tutorial
    const addCustomVideoForm = document.getElementById('addCustomVideoForm');
    if (addCustomVideoForm) {
        addCustomVideoForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const titleInput = document.getElementById('newVideoTitle');
            const urlInput = document.getElementById('newVideoUrl');
            
            const title = titleInput.value.trim();
            const url = urlInput.value.trim();
            
            if (title && url) {
                if (!state.customTutorials) {
                    state.customTutorials = [];
                }
                state.customTutorials.push({ title, url });
                saveState();
                
                renderAdminCustomVideosList();
                populateTutorialSelect();
                
                titleInput.value = '';
                urlInput.value = '';
                
                const lang = state.language || 'ar';
                alert(lang === 'ar' ? 'تم إضافة فيديو الشرح بنجاح!' : 'Video tutorial added successfully!');
            }
        });
    }
    
    // Quotation events
    btnCreateQuotation.addEventListener('click', () => {
        renderQuotation();
        document.getElementById('quoteCustomerName').value = '';
        document.getElementById('quoteCustomerPhone').value = '';
        document.getElementById('quoteCompanyName').value = 'الشركة الأساسية';
        document.getElementById('quoteBranchName').value = 'فرع حفر الباطن';
        document.getElementById('quotePreparedByInput').value = state.currentUser ? state.currentUser.username : 'الموظف';
        document.getElementById('printCustomerName').style.display = 'none';
        document.getElementById('printCustomerPhone').style.display = 'none';
        document.getElementById('quoteCustomerName').style.display = 'inline-block';
        document.getElementById('quoteCustomerPhone').style.display = 'inline-block';
        
        quotationModal.style.display = 'flex';
        quotationModal.classList.add('active-print');
    });
    
    btnCloseQuotation.addEventListener('click', () => {
        quotationModal.style.display = 'none';
        quotationModal.classList.remove('active-print');
    });
    
    btnCloseQuotationFooter.addEventListener('click', () => {
        quotationModal.style.display = 'none';
        quotationModal.classList.remove('active-print');
    });
    
    document.getElementById('btnQuoteAddTerm').addEventListener('click', () => {
        state.terms.push(state.language === 'ar' ? 'شرط جديد...' : 'New term...');
        saveState();
        renderTerms();
    });
    
    document.getElementById('btnQuotePrintPDF').addEventListener('click', () => {
        const nameVal = document.getElementById('quoteCustomerName').value.trim();
        const phoneVal = document.getElementById('quoteCustomerPhone').value.trim();
        
        const printName = document.getElementById('printCustomerName');
        const printPhone = document.getElementById('printCustomerPhone');
        
        printName.textContent = nameVal || '--';
        printPhone.textContent = phoneVal || '--';
        
        const compVal = document.getElementById('quoteCompanyName').value.trim() || 'الشركة الأساسية';
        const branchVal = document.getElementById('quoteBranchName').value.trim() || 'فرع حفر الباطن';
        const prepVal = document.getElementById('quotePreparedByInput').value.trim() || 'الموظف';
        
        const printCompName = document.getElementById('printQuoteCompanyName');
        const printBranchName = document.getElementById('printQuoteBranchName');
        const printPrep = document.getElementById('printQuotePreparedBy');
        
        printCompName.textContent = compVal;
        printBranchName.textContent = branchVal;
        printPrep.textContent = prepVal;
        
        // Sync attributes so they are exported in copied innerHTML
        document.getElementById('quoteCustomerName').setAttribute('value', nameVal);
        document.getElementById('quoteCustomerPhone').setAttribute('value', phoneVal);
        document.getElementById('quoteCompanyName').setAttribute('value', compVal);
        document.getElementById('quoteBranchName').setAttribute('value', branchVal);
        document.getElementById('quotePreparedByInput').setAttribute('value', prepVal);
        
        document.body.classList.add('printing-quote');
        setTimeout(() => {
            window.print();
            // a printed quote carries the QR too: store its PDF so the code opens it
            setTimeout(() => { buildModalPdf(true).catch(() => {}); }, 300);
        }, 350);
    });

    // WhatsApp as a PDF file (phones)
    [['btnQuoteWhatsAppFile', true], ['btnPdfWhatsAppFile', false]].forEach(([id, isQuote]) => {
        const b = document.getElementById(id);
        if (b) b.addEventListener('click', () => shareModalPdfFile(isQuote));
    });
    // mark which WhatsApp button suits this device
    document.querySelectorAll('.wa-choice').forEach(btn => {
        const forPhone = btn.classList.contains('wa-choice-file');
        btn.classList.toggle('wa-recommended', forPhone === window.ShareTools.isMobile());
    });

    // Direct PDF downloads (no print dialog)
    [['btnQuoteDownloadPDF', true], ['btnPdfDownloadPDF', false]].forEach(([id, isQuote]) => {
        const b = document.getElementById(id);
        if (!b) return;
        b.addEventListener('click', async () => {
            b.disabled = true;
            try { await window.ShareTools.downloadPdf(() => buildModalPdf(isQuote), modalPdfName(isQuote)); }
            catch (e) { console.error(e); showToast(state.language === 'en' ? 'Could not create the PDF' : 'تعذّر إنشاء ملف PDF'); }
            finally { b.disabled = false; }
        });
    });

    // Results PDF Events
    document.getElementById('btnCreateResultsPdf').addEventListener('click', () => {
        renderResultsPdf();
        document.getElementById('pdfCustomerName').value = '';
        document.getElementById('pdfCustomerPhone').value = '';
        document.getElementById('printPdfCustomerName').style.display = 'none';
        document.getElementById('printPdfCustomerPhone').style.display = 'none';
        document.getElementById('pdfCustomerName').style.display = 'inline-block';
        document.getElementById('pdfCustomerPhone').style.display = 'inline-block';
        
        const resultsPdfModal = document.getElementById('resultsPdfModal');
        resultsPdfModal.style.display = 'flex';
        resultsPdfModal.classList.add('active-print');
    });

    document.getElementById('btnPdfPrintPDF').addEventListener('click', () => {
        const nameVal = document.getElementById('pdfCustomerName').value.trim();
        const phoneVal = document.getElementById('pdfCustomerPhone').value.trim();
        
        const printName = document.getElementById('printPdfCustomerName');
        const printPhone = document.getElementById('printPdfCustomerPhone');
        
        printName.textContent = nameVal || '--';
        printPhone.textContent = phoneVal || '--';
        
        // Sync attributes so they are exported in copied innerHTML
        document.getElementById('pdfCustomerName').setAttribute('value', nameVal);
        document.getElementById('pdfCustomerPhone').setAttribute('value', phoneVal);
        
        document.body.classList.add('printing-results');
        setTimeout(() => {
            window.print();
        }, 350);
    });

    document.getElementById('btnCloseResultsPdf').addEventListener('click', () => {
        const resultsPdfModal = document.getElementById('resultsPdfModal');
        resultsPdfModal.style.display = 'none';
        resultsPdfModal.classList.remove('active-print');
    });

    document.getElementById('btnCloseResultsPdfFooter').addEventListener('click', () => {
        const resultsPdfModal = document.getElementById('resultsPdfModal');
        resultsPdfModal.style.display = 'none';
        resultsPdfModal.classList.remove('active-print');
    });

    // About Modal Events
    document.getElementById('btnAboutApp').addEventListener('click', () => {
        document.getElementById('aboutModal').style.display = 'flex';
    });

    document.getElementById('btnCloseAbout').addEventListener('click', () => {
        document.getElementById('aboutModal').style.display = 'none';
    });

    const cleanupPrintClasses = () => {
        document.body.classList.remove('printing-quote');
        document.body.classList.remove('printing-results');
        if (pendingPrintRedirect) {
            const redirectUrl = pendingPrintRedirect;
            pendingPrintRedirect = null;
            window.open(redirectUrl, '_blank');
        }
    };

    window.addEventListener('afterprint', cleanupPrintClasses);
    
    // Focus event fallback for mobile webviews where afterprint might not trigger correctly
    window.addEventListener('focus', () => {
        if (document.body.classList.contains('printing-quote') || document.body.classList.contains('printing-results')) {
            setTimeout(cleanupPrintClasses, 500);
        }
    });

    // Collapsible Report Toggle Event Listener
    const btnToggleDetailedReport = document.getElementById('btnToggleDetailedReport');
    const detailedReportWrapper = document.getElementById('detailedReportWrapper');
    let showDetailedReport = false; // Collapsed by default
    
    btnToggleDetailedReport.addEventListener('click', () => {
        showDetailedReport = !showDetailedReport;
        if (showDetailedReport) {
            detailedReportWrapper.style.display = 'flex';
            btnToggleDetailedReport.setAttribute('data-i18n', 'btnHideDetailedReport');
            btnToggleDetailedReport.innerHTML = `<i class="fa-solid fa-chevron-up" id="toggleReportIcon"></i> ${translations[state.language].btnHideDetailedReport}`;
        } else {
            detailedReportWrapper.style.display = 'none';
            btnToggleDetailedReport.setAttribute('data-i18n', 'btnShowDetailedReport');
            btnToggleDetailedReport.innerHTML = `<i class="fa-solid fa-chevron-down" id="toggleReportIcon"></i> ${translations[state.language].btnShowDetailedReport}`;
        }
    });

    // Utility Actions Event Listeners
    document.getElementById('btnExportCSV').addEventListener('click', exportCSV);
    document.getElementById('btnSaveProject').addEventListener('click', saveProjectJSON);
    
    const btnLoadProject = document.getElementById('btnLoadProject');
    const importProjectFile = document.getElementById('importProjectFile');
    btnLoadProject.addEventListener('click', () => {
        importProjectFile.click();
    });
    importProjectFile.addEventListener('change', loadProjectJSON);

    // WhatsApp Send PDF Event Listeners
    const btnWhatsAppSendPdf = document.getElementById('btnWhatsAppSendPdf');
    if (btnWhatsAppSendPdf) {
        btnWhatsAppSendPdf.addEventListener('click', () => {
            renderResultsPdf();
            document.getElementById('pdfCustomerName').value = '';
            document.getElementById('pdfCustomerPhone').value = '';
            document.getElementById('printPdfCustomerName').style.display = 'none';
            document.getElementById('printPdfCustomerPhone').style.display = 'none';
            document.getElementById('pdfCustomerName').style.display = 'inline-block';
            document.getElementById('pdfCustomerPhone').style.display = 'inline-block';
            
            document.getElementById('resultsPdfModal').style.display = 'flex';
            document.getElementById('pdfCustomerPhone').focus();
        });
    }

    const btnPdfWhatsAppSend = document.getElementById('btnPdfWhatsAppSend');
    if (btnPdfWhatsAppSend) {
        btnPdfWhatsAppSend.addEventListener('click', () => {
            triggerWhatsAppSendPDF('pdfCustomerPhone');
        });
    }

    const btnQuoteWhatsAppSend = document.getElementById('btnQuoteWhatsAppSend');
    if (btnQuoteWhatsAppSend) {
        btnQuoteWhatsAppSend.addEventListener('click', () => {
            triggerWhatsAppSendPDF('quoteCustomerPhone');
        });
    }

    // Groups Smart Import Button Click
    groupsContainer.addEventListener('click', (e) => {
        const smartImportBtn = e.target.closest('.smart-import-btn');
        if (smartImportBtn) {
            const groupCard = smartImportBtn.closest('.group-card');
            const gIndex = Array.from(groupsContainer.children).indexOf(groupCard);
            openSmartImportModal(gIndex);
        }
    });

    // Close Smart Import Modal
    const smartImportModal = document.getElementById('smartImportModal');
    const closeSmartImport = () => {
        smartImportModal.style.display = 'none';
        if (isSpeechRecording && speechRecognition) {
            speechRecognition.stop();
        }
    };
    document.getElementById('btnCloseSmartImport').addEventListener('click', closeSmartImport);
    document.getElementById('btnCancelSmartImport').addEventListener('click', closeSmartImport);

    // Tab switches
    const tabTextImport = document.getElementById('tabTextImport');
    const tabVoiceImport = document.getElementById('tabVoiceImport');
    const tabAudioFileImport = document.getElementById('tabAudioFileImport');
    const contentTextImport = document.getElementById('contentTextImport');
    const contentVoiceImport = document.getElementById('contentVoiceImport');
    const contentAudioFileImport = document.getElementById('contentAudioFileImport');

    tabTextImport.addEventListener('click', () => {
        tabTextImport.classList.add('active');
        tabVoiceImport.classList.remove('active');
        if (tabAudioFileImport) tabAudioFileImport.classList.remove('active');
        contentTextImport.style.display = 'block';
        contentVoiceImport.style.display = 'none';
        if (contentAudioFileImport) contentAudioFileImport.style.display = 'none';
        if (isSpeechRecording && speechRecognition) {
            speechRecognition.stop();
        }
    });

    tabVoiceImport.addEventListener('click', () => {
        tabVoiceImport.classList.add('active');
        tabTextImport.classList.remove('active');
        if (tabAudioFileImport) tabAudioFileImport.classList.remove('active');
        contentVoiceImport.style.display = 'block';
        contentTextImport.style.display = 'none';
        if (contentAudioFileImport) contentAudioFileImport.style.display = 'none';
    });

    if (tabAudioFileImport) {
        tabAudioFileImport.addEventListener('click', () => {
            tabAudioFileImport.classList.add('active');
            tabTextImport.classList.remove('active');
            tabVoiceImport.classList.remove('active');
            if (contentAudioFileImport) contentAudioFileImport.style.display = 'block';
            contentTextImport.style.display = 'none';
            contentVoiceImport.style.display = 'none';
            if (isSpeechRecording && speechRecognition) {
                speechRecognition.stop();
            }
        });
    }

    // Audio file import elements
    const importAudioFile = document.getElementById('importAudioFile');
    const audioDropZone = document.getElementById('audioDropZone');
    const audioPlayerCard = document.getElementById('audioPlayerCard');
    const audioFileName = document.getElementById('audioFileName');
    const audioFileSize = document.getElementById('audioFileSize');
    const audioElement = document.getElementById('audioElement');
    const btnAudioChangeFile = document.getElementById('btnAudioChangeFile');
    const btnAudioTranscribeAuto = document.getElementById('btnAudioTranscribeAuto');
    const geminiApiKeyInput = document.getElementById('geminiApiKeyInput');
    const btnSaveGeminiKey = document.getElementById('btnSaveGeminiKey');

    if (geminiApiKeyInput) {
        geminiApiKeyInput.value = localStorage.getItem('gemini_api_key') || '';
        geminiApiKeyInput.addEventListener('input', (e) => {
            const val = e.target.value.trim();
            if (val) {
                localStorage.setItem('gemini_api_key', val);
            }
        });
    }

    if (btnSaveGeminiKey) {
        btnSaveGeminiKey.addEventListener('click', () => {
            const val = geminiApiKeyInput ? geminiApiKeyInput.value.trim() : '';
            localStorage.setItem('gemini_api_key', val);
            alert(state.language === 'ar' ? 'تم حفظ مفتاح Gemini API بنجاح! 🔑' : 'Gemini API Key saved successfully! 🔑');
        });
    }

    const fileToBase64 = (fileOrBlob) => new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(fileOrBlob);
        reader.onload = () => {
            const base64String = reader.result.split(',')[1];
            resolve(base64String);
        };
        reader.onerror = error => reject(error);
    });

    const transcribeWithGeminiCloud = async (fileOrBlob, mimeType) => {
        const apiKey = (localStorage.getItem('gemini_api_key') || (geminiApiKeyInput ? geminiApiKeyInput.value : '')).trim();
        if (!apiKey) {
            const geminiContainer = document.getElementById('geminiApiKeyContainer');
            if (geminiContainer) {
                geminiContainer.style.border = '2px solid var(--primary)';
                geminiContainer.style.boxShadow = '0 0 15px rgba(212, 175, 55, 0.4)';
            }
            if (geminiApiKeyInput) geminiApiKeyInput.focus();
            throw new Error(state.language === 'ar' 
                ? '🔑 يرجى وضع مفتاح Gemini API المجاني في المربع المظلل بالأصفر أعلاه ثم إعادة ضغط تفريغ الصوت ⚡' 
                : '🔑 Please enter a Gemini API Key in the highlighted field above and try again');
        }

        const base64Data = await fileToBase64(fileOrBlob);

        let detectedMime = mimeType || fileOrBlob.type || 'audio/mp3';
        if (detectedMime.includes('ogg') || detectedMime.includes('opus')) detectedMime = 'audio/ogg';
        else if (detectedMime.includes('wav')) detectedMime = 'audio/wav';
        else if (detectedMime.includes('m4a') || detectedMime.includes('mp4')) detectedMime = 'audio/mp4';

        const payload = {
            contents: [{
                parts: [
                    {
                        text: "أنت مساعد استخراج طلبات المنتجات باللغة العربية. قم بتفريغ المقطع الصوتي واذكر الأجهزة والمنتجات والأعداد والأسعار بدقة بدون أي مقدمات أو خاتمة."
                    },
                    {
                        inlineData: {
                            mimeType: detectedMime,
                            data: base64Data
                        }
                    }
                ]
            }]
        };

        const endpointsToTry = [
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${apiKey}`,
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent?key=${apiKey}`
        ];

        try {
            const listRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);
            const listData = await listRes.json();
            if (listData && listData.models && Array.isArray(listData.models)) {
                listData.models.forEach(m => {
                    if (m.supportedGenerationMethods && m.supportedGenerationMethods.includes('generateContent')) {
                        const mName = m.name.replace('models/', '');
                        endpointsToTry.unshift(`https://generativelanguage.googleapis.com/v1/models/${mName}:generateContent?key=${apiKey}`);
                        endpointsToTry.unshift(`https://generativelanguage.googleapis.com/v1beta/models/${mName}:generateContent?key=${apiKey}`);
                    }
                });
            }
        } catch (e) {
            console.warn('Failed to query ListModels:', e);
        }

        let lastError = null;
        const uniqueEndpoints = [...new Set(endpointsToTry)];

        for (const endpoint of uniqueEndpoints) {
            try {
                const res = await fetch(endpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(payload)
                });

                const data = await res.json();
                if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts[0]) {
                    return data.candidates[0].content.parts[0].text.trim();
                } else if (data.error) {
                    lastError = data.error.message || JSON.stringify(data.error);
                }
            } catch (err) {
                lastError = err.message;
            }
        }

        throw new Error(lastError || (state.language === 'ar' ? 'تعذر استخراج النص من الذكاء الاصطناعي السحابي' : 'Failed to extract text from Cloud AI'));
    };

    const triggerServerTranscription = async (file) => {
        if (!file) return;
        if (audioTranscribeTextArea) {
            audioTranscribeTextArea.value = state.language === 'ar' ? 'جاري تفريغ المقطع الصوتي آلياً عبر الذكاء الاصطناعي... ⏳' : 'Transcribing audio clip automatically... ⏳';
        }
        if (btnAudioTranscribeAuto) {
            btnAudioTranscribeAuto.disabled = true;
            btnAudioTranscribeAuto.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>${state.language === 'ar' ? 'جاري التفريغ...' : 'Transcribing...'}</span>`;
        }

        const startSpeechRecognitionFallback = () => {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            if (!SpeechRecognition) return;
            if (audioElement && audioElement.src) {
                audioElement.play();
            }
            const rec = new SpeechRecognition();
            rec.continuous = true;
            rec.interimResults = true;
            rec.lang = state.language === 'ar' ? 'ar-SA' : 'en-US';
            rec.onresult = (event) => {
                let currentTranscript = '';
                for (let i = 0; i < event.results.length; ++i) {
                    currentTranscript += event.results[i][0].transcript + ' ';
                }
                if (currentTranscript.trim()) {
                    if (audioTranscribeTextArea) audioTranscribeTextArea.value = currentTranscript.trim();
                    parsedImportItems = parseTextItems(currentTranscript, true);
                    updateImportBadges();
                }
            };
            rec.onerror = (e) => console.log('Audio transcribe rec error:', e);
            rec.start();
            if (audioElement) {
                audioElement.onended = () => rec.stop();
            }
        };

        // 1. Try local server endpoint first (/api/transcribe)
        try {
            const response = await fetch('/api/transcribe', {
                method: 'POST',
                headers: { 'Content-Type': 'application/octet-stream' },
                body: file
            });
            const data = await response.json();
            if (data && data.success && data.text) {
                if (audioTranscribeTextArea) audioTranscribeTextArea.value = data.text;
                parsedImportItems = parseTextItems(data.text, true);
                updateImportBadges();
                return;
            }
        } catch (err) {
            console.log('Local API transcribe unavailable, switching to Gemini Cloud AI...');
        }

        // 2. Fallback to Gemini Cloud AI (Works on Netlify & GitHub Pages!)
        try {
            const cloudText = await transcribeWithGeminiCloud(file, file.type);
            if (cloudText) {
                if (audioTranscribeTextArea) audioTranscribeTextArea.value = cloudText;
                parsedImportItems = parseTextItems(cloudText, true);
                updateImportBadges();
                return;
            }
        } catch (cloudErr) {
            console.error('Gemini Cloud Transcribe Error:', cloudErr);
            if (audioTranscribeTextArea) {
                audioTranscribeTextArea.value = `⚠️ ${cloudErr.message || 'فشل التفريغ السحابي'}`;
            }
            startSpeechRecognitionFallback();
        } finally {
            if (btnAudioTranscribeAuto) {
                btnAudioTranscribeAuto.disabled = false;
                btnAudioTranscribeAuto.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> <span>${translations[state.language].btnAudioTranscribeAuto}</span>`;
            }
        }
    };

    const handleAudioFileSelected = (file) => {
        if (!file) return;
        const validExtensions = ['.mp3', '.ogg', '.opus', '.m4a', '.wav', '.webm', '.aac', '.flac'];
        const fileName = file.name || 'audio_clip.ogg';
        const isAudioType = file.type.startsWith('audio/') || validExtensions.some(ext => fileName.toLowerCase().endsWith(ext));
        
        if (!isAudioType) {
            alert(state.language === 'ar' ? 'يرجى اختيار ملف صوتي صالح (MP3, OGG, M4A...)' : 'Please select a valid audio file.');
            return;
        }

        currentSelectedAudioFile = file;
        const sizeKb = Math.round(file.size / 1024);
        if (audioFileName) audioFileName.textContent = fileName;
        if (audioFileSize) audioFileSize.textContent = `(${sizeKb} KB)`;
        
        const fileUrl = URL.createObjectURL(file);
        if (audioElement) audioElement.src = fileUrl;
        if (audioPlayerCard) audioPlayerCard.style.display = 'flex';
        
        if (audioTranscribeTextArea) audioTranscribeTextArea.focus();

        // Trigger automatic AI transcription
        triggerServerTranscription(file);
    };

    if (audioDropZone) {
        audioDropZone.addEventListener('click', () => importAudioFile.click());
        audioDropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            audioDropZone.classList.add('dragover');
        });
        audioDropZone.addEventListener('dragleave', () => audioDropZone.classList.remove('dragover'));
        audioDropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            audioDropZone.classList.remove('dragover');
            if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                handleAudioFileSelected(e.dataTransfer.files[0]);
            }
        });
    }

    if (importAudioFile) {
        importAudioFile.addEventListener('change', (e) => {
            if (e.target.files && e.target.files[0]) {
                handleAudioFileSelected(e.target.files[0]);
            }
        });
    }

    if (btnAudioChangeFile) {
        btnAudioChangeFile.addEventListener('click', () => importAudioFile.click());
    }

    // Audio Speed Controls
    const speedBtns = document.querySelectorAll('.audio-speed-btn');
    speedBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            speedBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const speed = parseFloat(btn.dataset.speed || 1);
            if (audioElement) audioElement.playbackRate = speed;
        });
    });

    // Auto transcribe audio playback button
    if (btnAudioTranscribeAuto) {
        btnAudioTranscribeAuto.addEventListener('click', () => {
            if (audioElement && audioElement.src) {
                audioElement.play();
            }
            if (currentSelectedAudioFile) {
                triggerServerTranscription(currentSelectedAudioFile);
            }
        });
    }

    // URL Audio Transcribe logic
    const audioUrlInput = document.getElementById('audioUrlInput');
    const btnAudioTranscribeUrl = document.getElementById('btnAudioTranscribeUrl');

    const triggerServerUrlTranscription = async (url) => {
        if (!url || !url.startsWith('http')) {
            alert(state.language === 'ar' ? 'يرجى إدخال رابط صوتي صالح يبدأ بـ http:// أو https://' : 'Please enter a valid audio URL starting with http:// or https://');
            return;
        }

        if (audioTranscribeTextArea) {
            audioTranscribeTextArea.value = state.language === 'ar' ? 'جاري تحميل وتفريغ المقطع الصوتي من الرابط آلياً عبر الذكاء الاصطناعي... ⏳' : 'Downloading & transcribing audio clip from URL automatically via AI... ⏳';
        }

        const activeBtn = btnAudioTranscribeUrl || btnAudioTranscribeAuto;
        if (activeBtn) {
            activeBtn.disabled = true;
            activeBtn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> <span>${state.language === 'ar' ? 'جاري التفريغ...' : 'Transcribing...'}</span>`;
        }

        // Try setting audio element source if playable link
        if (audioElement) {
            audioElement.src = url;
            if (audioFileName) audioFileName.textContent = url.split('/').pop().split('?')[0] || 'audio_link';
            if (audioFileSize) audioFileSize.textContent = '(رابط مباشر)';
            if (audioPlayerCard) audioPlayerCard.style.display = 'flex';
        }

        try {
            const response = await fetch('/api/transcribe', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url: url })
            });
            const data = await response.json();
            if (data && data.success && data.text) {
                if (audioTranscribeTextArea) audioTranscribeTextArea.value = data.text;
                parsedImportItems = parseTextItems(data.text, true);
                updateImportBadges();
                return;
            }
        } catch (err) {
            console.log('Local API URL transcribe unavailable, fetching audio via client...');
        }

        // Cloud URL Audio Fallback via Gemini
        try {
            const fetchRes = await fetch(url);
            const audioBlob = await fetchRes.blob();
            const cloudText = await transcribeWithGeminiCloud(audioBlob, audioBlob.type || 'audio/mp3');
            if (cloudText) {
                if (audioTranscribeTextArea) audioTranscribeTextArea.value = cloudText;
                parsedImportItems = parseTextItems(cloudText, true);
                updateImportBadges();
                return;
            }
        } catch (cloudErr) {
            console.error('Cloud URL Transcribe error:', cloudErr);
            if (audioTranscribeTextArea) {
                audioTranscribeTextArea.value = `⚠️ ${cloudErr.message || 'فشل التفريغ السحابي من الرابط'}`;
            }
        } finally {
            if (btnAudioTranscribeUrl) {
                btnAudioTranscribeUrl.disabled = false;
                btnAudioTranscribeUrl.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> <span>${translations[state.language].btnTranscribeUrl || 'تفريغ من الرابط ⚡'}</span>`;
            }
            if (btnAudioTranscribeAuto) {
                btnAudioTranscribeAuto.disabled = false;
                btnAudioTranscribeAuto.innerHTML = `<i class="fa-solid fa-wand-magic-sparkles"></i> <span>${translations[state.language].btnAudioTranscribeAuto}</span>`;
            }
        }
    };

    if (btnAudioTranscribeUrl) {
        btnAudioTranscribeUrl.addEventListener('click', () => {
            const url = audioUrlInput ? audioUrlInput.value.trim() : '';
            triggerServerUrlTranscription(url);
        });
    }

    if (audioUrlInput) {
        audioUrlInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                triggerServerUrlTranscription(audioUrlInput.value.trim());
            }
        });
    }

    // Audio Transcribe Textarea Input listener
    if (audioTranscribeTextArea) {
        audioTranscribeTextArea.addEventListener('input', (e) => {
            parsedImportItems = parseTextItems(e.target.value, true);
            updateImportBadges();
        });
    }

    // Text Area Input Parser listener
    const importTextArea = document.getElementById('importTextArea');
    importTextArea.addEventListener('input', (e) => {
        parsedImportItems = parseTextItems(e.target.value, true);
        updateImportBadges();
    });

    // Remove badge event listener delegation
    document.getElementById('importBadgesContainer').addEventListener('click', (e) => {
        const removeBtn = e.target.closest('.remove-badge');
        if (removeBtn) {
            const index = parseInt(removeBtn.dataset.index, 10);
            parsedImportItems.splice(index, 1);
            updateImportBadges();
            
            // Sync text area if it was a manual text paste
            if (tabTextImport.classList.contains('active')) {
                importTextArea.value = parsedImportItems.map(item => {
                    let str = item.name;
                    if (item.quantity > 1) {
                        str = `${item.quantity} ${str}`;
                    }
                    if (item.price > 0) {
                        str = `${str} بسعر ${item.price}`;
                    }
                    return str;
                }).join('، ');
            } else if (tabAudioFileImport && tabAudioFileImport.classList.contains('active') && audioTranscribeTextArea) {
                audioTranscribeTextArea.value = parsedImportItems.map(item => {
                    let str = item.name;
                    if (item.quantity > 1) {
                        str = `${item.quantity} ${str}`;
                    }
                    if (item.price > 0) {
                        str = `${str} بسعر ${item.price}`;
                    }
                    return str;
                }).join('، ');
            }
        }
    });

    // Voice dictation events
    const btnVoiceRecord = document.getElementById('btnVoiceRecord');
    const voiceWaves = document.getElementById('voiceWaves');
    const voiceMicIcon = document.getElementById('voiceMicIcon');
    const voiceStatusText = document.getElementById('voiceStatusText');

    btnVoiceRecord.addEventListener('click', () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            voiceStatusText.setAttribute('data-i18n', 'voiceStatusUnsupported');
            voiceStatusText.textContent = translations[state.language].voiceStatusUnsupported;
            return;
        }

        if (!speechRecognition) {
            speechRecognition = new SpeechRecognition();
            speechRecognition.continuous = true;
            speechRecognition.interimResults = false;
            
            speechRecognition.onstart = () => {
                isSpeechRecording = true;
                btnVoiceRecord.classList.add('recording');
                voiceWaves.style.display = 'flex';
                voiceMicIcon.className = 'fa-solid fa-square';
                voiceStatusText.setAttribute('data-i18n', 'voiceStatusListening');
                voiceStatusText.textContent = translations[state.language].voiceStatusListening;
            };

            speechRecognition.onend = () => {
                isSpeechRecording = false;
                btnVoiceRecord.classList.remove('recording');
                voiceWaves.style.display = 'none';
                voiceMicIcon.className = 'fa-solid fa-microphone';
                voiceStatusText.setAttribute('data-i18n', 'voiceStatusReady');
                voiceStatusText.textContent = translations[state.language].voiceStatusReady;
            };

            speechRecognition.onerror = (e) => {
                console.error('Speech recognition error:', e);
                voiceStatusText.setAttribute('data-i18n', 'voiceStatusError');
                voiceStatusText.textContent = translations[state.language].voiceStatusError;
            };

            speechRecognition.onresult = (event) => {
                let finalTranscript = '';
                for (let i = event.resultIndex; i < event.results.length; ++i) {
                    if (event.results[i].isFinal) {
                        finalTranscript += event.results[i][0].transcript + ' ';
                    }
                }
                if (finalTranscript.trim()) {
                    const newItems = parseTextItems(finalTranscript, false);
                    newItems.forEach(item => {
                        const exists = parsedImportItems.some(existing => existing.name.toLowerCase() === item.name.toLowerCase());
                        if (!exists) {
                            parsedImportItems.push(item);
                        }
                    });
                    updateImportBadges();
                }
            };
        }

        speechRecognition.lang = state.language === 'ar' ? 'ar-SA' : 'en-US';

        if (isSpeechRecording) {
            speechRecognition.stop();
        } else {
            speechRecognition.start();
        }
    });

    // Confirm Smart Import Action
    document.getElementById('btnConfirmSmartImport').addEventListener('click', () => {
        if (parsedImportItems.length === 0) {
            closeSmartImport();
            return;
        }

        const group = state.groups[currentImportGIndex];
        if (!group) return;

        // Initialize products array if missing
        group.products = group.products || [];

        // Clear default empty product row if it's the only row in the group
        if (group.products.length === 1 && (!group.products[0].name || !group.products[0].name.trim()) && (!group.products[0].price || group.products[0].price === '')) {
            group.products = [];
        }

        // Save index of the first newly added product
        const startFocusIndex = group.products.length;

        // Add parsed items to products list
        parsedImportItems.forEach(item => {
            group.products.push({
                id: generateId(),
                name: item.name,
                price: item.price > 0 ? item.price : '',
                quantity: item.quantity || 1
            });
        });

        saveState();
        renderGroups();
        calculate();
        closeSmartImport();

        // Auto-focus loop: Focus on the price field of the first newly added product row!
        setTimeout(() => {
            const groupCards = groupsContainer.querySelectorAll('.group-card');
            const targetGroupCard = groupCards[currentImportGIndex];
            if (targetGroupCard) {
                const productRows = targetGroupCard.querySelectorAll('.product-row');
                const firstNewRow = productRows[startFocusIndex];
                if (firstNewRow) {
                    const priceInput = firstNewRow.querySelector('.product-price-input');
                    if (priceInput) {
                        priceInput.focus();
                        priceInput.select();
                    }
                }
            }
        }, 100);
    });

    // Interactive Target Price Input Listener
    const targetInputEl = document.getElementById('targetFinalPriceInput');
    if (targetInputEl) {
        targetInputEl.addEventListener('input', updateReverseDiscountCalculation);
        targetInputEl.addEventListener('change', updateReverseDiscountCalculation);
        targetInputEl.addEventListener('focus', () => {
            targetInputEl.select();
            updateReverseDiscountCalculation();
        });
    }

    // Apply Reverse Discount Button Listener
    const btnApplyReverse = document.getElementById('btnApplyReverseDiscount');
    if (btnApplyReverse) {
        btnApplyReverse.addEventListener('click', () => {
            if (calculatedReverseDiscountPct > 0 && state.groups && state.groups.length > 0) {
                const roundedPct = parseFloat(calculatedReverseDiscountPct.toFixed(2));
                state.groups.forEach(g => {
                    g.discounts = [
                        {
                            id: generateId(),
                            type: 'percent',
                            value: roundedPct
                        }
                    ];
                });
                saveState();
                renderGroups();
                calculate();
                
                const badge = document.getElementById('reverseDiscountBadge');
                if (badge) badge.style.display = 'none';
            }
        });
    }

    window.addEventListener('online', checkOfflineStatus);
    window.addEventListener('offline', checkOfflineStatus);
    checkOfflineStatus();
}

function checkOfflineStatus() {
    const overlay = document.getElementById('offlineBlockedOverlay');
    if (!overlay) return;
    
    if (state.disableOffline && !navigator.onLine) {
        overlay.style.display = 'flex';
        const titleEl = document.getElementById('offlineBlockedTitle');
        const descEl = document.getElementById('offlineBlockedDesc');
        if (titleEl) {
            titleEl.textContent = translations[state.language].offlineBlockedTitle;
        }
        if (descEl) {
            descEl.textContent = translations[state.language].offlineBlockedDesc;
        }
    } else {
        overlay.style.display = 'none';
    }
}

// Apply dynamic program title updates
const DEFAULT_SUBTITLES = { ar: translations.ar.subtitle, en: translations.en.subtitle };

function applyProgramTitle() {
    const defaultAr = "حاسبة الدهمشي الذكية";
    const defaultEn = "Al Dahmashy Smart Calculator";
    const lang = state.language || 'ar';
    // Arabic and English each have their own custom text. An Arabic custom text is never shown in
    // English mode (it falls back to the English default) unless it contains no Arabic letters.
    const hasArabic = s => /[\u0600-\u06FF]/.test(s);
    const customAr = state.programTitle ? state.programTitle.trim() : "";
    const customEnOwn = state.programTitleEn ? state.programTitleEn.trim() : "";
    const customEn = customEnOwn || (customAr && !hasArabic(customAr) ? customAr : "");
    const customTitle = lang === 'ar' ? customAr : customEn;
    const titleAr = customAr || defaultAr;
    const titleEn = customEn || defaultEn;
    const displayTitle = lang === 'ar' ? titleAr : titleEn;

    // Update translations dictionary dynamically
    translations.ar.title = titleAr;
    translations.en.title = titleEn;

    translations.ar.aboutHeader = "حول " + titleAr;
    translations.en.aboutHeader = "About " + titleEn;

    translations.ar.calcAppLabel = `صادر من ${titleAr}`;
    translations.en.calcAppLabel = `Issued by ${titleEn}`;
    // «صادر من …» line at the bottom of every document the calculator issues
    document.querySelectorAll('.doc-issued-text').forEach(el => { el.textContent = translations[lang] ? translations[lang].calcAppLabel : `صادر من ${titleAr}`; });

    // Update document title
    if (customTitle) {
        document.title = customTitle + (lang === 'ar' ? ' الاحترافية للمبيعات' : ' - Professional Sales');
    } else {
        document.title = lang === 'ar' ? 'حاسبة الدهمشي الذكية الاحترافية للمبيعات' : 'Al Dahmashy Smart Calculator - Professional Sales';
    }

    // Subtitle line under the title (custom or default per language)
    const subAr = state.programSubtitle ? state.programSubtitle.trim() : "";
    const subEnOwn = state.programSubtitleEn ? state.programSubtitleEn.trim() : "";
    const subEn = subEnOwn || (subAr && !hasArabic(subAr) ? subAr : "");
    translations.ar.subtitle = subAr || DEFAULT_SUBTITLES.ar;
    translations.en.subtitle = subEn || DEFAULT_SUBTITLES.en;
    const mainSubtitleEl = document.getElementById('mainProgramSubtitle');
    if (mainSubtitleEl) mainSubtitleEl.textContent = translations[lang].subtitle;

    // Update main header h1
    const mainTitleEl = document.getElementById('mainProgramTitle');
    if (mainTitleEl) {
        mainTitleEl.textContent = displayTitle;
    }

    // Update about modal header
    const aboutHeaderEl = document.querySelector('#aboutModal .modal-header h3 span[data-i18n="aboutHeader"]');
    if (aboutHeaderEl) {
        aboutHeaderEl.textContent = translations[lang].aboutHeader;
    }

    // Update about modal body h2
    const aboutBodyTitleEl = document.getElementById('aboutBodyTitle');
    if (aboutBodyTitleEl) {
        if (customTitle) {
            aboutBodyTitleEl.textContent = customTitle + (lang === 'ar' ? ' الاحترافية للمبيعات' : ' - Professional Sales');
        } else {
            aboutBodyTitleEl.textContent = lang === 'ar' ? 'حاسبة الدهمشي الذكية الاحترافية للمبيعات' : 'Al Dahmashy Smart Calculator - Professional Sales';
        }
    }

    // Update about modal footer copyright
    const aboutFooterCopyrightEl = document.getElementById('aboutFooterCopyright');
    if (aboutFooterCopyrightEl) {
        if (lang === 'ar') {
            aboutFooterCopyrightEl.textContent = `${titleAr} فكرة وتصميم وإنشاء يوسف عيد الدهمشي العنزي © 2026`;
        } else {
            aboutFooterCopyrightEl.textContent = `${titleEn} - Idea, Design & Creation by Yousef Eid Al Dahmashy Al-Anazi © 2026`;
        }
    }
}

// Set active language and translate UI elements
function setLanguage(lang) {
    // Automatically translate default group names if they haven't been customized
    if (state.groups) {
        state.groups.forEach((group, index) => {
            const arName = getGroupName(index, 'ar');
            const enName = getGroupName(index, 'en');
            if (group.name === arName && lang === 'en') {
                group.name = enName;
            } else if (group.name === enName && lang === 'ar') {
                group.name = arName;
            }
        });
    }

    state.language = lang;
    saveState();

    applyProgramTitle();

    // Set language direction and lang attributes
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;

    // Update active class on buttons
    if (lang === 'ar') {
        btnLangAr.classList.add('active');
        btnLangEn.classList.remove('active');
    } else {
        btnLangEn.classList.add('active');
        btnLangAr.classList.remove('active');
    }

    // Translate all static texts
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang][key]) {
            // Keep child icons if present (e.g. <i>)
            const icon = element.querySelector('i');
            if (icon) {
                element.innerHTML = icon.outerHTML + ' ' + translations[lang][key];
            } else {
                element.textContent = translations[lang][key];
            }
        }
    });

    // Translate tooltips
    document.querySelectorAll('[data-i18n-title]').forEach(element => {
        const key = element.getAttribute('data-i18n-title');
        if (translations[lang][key]) element.setAttribute('title', translations[lang][key]);
    });

    // Translate input placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.getAttribute('data-i18n-placeholder');
        if (translations[lang][key]) {
            element.setAttribute('placeholder', translations[lang][key]);
        }
    });


    // Re-render lists with new language configurations
    populateTutorialSelect();
    renderGroups();
    calculate();
}

// Toggle visibility of Custom Currency Input field
function toggleCustomCurrencyVisibility() {
    if (state.currency === 'custom') {
        customCurrencyGroup.style.display = 'flex';
    } else {
        customCurrencyGroup.style.display = 'none';
    }
}

// Get the currently active currency label in the correct language
// plain-text outputs (WhatsApp, copy, CSV) keep the letters: many phones cannot show the new sign yet
function getTextCurrency() {
    if (state.currency === 'SAR') return state.language === 'en' ? 'SAR' : 'ر.س';
    return getActiveCurrency();
}

// loads the Saudi Riyal sign before drawing it on a canvas (receipt and comparison images)
function loadRiyalSign() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    const fams = ["'IBM Plex Sans Arabic'", 'Tajawal'];
    return Promise.all(fams.flatMap(f => [400, 800].map(w => document.fonts.load(`${w} 20px ${f}`, SAUDI_RIYAL_SIGN).catch(() => null)))).catch(() => null);
}

function getActiveCurrency() {
    if (state.currency === 'custom') {
        return state.customCurrency;
    }
    const lang = state.language;
    if (currencyDisplaySymbols[lang] && currencyDisplaySymbols[lang][state.currency]) {
        return currencyDisplaySymbols[lang][state.currency];
    }
    return state.currency;
}

// Render all groups inside #groupsContainer
function renderGroups() {
    groupsContainer.innerHTML = '';
    const lang = state.language;
    const currency = getActiveCurrency();

    state.groups.forEach((group, gIndex) => {
        const groupCard = document.createElement('div');
        groupCard.className = 'card group-card';
        groupCard.dataset.id = group.id;

        if (group.collapsed) {
            groupCard.classList.add('collapsed');
        }

        // Render Group Card Header
        groupCard.innerHTML = `
            <div class="group-card-header" style="cursor: pointer; user-select: none;">
                <div style="display: flex; align-items: center; gap: 0.75rem; flex-grow: 1;" class="group-title-container">
                    <button type="button" class="btn-toggle-collapse" style="background: transparent; border: none; color: var(--text-secondary); cursor: pointer; font-size: 1.15rem; display: flex; align-items: center; justify-content: center; width: 1.8rem; height: 1.8rem; transition: var(--transition);">
                        <i class="fa-solid ${group.collapsed ? 'fa-chevron-down' : 'fa-chevron-up'}"></i>
                    </button>
                    <i class="fa-solid fa-boxes-stacked" style="color: var(--primary); font-size: 1.4rem;"></i>
                    <input type="text" class="group-name-input" value="${group.name}" 
                        placeholder="${translations[lang].groupPlaceholder}" aria-label="${translations[lang].groupTitle}"
                        style="cursor: text;">
                </div>
                <div style="display: flex; align-items: center; gap: 0.5rem;">
                    ${state.groups.length > 1 ? `
                        <button type="button" class="btn-delete delete-group-btn" title="${lang === 'ar' ? 'حذف المجموعة' : 'Delete Group'}" style="width: 2.2rem; height: 2.2rem; display: flex; justify-content: center; align-items: center;">
                            <i class="fa-solid fa-trash-can" style="font-size: 1rem;"></i>
                        </button>
                    ` : ''}
                </div>
            </div>
            
            <!-- Group Body Container -->
            <div class="group-card-body" style="${group.collapsed ? 'display: none;' : ''}">
                <!-- Products Section -->
                <div style="margin-bottom: 1.5rem;">
                    <div class="discounts-section-title" style="margin-bottom: 1rem; flex-wrap: wrap; gap: 0.75rem;">
                        <h2><i class="fa-solid fa-cart-shopping"></i> <span>${translations[lang].productsTitle}</span></h2>
                        <div style="display: flex; gap: 0.45rem; flex-wrap: wrap;">
                            <button type="button" class="btn btn-secondary add-product-btn" style="width: auto; padding: 0.4rem 1rem; font-size: 0.9rem;">
                                <i class="fa-solid fa-plus"></i> <span>${translations[lang].addProduct}</span>
                            </button>
                            <button type="button" class="btn btn-secondary smart-import-btn" style="width: auto; padding: 0.4rem 1rem; font-size: 0.9rem; border: 1px dashed var(--primary); color: var(--primary); background: transparent;">
                                <i class="fa-solid fa-wand-magic-sparkles"></i> <span>${translations[lang].smartImportBtn}</span>
                            </button>
                        </div>
                    </div>
                    <div class="products-list-container" style="display: flex; flex-direction: column; gap: 0.85rem;">
                        <!-- Dynamic products rows go here -->
                    </div>
                </div>
                
                <!-- Discounts Section -->
                <div style="border-top: 1px solid rgba(255, 255, 255, 0.05); padding-top: 1.5rem;">
                    <div class="discounts-section-title" style="margin-bottom: 1rem; flex-wrap: wrap; gap: 0.75rem;">
                        <h2><i class="fa-solid fa-percent"></i> <span>${translations[lang].discountsTitle}</span></h2>
                        <div style="display: flex; gap: 0.4rem;">
                            <button type="button" class="btn btn-secondary add-pct-discount-btn" style="width: auto; padding: 0.4rem 0.85rem; font-size: 0.85rem;">
                                <i class="fa-solid fa-plus"></i> <span>${translations[lang].addPercentDiscount}</span>
                            </button>
                            <button type="button" class="btn btn-secondary add-fixed-discount-btn" style="width: auto; padding: 0.4rem 0.85rem; font-size: 0.85rem;">
                                <i class="fa-solid fa-plus"></i> <span>${translations[lang].addFixedDiscount}</span>
                            </button>
                        </div>
                    </div>
                    
                    <div class="discounts-list-container" style="display: flex; flex-direction: column; gap: 0.85rem;">
                        <!-- Dynamic discounts rows go here -->
                    </div>
                    
                    <!-- Presets Row -->
                    <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px dashed rgba(255, 255, 255, 0.05);">
                        <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem; flex-wrap: wrap;">
                            <label style="font-size: 0.95rem; font-weight: 700; color: var(--text-secondary); margin-bottom: 0;">
                                <i class="fa-solid fa-tags"></i> <span>${translations[lang].presetTitle}</span>
                            </label>
                            <div class="presets-badges-container" style="display: flex; flex-wrap: wrap; gap: 0.4rem;">
                                <!-- Dynamic preset items go here -->
                            </div>
                        </div>
                        
                        <!-- Save Preset Form -->
                        <div style="display: grid; grid-template-columns: 1fr auto; gap: 0.5rem;">
                            <input type="text" class="new-preset-name-input" placeholder="${translations[lang].presetNamePlaceholder}" style="padding: 0.5rem 0.75rem; font-size: 0.95rem; border-radius: var(--radius-sm);">
                            <button type="button" class="btn btn-secondary save-preset-btn" style="width: auto; padding: 0.5rem 1rem; font-size: 0.95rem;">
                                <i class="fa-solid fa-floppy-disk"></i> <span>${translations[lang].savePreset}</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Get inner containers
        const productsListEl = groupCard.querySelector('.products-list-container');
        const discountsListEl = groupCard.querySelector('.discounts-list-container');
        const presetsListEl = groupCard.querySelector('.presets-badges-container');
        const groupNameInput = groupCard.querySelector('.group-name-input');
        const deleteGroupBtn = groupCard.querySelector('.delete-group-btn');
        const addProductBtn = groupCard.querySelector('.add-product-btn');
        const addPctDiscountBtn = groupCard.querySelector('.add-pct-discount-btn');
        const addFixedDiscountBtn = groupCard.querySelector('.add-fixed-discount-btn');
        const newPresetNameInput = groupCard.querySelector('.new-preset-name-input');
        const savePresetBtn = groupCard.querySelector('.save-preset-btn');

        // Group Name input listener
        groupNameInput.addEventListener('input', () => {
            group.name = groupNameInput.value;
            saveState();
            calculate();
        });

        // Group Delete button listener
        if (deleteGroupBtn) {
            deleteGroupBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                state.groups = state.groups.filter(g => g.id !== group.id);
                saveState();
                renderGroups();
                calculate();
            });
        }

        // Toggle collapse header click listener
        const headerEl = groupCard.querySelector('.group-card-header');
        headerEl.addEventListener('click', (e) => {
            if (e.target.closest('.group-name-input') || e.target.closest('.btn-delete')) {
                return;
            }
            group.collapsed = !group.collapsed;
            saveState();
            renderGroups();
        });

        // Add Product button listener
        addProductBtn.addEventListener('click', () => {
            group.products.push({ id: generateId(), name: '', price: '', quantity: '' });
            saveState();
            renderGroups();
            calculate();
        });

        // Add Percent Discount button listener
        addPctDiscountBtn.addEventListener('click', () => {
            group.discounts.push({ id: generateId(), type: 'percent', value: 5 });
            group.activePresetId = null;
            saveState();
            renderGroups();
            calculate();
        });

        // Add Fixed Discount button listener
        addFixedDiscountBtn.addEventListener('click', () => {
            group.discounts.push({ id: generateId(), type: 'fixed', value: 50 });
            group.activePresetId = null;
            saveState();
            renderGroups();
            calculate();
        });

        // Save Preset button listener
        savePresetBtn.addEventListener('click', () => {
            if (group.discounts.length === 0) return;
            let inputName = newPresetNameInput.value.trim();
            if (!inputName) {
                const customCount = state.presets.filter(p => !p.isSystem).length + 1;
                inputName = `${translations[lang].presetDefaultName} ${customCount}`;
            }

            const newPreset = {
                id: generateId(),
                isSystem: false,
                name: inputName,
                discounts: group.discounts.map(d => ({ type: d.type, value: d.value }))
            };

            state.presets.push(newPreset);
            group.activePresetId = newPreset.id;
            saveState();
            renderGroups();
            calculate();
        });

        // Render products for this group
        group.products.forEach((product, pIndex) => {
            const row = document.createElement('div');
            row.className = 'product-item';
            row.dataset.id = product.id;

            const listAttr = state.showProductList ? 'list="defaultProductNames"' : '';
            row.innerHTML = `
                <input type="text" class="product-name-input" ${listAttr} value="${product.name}" 
                    placeholder="${translations[lang].productPlaceholder} ${pIndex + 1}">
                
                <div class="input-container">
                    <input type="text" inputmode="decimal" pattern="[0-9.]*" class="product-value-input product-price-input" value="${product.price}" placeholder="${translations[lang].unitPrice}">
                    <span class="input-icon-left">${currency}</span>
                </div>

                <div class="input-container">
                    <input type="text" inputmode="numeric" pattern="[0-9]*" class="product-value-input product-qty-input" value="${product.quantity}" placeholder="${translations[lang].quantity}">
                    <span class="input-icon-left"><i class="fa-solid fa-calculator"></i></span>
                </div>

                <button type="button" class="btn-delete delete-product-btn" title="${lang === 'ar' ? 'حذف' : 'Delete'}" aria-label="${lang === 'ar' ? 'حذف' : 'Delete'}">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
            `;

            const nameInput = row.querySelector('.product-name-input');
            const priceInput = row.querySelector('.product-price-input');
            const qtyInput = row.querySelector('.product-qty-input');
            const deleteProdBtn = row.querySelector('.delete-product-btn');

            nameInput.style.textAlign = lang === 'ar' ? 'right' : 'left';

            nameInput.addEventListener('input', () => {
                product.name = nameInput.value;
                // A product picked from the admin list fills its saved price when the price is still empty
                if (state.showProductList && !(Number(product.price) > 0) && Array.isArray(state.customProducts)) {
                    const typed = nameInput.value.trim();
                    const match = state.customProducts.map(parseProductEntry).find(p => p.name === typed && p.price > 0);
                    if (match) { product.price = match.price; priceInput.value = match.price; }
                }
                saveState();
                calculate();
            });

            priceInput.addEventListener('input', () => {
                let val = priceInput.value;
                val = toEnglishDigits(val).replace(/[^0-9.]/g, '');
                const parts = val.split('.');
                if (parts.length > 2) val = parts[0] + '.' + parts.slice(1).join('');
                priceInput.value = val;
                product.price = val === '' ? '' : (parseFloat(val) || 0);
                saveState();
                calculate();
            });

            priceInput.addEventListener('blur', () => {
                priceInput.value = product.price;
            });

            qtyInput.addEventListener('input', () => {
                let val = qtyInput.value;
                val = toEnglishDigits(val).replace(/[^0-9]/g, '');
                qtyInput.value = val;
                product.quantity = val === '' ? '' : (parseInt(val, 10) || 0);
                saveState();
                calculate();
            });

            qtyInput.addEventListener('blur', () => {
                qtyInput.value = product.quantity;
            });

            deleteProdBtn.addEventListener('click', () => {
                group.products = group.products.filter(p => p.id !== product.id);
                saveState();
                renderGroups();
                calculate();
            });

            productsListEl.appendChild(row);
        });

        // Render discounts for this group
        group.discounts.forEach((discount, dIndex) => {
            const item = document.createElement('div');
            item.className = 'discount-item';
            item.dataset.id = discount.id;

            item.innerHTML = `
                <div class="discount-number">${dIndex + 1}</div>
                
                <select class="discount-type-select" aria-label="${lang === 'ar' ? 'نوع الخصم' : 'Discount Type'}">
                    <option value="percent" ${discount.type === 'percent' ? 'selected' : ''}>${translations[lang].percentDiscount}</option>
                    <option value="fixed" ${discount.type === 'fixed' ? 'selected' : ''}>${translations[lang].fixedDiscount}</option>
                </select>
                
                <div class="input-container">
                    <input type="text" inputmode="decimal" pattern="[0-9.]*" class="discount-value-input" value="${discount.value}" aria-label="${lang === 'ar' ? 'قيمة الخصم' : 'Discount Value'}">
                    <span class="input-icon-left">${discount.type === 'percent' ? '%' : currency}</span>
                </div>
                
                <button type="button" class="btn-delete delete-discount-btn" title="${lang === 'ar' ? 'حذف الخصم' : 'Delete Discount'}" aria-label="${lang === 'ar' ? 'حذف الخصم' : 'Delete Discount'}">
                    <i class="fa-solid fa-trash-can"></i>
                </button>
                ${discount.type === 'fixed' ? `<div class="fixed-discount-hint" data-group-id="${group.id}" data-discount-id="${discount.id}"><i class="fa-solid fa-circle-info"></i> <span>${getFixedDiscountHintText(group, discount)}</span></div>` : ''}
            `;

            const typeSelect = item.querySelector('.discount-type-select');
            const valueInput = item.querySelector('.discount-value-input');
            const deleteDiscBtn = item.querySelector('.delete-discount-btn');
            const iconLeft = item.querySelector('.input-icon-left');

            typeSelect.addEventListener('change', () => {
                discount.type = typeSelect.value;
                iconLeft.textContent = discount.type === 'percent' ? '%' : currency;
                group.activePresetId = null;
                saveState();
                renderGroups();
                calculate();
            });

            valueInput.addEventListener('input', () => {
                let val = valueInput.value;
                val = toEnglishDigits(val).replace(/[^0-9.]/g, '');
                const parts = val.split('.');
                if (parts.length > 2) val = parts[0] + '.' + parts.slice(1).join('');
                valueInput.value = val;
                discount.value = parseFloat(val) || 0;
                group.activePresetId = null;
                saveState();
                calculate();
            });

            valueInput.addEventListener('blur', () => {
                valueInput.value = discount.value;
                renderGroups();
            });

            deleteDiscBtn.addEventListener('click', () => {
                group.discounts = group.discounts.filter(d => d.id !== discount.id);
                group.activePresetId = null;
                saveState();
                renderGroups();
                calculate();
            });

            discountsListEl.appendChild(item);
        });

        // Render presets badges
        state.presets.forEach(preset => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `lang-btn preset-tab-btn ${group.activePresetId === preset.id ? 'active' : ''}`;
            btn.style.padding = '0.35rem 0.85rem';
            btn.style.fontSize = '0.9rem';
            btn.style.borderRadius = 'var(--radius-sm)';

            const presetName = preset.isSystem ? translations[lang][preset.nameKey] : preset.name;
            btn.innerHTML = presetName;

            // Add delete button inside custom preset button if not system preset
            if (!preset.isSystem) {
                btn.innerHTML = `
                    <span>${presetName}</span>
                    <i class="fa-solid fa-circle-xmark delete-preset-icon" style="margin-right: 0.35rem; font-size: 0.85rem; opacity: 0.7; cursor: pointer;"></i>
                `;
                const deleteIcon = btn.querySelector('.delete-preset-icon');
                deleteIcon.addEventListener('click', (e) => {
                    e.stopPropagation();
                    // Delete preset globally
                    state.presets = state.presets.filter(p => p.id !== preset.id);
                    state.groups.forEach(g => {
                        if (g.activePresetId === preset.id) g.activePresetId = null;
                    });
                    saveState();
                    renderGroups();
                    calculate();
                });
            }

            btn.addEventListener('click', (e) => {
                if (e.target.closest('.delete-preset-icon')) return;
                group.activePresetId = preset.id;
                group.discounts = preset.discounts.map(d => ({
                    id: generateId(),
                    type: d.type,
                    value: d.value
                }));
                saveState();
                renderGroups();
                calculate();
            });

            presetsListEl.appendChild(btn);
        });

        groupsContainer.appendChild(groupCard);
    });
}


// Perform sequential discount calculation
// Explains that a fixed discount is applied per unit (value × group total quantity)
function getFixedDiscountHintText(group, discount) {
    const lang = state.language;
    const t = translations[lang] || translations.ar;
    const currency = getActiveCurrency();
    const qty = group.products.reduce((sum, p) => sum + (parseFloat(p.quantity) || 0), 0);
    const val = parseFloat(discount.value) || 0;
    if (qty <= 0) return t.fixedDiscountHintNoQty;
    return t.fixedDiscountHint
        .split('{v}').join(formatNumber(val))
        .split('{q}').join(Number.isInteger(qty) ? String(qty) : formatNumber(qty))
        .split('{t}').join(formatNumber(val * qty))
        .split('{c}').join(currency);
}

function refreshFixedDiscountHints() {
    document.querySelectorAll('.fixed-discount-hint').forEach(el => {
        const group = state.groups.find(g => g.id === el.dataset.groupId);
        const discount = group && group.discounts.find(d => d.id === el.dataset.discountId);
        const span = el.querySelector('span');
        if (group && discount && span) span.textContent = getFixedDiscountHintText(group, discount);
    });
}

function calculate() {
    refreshFixedDiscountHints();
    const lang = state.language;
    const currency = getActiveCurrency();

    // Clear previous group results in UI
    groupResultsContainer.innerHTML = '';

    let grandOriginalSum = 0;
    let grandNetSum = 0; // sum of final net values for all groups before VAT

    state.groups.forEach((group, index) => {
        let groupOriginalTotal = 0;
        const totalQuantity = group.products.reduce((sum, p) => sum + ((Number(p.price) || 0) > 0 ? (Number(p.quantity) || 0) : 0), 0);

        // Calculate group original total
        group.products.forEach(product => {
            groupOriginalTotal += product.price * product.quantity;
        });
        grandOriginalSum += groupOriginalTotal;

        // Group Result Card Section
        const groupResultDiv = document.createElement('div');
        groupResultDiv.className = 'results-group-section';
        groupResultDiv.style.marginBottom = '1.5rem';
        groupResultDiv.style.paddingBottom = '1.5rem';
        groupResultDiv.style.borderBottom = '1px solid rgba(255, 255, 255, 0.08)';

        const groupTitle = group.name.trim() || `${translations[lang].groupTitle} ${index + 1}`;
        
        let vatSectionHtml = '';
        if (state.applyVat) {
            vatSectionHtml = `
                <div class="result-row" style="font-size: 0.95rem; padding: 0.4rem 0; display: flex; justify-content: space-between; border-top: 1px dashed rgba(255, 255, 255, 0.08);">
                    <span class="result-label" style="color: var(--text-secondary);">${translations[lang].resPriceBeforeVat}</span>
                    <span class="result-value" style="font-weight: 700;" id="groupNetVal_${group.id}">0.00</span>
                </div>
                <div class="result-row" style="font-size: 0.95rem; padding: 0.4rem 0; display: flex; justify-content: space-between;">
                    <span class="result-label" style="color: var(--text-secondary);">${translations[lang].resVatLabel} (${formatNumberForVatLabel(state.vatRate)}%):</span>
                    <span class="result-value" style="color: var(--accent); font-weight: 700;" id="groupVatVal_${group.id}">0.00</span>
                </div>
                <div class="result-row highlight" style="font-size: 1.15rem; padding: 0.6rem 0; font-weight: 800; display: flex; justify-content: space-between; border-top: 1px solid rgba(255, 255, 255, 0.1);">
                    <span class="result-label" style="color: var(--text-primary);">${translations[lang].resFinalPriceVat}</span>
                    <span class="result-value" style="color: var(--success); font-weight: 900; text-shadow: 0 0 10px rgba(16, 185, 129, 0.2);" id="groupFinalVal_${group.id}">0.00</span>
                </div>
            `;
        } else {
            vatSectionHtml = `
                <div class="result-row highlight" style="font-size: 1.15rem; padding: 0.6rem 0; font-weight: 800; display: flex; justify-content: space-between; border-top: 1px dashed rgba(255, 255, 255, 0.08);">
                    <span class="result-label" style="color: var(--text-primary);">${translations[lang].resFinalPriceNoVat}</span>
                    <span class="result-value" style="color: var(--success); font-weight: 900;" id="groupNetVal_${group.id}">0.00</span>
                </div>
            `;
        }

        groupResultDiv.innerHTML = `
            <div class="results-group-title" style="font-size: 1.2rem; font-weight: 800; color: var(--primary); margin-bottom: 0.75rem; border-bottom: 1px dashed var(--card-border); padding-bottom: 0.25rem;">
                <i class="fa-solid fa-boxes-stacked"></i> ${groupTitle}
            </div>
            <div class="results-products-summary" style="display: flex; flex-direction: column; gap: 0.4rem; margin-bottom: 0.75rem;">
                <!-- Products list summary goes here -->
            </div>
            <div class="result-row" style="font-size: 1rem; padding: 0.4rem 0; display: flex; justify-content: space-between;">
                <span class="result-label" style="font-size: 0.95rem;">${translations[lang].resOriginalTotal}</span>
                <span class="result-value" style="font-size: 1.1rem; font-weight: 700;">${formatNumber(groupOriginalTotal)} ${currency}</span>
            </div>
            <div class="breakdown-section" style="margin-top: 0.5rem;">
                <div class="breakdown-flow" style="display: flex; flex-direction: column; gap: 0.5rem; padding: 0.5rem 0.75rem; background: var(--item-bg); border-radius: var(--radius-sm);">
                    <!-- Breakdown steps go here -->
                </div>
            </div>
            ${vatSectionHtml}
        `;

        const productsSummaryEl = groupResultDiv.querySelector('.results-products-summary');
        const breakdownFlowEl = groupResultDiv.querySelector('.breakdown-flow');
        const groupNetValEl = groupResultDiv.querySelector(`#groupNetVal_${group.id}`);
        const groupVatValEl = groupResultDiv.querySelector(`#groupVatVal_${group.id}`);
        const groupFinalValEl = groupResultDiv.querySelector(`#groupFinalVal_${group.id}`);

        const updateGroupResults = (netPrice) => {
            if (groupNetValEl) {
                groupNetValEl.textContent = `${formatNumber(netPrice)} ${currency}`;
            }
            if (state.applyVat) {
                const vatVal = preciseRound(netPrice * (state.vatRate / 100));
                const finalVal = preciseRound(netPrice + vatVal);
                if (groupVatValEl) groupVatValEl.textContent = `${formatNumber(vatVal)} ${currency}`;
                if (groupFinalValEl) groupFinalValEl.textContent = `${formatNumber(finalVal)} ${currency}`;
            }
        };

        // Render products summary list
        if (group.products.length > 0) {
            group.products.forEach((product, pIndex) => {
                const prodName = product.name.trim() || `${translations[lang].productPlaceholder} ${pIndex + 1}`;
                const lineTotal = product.price * product.quantity;

                const prodRow = document.createElement('div');
                prodRow.style.display = 'flex';
                prodRow.style.justifyContent = 'space-between';
                prodRow.style.fontSize = '1rem';
                prodRow.style.color = 'var(--text-secondary)';
                prodRow.style.fontWeight = '500';
                prodRow.innerHTML = `
                    <span>${prodName} (${product.quantity} × ${formatNumber(product.price)} ${currency})</span>
                    <span style="color: var(--text-primary); font-weight: 700;">${formatNumber(lineTotal)} ${currency}</span>
                `;
                productsSummaryEl.appendChild(prodRow);
            });
        } else {
            productsSummaryEl.innerHTML = `
                <div style="color: var(--text-muted); font-size: 0.95rem; text-align: center;">
                    ${translations[lang].noProducts}
                </div>
            `;
        }

        // Trace sequential discounts
        let currentPrice = groupOriginalTotal;

        if (group.discounts.length === 0 || groupOriginalTotal <= 0) {
            breakdownFlowEl.innerHTML = `
                <div style="color: var(--text-muted); font-size: 0.95rem; text-align: center;">
                    ${translations[lang].noDiscounts}
                </div>
            `;
            updateGroupResults(groupOriginalTotal);
            grandNetSum += groupOriginalTotal;
        } else {
            group.discounts.forEach((discount, dIndex) => {
                const startValue = currentPrice;
                let discountAmount = 0;
                let detailsText = '';

                if (discount.type === 'percent') {
                    const pct = discount.value || 0;
                    discountAmount = startValue * (pct / 100);
                    discountAmount = preciseRound(discountAmount);
                    detailsText = `${pct}%`;
                } else {
                    const val = discount.value || 0;
                    discountAmount = preciseRound(val * totalQuantity);
                    if (totalQuantity > 1) {
                        detailsText = `${formatNumber(val)} ${currency} × ${totalQuantity}`;
                    } else {
                        detailsText = `${formatNumber(val)} ${currency}`;
                    }
                }

                const endValue = Math.max(0, preciseRound(startValue - discountAmount));
                currentPrice = endValue;

                // Render step
                const stepDiv = document.createElement('div');
                stepDiv.className = 'breakdown-step';
                stepDiv.style.display = 'flex';
                stepDiv.style.justifyContent = 'space-between';
                stepDiv.style.fontSize = '0.95rem';
                stepDiv.innerHTML = `
                    <span class="step-meta" style="color: var(--text-muted);">${translations[lang].stepLabel} ${dIndex + 1}:</span>
                    <span class="step-calc" style="font-weight: 700;">
                        ${formatNumber(startValue)} 
                        <span class="discount-detail" style="color: var(--danger); font-weight: 800;"> - ${detailsText} (${formatNumber(discountAmount)})</span>
                        ➔ <span class="new-subtotal" style="color: var(--text-primary); font-weight: 800;">${formatNumber(endValue)} ${currency}</span>
                    </span>
                `;
                breakdownFlowEl.appendChild(stepDiv);
            });

            updateGroupResults(currentPrice);
            grandNetSum += currentPrice;
        }

        groupResultsContainer.appendChild(groupResultDiv);
    });

    // Calculate Grand Totals
    const grandOriginalTotalValue = grandOriginalSum;
    const grandTotalSavedValue = Math.max(0, preciseRound(grandOriginalTotalValue - grandNetSum));
    const grandEffectiveDiscountPctValue = grandOriginalTotalValue > 0 ? (grandTotalSavedValue / grandOriginalTotalValue) * 100 : 0;

    // Update global settings summary labels
    grandOriginalPrice.textContent = `${formatNumber(grandOriginalTotalValue)} ${currency}`;
    grandTotalDiscountValue.textContent = `${formatNumber(grandTotalSavedValue)} ${currency}`;
    grandEffectiveDiscountPct.textContent = `${grandEffectiveDiscountPctValue.toFixed(2)}%`;

    // Apply VAT global calculation
    let vatAmount = 0;
    if (state.applyVat) {
        vatAmount = preciseRound(grandNetSum * (state.vatRate / 100));
        grandVatRowBefore.style.display = 'flex';
        grandVatRowAmount.style.display = 'flex';
        grandPriceBeforeVat.textContent = `${formatNumber(grandNetSum)} ${currency}`;
        grandVatRateLabel.textContent = formatNumberForVatLabel(state.vatRate);
        grandVatValue.textContent = `${formatNumber(vatAmount)} ${currency}`;
        grandFinalPriceLabel.textContent = translations[lang].grandFinalPriceVat;
    } else {
        grandVatRowBefore.style.display = 'none';
        grandVatRowAmount.style.display = 'none';
        grandFinalPriceLabel.textContent = translations[lang].grandFinalPriceNoVat;
    }

    const grandFinalNet = preciseRound(grandNetSum + vatAmount);
    grandFinalPrice.textContent = `${formatNumber(grandFinalNet)} ${currency}`;

    // Update target final price input box if user is not currently typing in it
    const targetInput = document.getElementById('targetFinalPriceInput');
    const targetCurrencyLabel = document.getElementById('targetPriceCurrencyLabel');
    if (targetCurrencyLabel) targetCurrencyLabel.textContent = currency;

    if (targetInput && document.activeElement !== targetInput) {
        targetInput.value = grandFinalNet > 0 ? formatNumber(grandFinalNet) : '';
        const badge = document.getElementById('reverseDiscountBadge');
        if (badge) badge.style.display = 'none';
    }

    // Update Deal Dashboard Section
    const totalStructureValue = grandOriginalTotalValue + vatAmount;
    
    const segmentNet = document.getElementById('chartSegmentNet');
    const segmentVat = document.getElementById('chartSegmentVat');
    const segmentSaved = document.getElementById('chartSegmentSaved');
    
    const legendNetVal = document.getElementById('legendNetValue');
    const legendNetPct = document.getElementById('legendNetPercent');
    
    const legendVatBox = document.getElementById('legendVatBox');
    const legendVatVal = document.getElementById('legendVatValue');
    const legendVatPct = document.getElementById('legendVatPercent');
    
    const legendSavedVal = document.getElementById('legendSavedValue');
    const legendSavedPct = document.getElementById('legendSavedPercent');
    
    if (totalStructureValue > 0) {
        const pctNet = (grandNetSum / totalStructureValue) * 100;
        const pctVat = state.applyVat ? (vatAmount / totalStructureValue) * 100 : 0;
        const pctSaved = (grandTotalSavedValue / totalStructureValue) * 100;
        
        // Update Chart segments
        if (pctNet > 5) {
            segmentNet.style.width = `${pctNet}%`;
            segmentNet.textContent = `${pctNet.toFixed(0)}%`;
        } else if (pctNet > 0) {
            segmentNet.style.width = `${pctNet}%`;
            segmentNet.textContent = '';
        } else {
            segmentNet.style.width = '0%';
            segmentNet.textContent = '';
        }
        
        if (state.applyVat && pctVat > 5) {
            segmentVat.style.width = `${pctVat}%`;
            segmentVat.textContent = `${pctVat.toFixed(0)}%`;
            segmentVat.style.display = 'flex';
        } else if (state.applyVat && pctVat > 0) {
            segmentVat.style.width = `${pctVat}%`;
            segmentVat.textContent = '';
            segmentVat.style.display = 'flex';
        } else {
            segmentVat.style.width = '0%';
            segmentVat.textContent = '';
            segmentVat.style.display = 'none';
        }
        
        if (pctSaved > 5) {
            segmentSaved.style.width = `${pctSaved}%`;
            segmentSaved.textContent = `${pctSaved.toFixed(0)}%`;
        } else if (pctSaved > 0) {
            segmentSaved.style.width = `${pctSaved}%`;
            segmentSaved.textContent = '';
        } else {
            segmentSaved.style.width = '0%';
            segmentSaved.textContent = '';
        }
        
        // Update Legends
        legendNetVal.textContent = `${formatNumber(grandNetSum)} ${currency}`;
        legendNetPct.textContent = `(${pctNet.toFixed(1)}%)`;
        
        if (state.applyVat) {
            legendVatBox.style.display = 'flex';
            legendVatVal.textContent = `${formatNumber(vatAmount)} ${currency}`;
            legendVatPct.textContent = `(${pctVat.toFixed(1)}%)`;
        } else {
            legendVatBox.style.display = 'none';
        }
        
        legendSavedVal.textContent = `${formatNumber(grandTotalSavedValue)} ${currency}`;
        legendSavedPct.textContent = `(${pctSaved.toFixed(1)}%)`;
    } else {
        segmentNet.style.width = '0%';
        segmentNet.textContent = '';
        segmentVat.style.width = '0%';
        segmentVat.textContent = '';
        segmentVat.style.display = 'none';
        segmentSaved.style.width = '0%';
        segmentSaved.textContent = '';
        
        legendNetVal.textContent = `0.00 ${currency}`;
        legendNetPct.textContent = `(0%)`;
        legendVatBox.style.display = state.applyVat ? 'flex' : 'none';
        legendVatVal.textContent = `0.00 ${currency}`;
        legendVatPct.textContent = `(0%)`;
        legendSavedVal.textContent = `0.00 ${currency}`;
        legendSavedPct.textContent = `(0%)`;
    }
}

// Reverse Effective Discount Calculation (Interactive Final Total Editor)
let calculatedReverseDiscountPct = 0;

function updateReverseDiscountCalculation() {
    const targetInput = document.getElementById('targetFinalPriceInput');
    const badge = document.getElementById('reverseDiscountBadge');
    const pctVal = document.getElementById('reverseDiscountPctVal');
    const amtVal = document.getElementById('reverseDiscountAmtVal');
    
    if (!targetInput || !badge) return;

    const currency = getActiveCurrency();
    const rawVal = toEnglishDigits(targetInput.value.replace(/,/g, '').trim());
    const targetFinal = parseFloat(rawVal);

    // Calculate grandOriginalSum from all products across all groups
    let grandOriginalSum = 0;
    if (state.groups) {
        state.groups.forEach(g => {
            if (g.products) {
                g.products.forEach(p => {
                    const qty = parseInt(p.quantity, 10) || 1;
                    const price = parseFloat(p.price) || 0;
                    grandOriginalSum += price * qty;
                });
            }
        });
    }

    if (isNaN(targetFinal) || targetFinal <= 0 || grandOriginalSum <= 0) {
        badge.style.display = 'none';
        calculatedReverseDiscountPct = 0;
        return;
    }

    let targetNetBeforeVat = targetFinal;
    if (state.applyVat && state.vatRate > 0) {
        targetNetBeforeVat = targetFinal / (1 + state.vatRate / 100);
    }

    const targetDiscountAmt = grandOriginalSum - targetNetBeforeVat;
    const trueDiscountPct = (targetDiscountAmt / grandOriginalSum) * 100;
    calculatedReverseDiscountPct = trueDiscountPct;

    if (trueDiscountPct < 0) {
        badge.style.display = 'flex';
        pctVal.textContent = `0.00% (زيادة بالسعر)`;
        amtVal.textContent = `0 ${currency}`;
    } else {
        badge.style.display = 'flex';
        pctVal.textContent = `${trueDiscountPct.toFixed(2)}%`;
        amtVal.textContent = `${formatNumber(preciseRound(targetDiscountAmt))} ${currency}`;
    }
}

// Save state to localStorage
function saveState() {
    safeSetLocalStorage('sales_calculator_state_v14', JSON.stringify(state));
}

// Export calculations data to a highly compatible Excel CSV spreadsheet
function exportCSV() {
    triggerUsageStats();
    const lang = state.language;
    const currency = getTextCurrency();
    
    if (!state.groups || state.groups.length === 0) {
        alert(translations[lang].noGroupData || "No data to export");
        return;
    }
    
    let csvContent = "\uFEFFsep=,\n"; // UTF-8 BOM and Excel separator declaration
    
    // Headers
    const headers = lang === 'ar' ? 
        ["المجموعة", "اسم الصنف", "سعر الوحدة", "الكمية", "الإجمالي قبل الخصم", "نسبة الخصم", "الصافي بعد الخصم"] :
        ["Group", "Item Name", "Unit Price", "Quantity", "Total Before Discount", "Discount Ratio", "Net Price"];
        
    csvContent += headers.join(",") + "\n";
    
    let grandOriginal = 0;
    let grandNet = 0;
    
    state.groups.forEach((group, gIndex) => {
        const groupName = group.name.trim() || (lang === 'ar' ? `المجموعة ${gIndex + 1}` : `Group ${gIndex + 1}`);
        
        let groupOriginalTotal = 0;
        group.products.forEach(p => groupOriginalTotal += (p.price || 0) * (p.quantity || 0));
        
        let currentPrice = groupOriginalTotal;
        const totalQuantity = group.products.reduce((sum, p) => sum + ((Number(p.price) || 0) > 0 ? (Number(p.quantity) || 0) : 0), 0);
        
        // Calculate group net price after discounts
        if (group.discounts.length > 0 && groupOriginalTotal > 0) {
            group.discounts.forEach(discount => {
                let discountAmount = 0;
                if (discount.type === 'percent') {
                    discountAmount = preciseRound(currentPrice * (discount.value / 100));
                } else {
                    discountAmount = preciseRound(discount.value * totalQuantity);
                }
                currentPrice = Math.max(0, preciseRound(currentPrice - discountAmount));
            });
        }
        
        const groupDiscountRatio = groupOriginalTotal > 0 ? (groupOriginalTotal - currentPrice) / groupOriginalTotal : 0;
        
        group.products.forEach((product) => {
            const prodName = product.name.trim() || (lang === 'ar' ? "منتج بدون اسم" : "Unnamed Product");
            const originalLineVal = (product.price || 0) * (product.quantity || 0);
            const discountLineVal = originalLineVal * groupDiscountRatio;
            const netLineVal = originalLineVal - discountLineVal;
            
            const row = [
                `"${groupName.replace(/"/g, '""')}"`,
                `"${prodName.replace(/"/g, '""')}"`,
                product.price || 0,
                product.quantity || 0,
                originalLineVal,
                `"${(groupDiscountRatio * 100).toFixed(1)}%"`,
                netLineVal
            ];
            csvContent += row.join(",") + "\n";
        });
        
        grandOriginal += groupOriginalTotal;
        grandNet += currentPrice;
    });
    
    // Add blank row
    csvContent += "\n";
    
    // Add Grand Totals summary
    const labelCol = lang === 'ar' ? "الإجمالي العام" : "Grand Totals";
    const savedVal = Math.max(0, preciseRound(grandOriginal - grandNet));
    const effectivePct = grandOriginal > 0 ? (savedVal / grandOriginal) * 100 : 0;
    let vatAmount = 0;
    if (state.applyVat) {
        vatAmount = preciseRound(grandNet * (state.vatRate / 100));
    }
    const finalNet = preciseRound(grandNet + vatAmount);
    
    const totals = [
        [labelCol, lang === 'ar' ? "إجمالي السعر الأصلي الكلي" : "Grand Original Total", grandOriginal, currency],
        [labelCol, lang === 'ar' ? "إجمالي الوفر الكلي" : "Grand Total Saved", savedVal, currency],
        [labelCol, lang === 'ar' ? "النسبة الكلية الفعلية للخصم" : "Effective Discount Rate", `${effectivePct.toFixed(2)}%`, ""],
        [labelCol, lang === 'ar' ? "الإجمالي قبل الضريبة" : "Grand Total Before VAT", grandNet, currency]
    ];
    
    if (state.applyVat) {
        totals.push([labelCol, `${lang === 'ar' ? 'ضريبة القيمة المضافة' : 'VAT'} (${state.vatRate}%)`, vatAmount, currency]);
    }
    totals.push([labelCol, lang === 'ar' ? "الصافي النهائي الكلي" : "Grand Final Net", finalNet, currency]);
    
    totals.forEach(t => {
        const row = [
            `"${t[0]}"`,
            `"${t[1]}"`,
            t[2],
            "",
            "",
            "",
            t[3] ? `"${t[2]} ${t[3]}"` : `"${t[2]}"`
        ];
        csvContent += row.join(",") + "\n";
    });
    
    // Download triggering
    csvContent += `\n"${(translations[lang].calcAppLabel || '').replace(/"/g, '""')}"\n`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", lang === 'ar' ? "حسابات_المبيعات_الدهشي.csv" : "sales_calculations_report.csv");
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Export quote settings and data to JSON file safely (excluding secure login data)
function saveProjectJSON() {
    triggerUsageStats();
    const lang = state.language;
    
    const exportData = {
        groups: state.groups,
        presets: state.presets,
        terms: state.terms,
        customProducts: state.customProducts,
        currency: state.currency,
        customCurrency: state.customCurrency,
        applyVat: state.applyVat,
        vatRate: state.vatRate,
        programTitle: state.programTitle,
        visibleButtons: state.visibleButtons
    };
    
    const jsonString = JSON.stringify(exportData, null, 4);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", lang === 'ar' ? "مشروع_حسابات_الدهمشي.json" : "sales_calculator_project.json");
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Import project calculations JSON back into the state
function loadProjectJSON(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const lang = state.language;
    const reader = new FileReader();
    
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            
            // Validate basic structure
            if (!data || !Array.isArray(data.groups) || data.groups.length === 0) {
                throw new Error("Invalid groups array");
            }
            
            // Perform schema validation on groups
            const isValid = data.groups.every(g => {
                return g && typeof g === 'object' && g.id && typeof g.name === 'string' && Array.isArray(g.products) && Array.isArray(g.discounts);
            });
            
            if (!isValid) {
                throw new Error("Invalid group schema");
            }
            
            // Safely merge imported project state
            state.groups = data.groups;
            if (Array.isArray(data.presets)) state.presets = data.presets;
            if (Array.isArray(data.terms)) state.terms = data.terms;
            if (Array.isArray(data.customProducts)) state.customProducts = data.customProducts;
            if (data.currency) state.currency = data.currency;
            if (data.customCurrency) state.customCurrency = data.customCurrency;
            if (data.applyVat !== undefined) state.applyVat = data.applyVat;
            if (data.vatRate !== undefined) state.vatRate = data.vatRate;
            if (data.programTitle !== undefined) state.programTitle = data.programTitle;
            if (data.visibleButtons) state.visibleButtons = { ...state.visibleButtons, ...data.visibleButtons };
            
            // Save state and update UI
            saveState();
            
            // Sync UI widgets
            currencySelect.value = state.currency;
            customCurrencyInput.value = state.customCurrency;
            toggleCustomCurrencyVisibility();
            applyVatCheckbox.checked = state.applyVat;
            vatRateInput.value = state.vatRate;
            
            if (state.lockTheme) {
                themeSelect.value = state.lockedTheme;
                themeSelect.disabled = true;
                applyTheme(state.lockedTheme);
            } else {
                themeSelect.disabled = false;
                themeSelect.value = state.theme;
                applyTheme(state.theme);
            }
            
            // Full redraw
            applyProgramTitle();
            renderDatalist();
            renderGroups();
            calculate();
            applyVisibleButtons();
            
            alert(translations[lang].importSuccess || "Project imported successfully! 🎉");
        } catch (err) {
            console.error("Failed to import project JSON:", err);
            alert(translations[lang].importError || "Failed to import project. Please check the file.");
        } finally {
            event.target.value = ''; // Reset input element so same file can be loaded again
        }
    };
    
    reader.onerror = function() {
        alert(translations[lang].importError || "Failed to import project. Please check the file.");
        event.target.value = '';
    };
    
    reader.readAsText(file);
}

// Force formatting with English (Latin) numbers always
function formatNumber(num) {
    return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Format VAT rate label with latin digits
function formatNumberForVatLabel(num) {
    return num.toLocaleString('en-US', { maximumFractionDigits: 2 });
}

// Generate text report dynamically in the current language
function generateTextReport() {
    const lang = state.language;
    const currency = getTextCurrency();
    
    let report = `📊 *${translations[lang].shareReportTitle}*\n`;
    
    let grandOriginalSum = 0;
    let grandNetSum = 0;

    state.groups.forEach((group, index) => {
        report += `-----\n`;
        const groupTitle = group.name.trim() || `${translations[lang].groupTitle} ${index + 1}`;
        report += `🏢 *${groupTitle}*\n`;

        // Add Products summary for this group
        if (group.products.length > 0) {
            report += `🛍️ *${translations[lang].shareProductsHeader}*\n`;
            group.products.forEach((product, pIndex) => {
                const prodName = product.name.trim() || `${translations[lang].productPlaceholder} ${pIndex + 1}`;
                report += `  ${pIndex + 1}. ${prodName}: ${product.quantity} × ${formatNumber(product.price)} ${currency} = ${formatNumber(product.price * product.quantity)} ${currency}\n`;
            });
        }

        let groupOriginalTotal = 0;
        group.products.forEach(p => groupOriginalTotal += p.price * p.quantity);
        grandOriginalSum += groupOriginalTotal;

        report += `💰 *${translations[lang].shareOriginalTotal}* ${formatNumber(groupOriginalTotal)} ${currency}\n`;

        let currentPrice = groupOriginalTotal;
        const totalQuantity = group.products.reduce((sum, p) => sum + ((Number(p.price) || 0) > 0 ? (Number(p.quantity) || 0) : 0), 0);

        let groupNetPrice = groupOriginalTotal;
        if (group.discounts.length > 0 && groupOriginalTotal > 0) {
            report += `📉 *${translations[lang].shareDiscountsHeader}*\n`;
            
            const numberEmojis = ['➊', '➋', '➌', '➍', '➎', '➏', '➐', '➑', '➒', '➓'];

            group.discounts.forEach((discount, dIndex) => {
                const startValue = currentPrice;
                let discountAmount = 0;
                let typeLabel = '';

                if (discount.type === 'percent') {
                    const pct = discount.value || 0;
                    discountAmount = preciseRound(startValue * (pct / 100));
                    typeLabel = `${pct}%`;
                } else {
                    const val = discount.value || 0;
                    discountAmount = preciseRound(val * totalQuantity);
                    if (totalQuantity > 1) {
                        typeLabel = `${formatNumber(val)} ${currency} × ${totalQuantity}`;
                    } else {
                        typeLabel = `${formatNumber(val)} ${currency}`;
                    }
                }

                const endValue = Math.max(0, preciseRound(startValue - discountAmount));
                currentPrice = endValue;
                
                const emoji = numberEmojis[dIndex] || `[${dIndex + 1}]`;
                report += `  ${emoji} ${translations[lang].stepLabel} ${dIndex + 1}: ${formatNumber(startValue)} - ${typeLabel} ➔ ${formatNumber(endValue)} ${currency}\n`;
            });
            groupNetPrice = currentPrice;
        } else {
            if (groupOriginalTotal > 0) {
                report += `⚠️ ${translations[lang].noDiscounts}\n`;
            }
        }

        if (groupOriginalTotal > 0) {
            if (state.applyVat) {
                const groupVat = preciseRound(groupNetPrice * (state.vatRate / 100));
                const groupFinal = preciseRound(groupNetPrice + groupVat);
                report += `💵 *${translations[lang].resPriceBeforeVat}* ${formatNumber(groupNetPrice)} ${currency}\n`;
                report += `⚡ *${translations[lang].resVatLabel} (${state.vatRate}%):* ${formatNumber(groupVat)} ${currency}\n`;
                report += `💵 *${translations[lang].resFinalPriceVat}* *${formatNumber(groupFinal)} ${currency}*\n`;
            } else {
                report += `💵 *${translations[lang].resFinalPriceNoVat}* *${formatNumber(groupNetPrice)} ${currency}*\n`;
            }
        }
        grandNetSum += groupNetPrice;
    });

    const grandTotalSavedValue = Math.max(0, preciseRound(grandOriginalSum - grandNetSum));
    const grandEffectiveDiscountPctValue = grandOriginalSum > 0 ? (grandTotalSavedValue / grandOriginalSum) * 100 : 0;

    report += `\n=====\n`;
    report += `🧮 *${translations[lang].grandTotalHeader}*\n`;
    report += `💰 *${translations[lang].grandOriginalTotal}* ${formatNumber(grandOriginalSum)} ${currency}\n`;
    report += `🎁 *${translations[lang].grandTotalSaved}* *${formatNumber(grandTotalSavedValue)} ${currency}*\n`;
    report += `📈 *${translations[lang].shareEffectivePct}* *${grandEffectiveDiscountPctValue.toFixed(2)}%*\n`;

    let finalPrice = grandNetSum;
    if (state.applyVat) {
        const vatAmount = preciseRound(grandNetSum * (state.vatRate / 100));
        finalPrice = preciseRound(grandNetSum + vatAmount);
        report += `💵 *${translations[lang].grandPriceBeforeVat}* ${formatNumber(grandNetSum)} ${currency}\n`;
        report += `⚡ *${translations[lang].shareVat} (${state.vatRate}%):* ${formatNumber(vatAmount)} ${currency}\n`;
        report += `💵 *${translations[lang].grandFinalPriceVat}* *${formatNumber(finalPrice)} ${currency}*\n`;
    } else {
        report += `💵 *${translations[lang].grandFinalPriceNoVat}* *${formatNumber(finalPrice)} ${currency}*\n`;
    }

    report += `-----\n`;
    report += `${translations[lang].calcAppLabel}`;
    return report;
}

// Copy the text report to the clipboard
function copyReportToClipboard() {
    triggerUsageStats();
    const text = generateTextReport();
    const lang = state.language;
    
    // Modern Clipboard API
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(lang)).catch(err => {
            console.error('Failed to copy text: ', err);
            fallbackCopyText(text, lang);
        });
    } else {
        fallbackCopyText(text, lang);
    }
}

// Fallback method for older browsers or environments
function fallbackCopyText(text, lang) {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed";  // Avoid scrolling to bottom
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
        const successful = document.execCommand('copy');
        if (successful) showToast(lang);
    } catch (err) {
        console.error('Fallback: Oops, unable to copy', err);
    }
    document.body.removeChild(textArea);
}

// Show Toast feedback in the correct language
function showToast(langOrMessage) {
    toastMessage.textContent = translations[langOrMessage] ? translations[langOrMessage].toastSuccess : String(langOrMessage);
    toastMessage.classList.add('show');
    setTimeout(() => {
        toastMessage.classList.remove('show');
    }, 2500);
}



// Helper to call CounterAPI with local caching for robust fallbacks
// Helper to parse formatted string like "1,248" to number
function parseFormattedNumber(str) {
    if (!str) return 0;
    return parseInt(str.toString().replace(/,/g, ''), 10) || 0;
}

// Smooth count-up animation for stats values
function animateCounter(element, start, end, duration = 1200) {
    if (!element) return;
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        // Easing: easeOutQuad
        const progressEased = progress * (2 - progress);
        const value = Math.floor(progressEased * (end - start) + start);
        element.textContent = formatStatNumber(value);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            element.textContent = formatStatNumber(end);
        }
    };
    window.requestAnimationFrame(step);
}

// Visitor & usage counters — served by our own API (/api/stats on Vercel + Neon).
// No invented fallback numbers: until the server answers we show the last real value, or a dash.
const STATS_VISIT_KEY = 'calc_visit_counted_at';
const STATS_CACHE_KEY = 'calc_stats_cache';

function readStatsCache() {
    try { return JSON.parse(safeGetLocalStorage(STATS_CACHE_KEY) || 'null'); } catch (e) { return null; }
}
function writeStatsCache(t) {
    if (t && typeof t.visitors === 'number' && typeof t.usage === 'number') {
        safeSetLocalStorage(STATS_CACHE_KEY, JSON.stringify({ visitors: t.visitors, usage: t.usage }));
    }
}
function showStats(t, animate) {
    // the detailed view's cards and the small counters beside the logo in calculator mode
    const pairs = [
        [document.getElementById('visitorCountVal'), document.getElementById('usageCountVal')],
        [document.getElementById('cmStatVisitors'), document.getElementById('cmStatUsage')]
    ];
    if (!t) {
        pairs.forEach(([v, u]) => { if (v) v.textContent = '—'; if (u) u.textContent = '—'; });
        return;
    }
    const prev = readStatsCache();
    pairs.forEach(([visitorValEl, usageValEl]) => {
        if (animate) {
            animateCounter(visitorValEl, prev ? Math.min(prev.visitors, t.visitors) : 0, t.visitors, 900);
            animateCounter(usageValEl, prev ? Math.min(prev.usage, t.usage) : 0, t.usage, 900);
        } else {
            if (visitorValEl) visitorValEl.textContent = formatStatNumber(t.visitors);
            if (usageValEl) usageValEl.textContent = formatStatNumber(t.usage);
        }
    });
}

async function handleStats() {
    showStats(readStatsCache(), false);
    try {
        const last = parseInt(safeGetLocalStorage(STATS_VISIT_KEY) || '0', 10);
        const isNewVisit = !last || (Date.now() - last) > 24 * 60 * 60 * 1000;
        const t = isNewVisit
            ? await apiRequest('/api/stats', { method: 'POST', body: { kind: 'visit' } })
            : await apiRequest('/api/stats');
        if (isNewVisit) safeSetLocalStorage(STATS_VISIT_KEY, String(Date.now()));
        showStats(t, true);
        writeStatsCache(t);
    } catch (e) {
        // server unreachable: keep the last real values (or the dash) on screen
    }
}

// Counts one "program user" per browser session (called on copy / PDF / CSV / share)
async function triggerUsageStats() {
    if (safeGetSessionStorage('calc_usage_counted')) return;
    safeSetSessionStorage('calc_usage_counted', 'true');
    try {
        const t = await apiRequest('/api/stats', { method: 'POST', body: { kind: 'usage' } });
        showStats(t, true);
        writeStatsCache(t);
    } catch (e) {
        // allow a retry later in this session
        try { sessionStorage.removeItem('calc_usage_counted'); } catch (err) {}
    }
}

function formatStatNumber(num) {
    if (num === undefined || num === null || isNaN(num)) return "0";
    return Number(num).toLocaleString('en-US');
}

// Dynamic script loader helper
function loadScript(url) {
    return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = url;
        script.onload = resolve;
        script.onerror = reject;
        document.head.appendChild(script);
    });
}

// Show blurred backdrop loading overlay with spinner
function showLoading(message) {
    let overlay = document.getElementById('dynamicLoadingOverlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'dynamicLoadingOverlay';
        overlay.style.position = 'fixed';
        overlay.style.top = '0';
        overlay.style.left = '0';
        overlay.style.width = '100vw';
        overlay.style.height = '100vh';
        overlay.style.background = 'rgba(0, 0, 0, 0.75)';
        overlay.style.backdropFilter = 'blur(5px)';
        overlay.style.display = 'flex';
        overlay.style.flexDirection = 'column';
        overlay.style.justifyContent = 'center';
        overlay.style.alignItems = 'center';
        overlay.style.zIndex = '99999';
        overlay.style.color = '#fff';
        overlay.style.fontFamily = "'Tajawal', sans-serif";
        
        const spinner = document.createElement('div');
        spinner.className = 'loading-spinner';
        spinner.style.width = '50px';
        spinner.style.height = '50px';
        spinner.style.border = '5px solid rgba(255, 255, 255, 0.1)';
        spinner.style.borderTop = '5px solid var(--primary)';
        spinner.style.borderRadius = '50%';
        spinner.style.animation = 'spin 1s linear infinite';
        spinner.style.marginBottom = '1rem';
        
        if (!document.getElementById('spinStyle')) {
            const style = document.createElement('style');
            style.id = 'spinStyle';
            style.innerHTML = `
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `;
            document.head.appendChild(style);
        }
        
        overlay.appendChild(spinner);
        
        const text = document.createElement('div');
        text.id = 'dynamicLoadingText';
        text.style.fontSize = '1.2rem';
        text.style.fontWeight = 'bold';
        overlay.appendChild(text);
        
        document.body.appendChild(overlay);
    }
    document.getElementById('dynamicLoadingText').textContent = message;
    overlay.style.display = 'flex';
}

// Hide loading overlay
function hideLoading() {
    const overlay = document.getElementById('dynamicLoadingOverlay');
    if (overlay) {
        overlay.style.display = 'none';
    }
}




// YouTube embed parser utility
function getYoutubeEmbedUrl(url) {
    if (!url) return null;
    
    // Check if it's already an embed link
    if (url.includes('youtube.com/embed/')) {
        return url;
    }
    
    // Check standard watch url
    // youtube.com/watch?v=ID or v=ID&...
    let regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    let match = url.match(regExp);
    
    if (match && match[2].length === 11) {
        return `https://www.youtube.com/embed/${match[2]}?autoplay=1&rel=0`;
    }
    
    // Check shorts url
    // youtube.com/shorts/ID
    if (url.includes('youtube.com/shorts/')) {
        let parts = url.split('/shorts/');
        if (parts[1]) {
            let id = parts[1].split(/[?#&]/)[0];
            return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
        }
    }
    
    return null; // Not a direct video link
}

// Get unified list of default and custom videos
function getAllVideosList() {
    const list = [];
    
    if (Array.isArray(state.tutorialLinks)) {
        state.tutorialLinks.forEach((item, index) => {
            list.push({
                key: item.key || `tutorial_${index}`,
                title: item.label || '',
                url: item.url || '',
                isCustom: false
            });
        });
    }
    
    if (state.customTutorials && state.customTutorials.length > 0) {
        state.customTutorials.forEach((item, index) => {
            list.push({
                key: `custom_${index}`,
                title: item.title,
                url: item.url,
                isCustom: true,
                customIndex: index
            });
        });
    }
    
    return list;
}

// Populate the main tutorial dropdown dynamically
function populateTutorialSelect() {
    const select = document.getElementById('tutorialSelect');
    if (!select) return;
    
    const lang = state.language || 'ar';
    const currentVal = select.value;
    
    select.innerHTML = '';
    
    // Placeholder
    const placeholderOpt = document.createElement('option');
    placeholderOpt.value = '';
    placeholderOpt.disabled = true;
    placeholderOpt.selected = !currentVal;
    placeholderOpt.textContent = translations[lang].tutorialSelectPlaceholder || (lang === 'ar' ? 'القائمة' : 'Menu');
    select.appendChild(placeholderOpt);
    
    // Dynamic tutorial links
    if (Array.isArray(state.tutorialLinks)) {
        state.tutorialLinks.forEach((item, index) => {
            const opt = document.createElement('option');
            opt.value = item.key || `tutorial_${index}`;
            opt.selected = (currentVal === (item.key || `tutorial_${index}`));
            opt.textContent = item.label || '';
            select.appendChild(opt);
        });
    }
    
    // Custom tutorials
    if (state.customTutorials && state.customTutorials.length > 0) {
        state.customTutorials.forEach((item, index) => {
            const opt = document.createElement('option');
            opt.value = `custom_${index}`;
            opt.selected = (currentVal === `custom_${index}`);
            opt.textContent = item.title;
            select.appendChild(opt);
        });
    }
}

// Video Gallery Modal Management
let currentVideoIndex = 0;

function openVideoGallery(index) {
    currentVideoIndex = index;
    const modal = document.getElementById('videoGalleryModal');
    if (modal) {
        modal.style.display = 'flex';
        renderActiveVideo();
    }
}

function renderActiveVideo() {
    const allVideos = getAllVideosList();
    if (currentVideoIndex < 0 || currentVideoIndex >= allVideos.length) {
        currentVideoIndex = 0;
    }
    
    const activeVideo = allVideos[currentVideoIndex];
    if (!activeVideo) return;
    
    // Set title
    document.getElementById('galleryActiveTitle').textContent = activeVideo.title;
    
    // Progress text
    document.getElementById('galleryProgressText').textContent = `${currentVideoIndex + 1} / ${allVideos.length}`;
    
    // Check embed link
    const embedUrl = getYoutubeEmbedUrl(activeVideo.url);
    const iframe = document.getElementById('galleryIframe');
    const fallbackUI = document.getElementById('galleryFallbackUI');
    
    if (embedUrl) {
        iframe.src = embedUrl;
        iframe.style.display = 'block';
        fallbackUI.style.display = 'none';
    } else {
        iframe.src = '';
        iframe.style.display = 'none';
        fallbackUI.style.display = 'flex';
        
        document.getElementById('galleryFallbackText').textContent = 
            state.language === 'ar' 
            ? `الرابط "${activeVideo.title}" عبارة عن رابط خارجي أو بحث يوتيوب.`
            : `The link for "${activeVideo.title}" is an external or search link.`;
            
        const fallbackLink = document.getElementById('galleryFallbackLink');
        fallbackLink.href = activeVideo.url || '#';
    }
    
    renderGalleryPlaylist();
}

function renderGalleryPlaylist() {
    const track = document.getElementById('galleryPlaylistTrack');
    if (!track) return;
    track.innerHTML = '';
    
    const allVideos = getAllVideosList();
    const lang = state.language || 'ar';
    
    allVideos.forEach((video, index) => {
        const item = document.createElement('div');
        item.className = `playlist-item${index === currentVideoIndex ? ' active' : ''}`;
        
        const isEmbeddable = !!getYoutubeEmbedUrl(video.url);
        const iconHtml = isEmbeddable 
            ? '<i class="fa-solid fa-play"></i>' 
            : '<i class="fa-solid fa-arrow-up-right-from-square"></i>';
        const typeText = video.isCustom 
            ? (lang === 'ar' ? 'فيديو مخصص' : 'Custom Video')
            : (lang === 'ar' ? 'شرح أساسي' : 'Core Tutorial');
            
        item.innerHTML = `
            <span class="playlist-item-title">${video.title}</span>
            <div class="playlist-item-badge">
                ${iconHtml}
                <span>${typeText}</span>
            </div>
        `;
        
        item.addEventListener('click', () => {
            currentVideoIndex = index;
            renderActiveVideo();
        });
        
        track.appendChild(item);
    });
    
    // Auto scroll the active playlist item into view
    setTimeout(() => {
        const activeItem = track.querySelector('.playlist-item.active');
        if (activeItem) {
            const trackWidth = track.clientWidth;
            const itemLeft = activeItem.offsetLeft;
            const itemWidth = activeItem.clientWidth;
            track.scrollLeft = itemLeft - (trackWidth / 2) + (itemWidth / 2);
        }
    }, 100);
}

function nextVideo() {
    const allVideos = getAllVideosList();
    if (allVideos.length === 0) return;
    currentVideoIndex = (currentVideoIndex + 1) % allVideos.length;
    renderActiveVideo();
}

function prevVideo() {
    const allVideos = getAllVideosList();
    if (allVideos.length === 0) return;
    currentVideoIndex = (currentVideoIndex - 1 + allVideos.length) % allVideos.length;
    renderActiveVideo();
}

function closeVideoGallery() {
    const modal = document.getElementById('videoGalleryModal');
    if (modal) {
        modal.style.display = 'none';
    }
    const iframe = document.getElementById('galleryIframe');
    if (iframe) {
        iframe.src = ''; // immediately stops any playing video
    }
}

// Render dynamic custom videos list in Admin settings
function renderAdminCustomVideosList() {
    const container = document.getElementById('adminCustomVideosListContainer');
    if (!container) return;
    container.innerHTML = '';
    
    state.customTutorials = state.customTutorials || [];
    const lang = state.language || 'ar';
    
    if (state.customTutorials.length === 0) {
        const emptyMsg = document.createElement('div');
        emptyMsg.style.cssText = 'text-align: center; color: var(--text-muted); font-size: 0.9rem; padding: 1rem 0;';
        emptyMsg.textContent = lang === 'ar' ? 'لا توجد شروحات فيديو مضافة حالياً.' : 'No custom videos added yet.';
        container.appendChild(emptyMsg);
        return;
    }
    
    state.customTutorials.forEach((video, index) => {
        const row = document.createElement('div');
        row.className = 'settings-user-row';
        row.style.cssText = 'display: flex; justify-content: space-between; align-items: center; background: rgba(0, 0, 0, 0.15); padding: 0.55rem 0.75rem; border-radius: 6px; border: 1px solid rgba(255, 255, 255, 0.04); margin-bottom: 0.4rem; gap: 0.5rem;';
        
        const info = document.createElement('div');
        info.style.cssText = 'display: flex; flex-direction: column; gap: 0.15rem; flex-grow: 1; min-width: 0;';
        
        const titleSpan = document.createElement('span');
        titleSpan.style.cssText = 'font-weight: 700; font-size: 0.9rem; color: var(--text-primary); text-overflow: ellipsis; overflow: hidden; white-space: nowrap;';
        titleSpan.textContent = video.title;
        
        const urlSpan = document.createElement('span');
        urlSpan.style.cssText = 'font-size: 0.75rem; color: var(--text-muted); text-align: left; direction: ltr; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;';
        urlSpan.textContent = video.url;
        
        info.appendChild(titleSpan);
        info.appendChild(urlSpan);
        
        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'lang-btn';
        deleteBtn.style.cssText = 'background: rgba(220, 53, 69, 0.15); border-color: rgba(220, 53, 69, 0.3); color: #f87171; padding: 0.25rem 0.5rem; font-size: 0.8rem; height: auto; min-height: unset;';
        deleteBtn.innerHTML = `<i class="fa-solid fa-trash"></i>`;
        deleteBtn.title = lang === 'ar' ? 'حذف الفيديو' : 'Delete Video';
        
        deleteBtn.addEventListener('click', () => {
            const confirmMsg = lang === 'ar'
                ? `هل أنت متأكد من حذف فيديو الشرح "${video.title}"؟`
                : `Are you sure you want to delete the video tutorial "${video.title}"?`;
            if (confirm(confirmMsg)) {
                state.customTutorials.splice(index, 1);
                saveState();
                renderAdminCustomVideosList();
                populateTutorialSelect();
            }
        });
        
        row.appendChild(info);
        row.appendChild(deleteBtn);
        container.appendChild(row);
    });
}

let currentImportGIndex = 0;
let parsedImportItems = [];
let speechRecognition = null;
let isSpeechRecording = false;

// Clean leading Arabic waw prefix from word
function cleanArabicWawPrefix(word) {
    word = word.trim();
    // List of common Arabic words starting with Waw that we should NOT strip Waw from
    const keepWaw = ["ورق", "ولد", "وفاء", "وطن", "وضوء", "وجه", "وقت", "وسام", "وجبة", "وصفة", "ورد", "وردة", "وبر", "وتد", "وتار", "وجع", "وحش", "وداد", "وديع", "وسادة", "وسخ", "وسط", "وسيط", "وصف", "وصل", "وصول", "وعد", "وفاة", "وفد", "وقود", "وقوف", "وكيل", "ولاء", "وليد", "وهب", "وهج", "وهم"];
    if (word.startsWith('و') && word.length > 2) {
        // Check if the first word itself is a known word starting with Waw
        const firstWordOfItem = word.split(/\s+/)[0];
        if (keepWaw.some(k => firstWordOfItem.startsWith(k))) {
            return word;
        }
        return word.substring(1).trim();
    }
    return word;
}

const wordNumMap = {
    'واحد': 1, 'واحدة': 1, 'طن': 1,
    'اثنين': 2, 'اثنان': 2, 'حبتين': 2, 'زوج': 2, 'طنيين': 2, 'طنين': 2,
    'ثلاثة': 3, 'ثلاث': 3, 'تلاتة': 3, 'تلات': 3,
    'أربعة': 4, 'أربع': 4, 'اربعة': 4, 'اربع': 4,
    'خمسة': 5, 'خمس': 5,
    'ستة': 6, 'ست': 6,
    'سبعة': 7, 'سبع': 7,
    'ثمانية': 8, 'ثمان': 8, 'تمانية': 8, 'تمان': 8, 'ثمانة': 8, 'ثمانه': 8,
    'تسعة': 9, 'تسع': 9,
    'عشرة': 10, 'عشر': 10,
    'عشرين': 20, 'ثلاثين': 30, 'تلاتين': 30, 'أربعين': 40, 'اربعين': 40,
    'خمسين': 50, 'ستين': 60, 'سبعين': 70, 'ثمانين': 80, 'تمانين': 80, 'تسعين': 90,
    'مية': 100, 'مائة': 100, 'ميتين': 200, 'ألف': 1000, 'الف': 1000, 'آلاف': 1000, 'الاف': 1000
};

function parseArabicNumberWords(phrase) {
    if (!phrase) return 0;
    const clean = phrase.trim();
    if (/^\d+(?:\.\d+)?$/.test(clean)) return parseFloat(clean);

    const words = clean.split(/\s+/);
    let total = 0;
    let current = 0;

    words.forEach(w => {
        const val = wordNumMap[w];
        if (val !== undefined) {
            if (val === 1000) {
                total += (current || 1) * 1000;
                current = 0;
            } else if (val === 100 || val === 200) {
                total += val;
            } else {
                current += val;
            }
        } else if (/^\d+(?:\.\d+)?$/.test(w)) {
            current += parseFloat(w);
        }
    });
    return total + current;
}

function parseItemChunk(chunk) {
    let text = chunk.trim();

    // 1. Identify Brand (1: جري, 2: بيسك, 3: فيشر, 4: فوجي)
    let brand = '';
    if (/(جري|اجري|قري|gree)/i.test(text)) brand = 'جري';
    else if (/(بيسك|بيتك|basic)/i.test(text)) brand = 'بيسك';
    else if (/(فيشر|في\s*شر|fisher)/i.test(text)) brand = 'فيشر';
    else if (/(فوجي|فوجى|fuji)/i.test(text)) brand = 'فوجي';

    // 2. Extract Price
    let price = 0;
    let hasPrice = false;
    const priceRegex = /(?:بسعر|بقيمة|سعر|قيمتها|مبلغ|بمبلغ|بـ|ب)?\s*(\d+|واحد|واحدة|اثنين|اثنان|ثلاثة|ثلاث|أربعة|أربع|اربعة|اربع|خمسة|خمس|ستة|ست|سبعة|سبع|ثمانية|ثمان|تمانية|ثمانة|تسعة|تسع|عشرة|عشر|عشرين|ثلاثين|أربعين|خمسين|ستين|سبعين|ثمانين|تسعين|مية|مائة|ألف|الف|آلاف|الاف)\s*(?:ألاف|آلاف|الف|ألف)?\s*(?:ريال|ريالاً|ر\.س|SAR)/i;
    let pMatch = text.match(priceRegex);
    if (pMatch) {
        const pricePhrase = pMatch[0].replace(/بسعر|بقيمة|سعر|قيمتها|مبلغ|بمبلغ|بـ|ب|ريال|ريالاً|ر\.س|SAR/gi, '').trim();
        const pVal = parseArabicNumberWords(pricePhrase);
        if (pVal > 0) {
            price = pVal;
            hasPrice = true;
            text = text.replace(pMatch[0], '').trim();
        }
    } else {
        const digitPriceRegex = /(?:بسعر|بقيمة|سعر|مبلغ)\s*(\d+(?:\.\d+)?)|(\d+(?:\.\d+)?)\s*(?:ريال|ريالاً|ر\.س|SAR)/i;
        let dpMatch = text.match(digitPriceRegex);
        if (dpMatch) {
            const pVal = parseFloat(dpMatch[1] || dpMatch[2]);
            if (pVal > 0) {
                price = pVal;
                hasPrice = true;
                text = text.replace(dpMatch[0], '').trim();
            }
        }
    }

    // 3. Extract Quantity
    let quantity = 1;
    let hasQuantity = false;
    const explicitQtyRegex = /(?:العدد|عدد|الكمية|كمية)\s*[:=-]?\s*(\d+|واحد|واحدة|اثنين|اثنان|ثلاثة|ثلاث|تلاتة|أربعة|أربع|اربعة|اربع|خمسة|خمس|ستة|ست|سبعة|سبع|ثمانية|ثمان|تمانية|ثمانة|تسعة|تسع|عشرة|عشر)\s*(?:مكيفات|مكيف|مكفيات)?/i;
    let qMatch = text.match(explicitQtyRegex);
    if (qMatch) {
        hasQuantity = true;
        const qStr = qMatch[1].trim();
        quantity = wordNumMap[qStr] || parseInt(qStr, 10) || 1;
        text = text.replace(qMatch[0], '').trim();
    } else {
        const startQtyRegex = /^(\d+|واحد|واحدة|اثنين|اثنان|ثلاثة|ثلاث|أربعة|أربع|اربعة|اربع|خمسة|خمس|ستة|ست|سبعة|سبع|ثمانية|ثمان|تمانية|ثمانة|تسعة|تسع|عشرة|عشر)\s+(?=(?:مكيف|مكيفات|شاشة|ثلاجة|غسالة|فريزر|فرن|حبة|حبات|كرتون|علبة|جري|اجري|بيسك|بيتك|فيشر|في شر|فوجي))/i;
        let sqMatch = text.match(startQtyRegex);
        if (sqMatch) {
            hasQuantity = true;
            const qStr = sqMatch[1].trim();
            quantity = wordNumMap[qStr] || parseInt(qStr, 10) || 1;
            text = text.replace(startQtyRegex, '').trim();
        }
    }

    // If total price was given for a batch (> 15000 SAR for multiple units) -> calculate unit price
    if (price > 15000 && quantity > 1) {
        price = Math.round(price / quantity);
    }

    // Extract capacity / tonnage (e.g. 4 طن, 2 طن, 1.5 طن, 3 طن)
    let capacity = '';
    const capMatch = text.match(/(1\.5|2\.5|3\.5|\d+|واحد|اثنين|اثنان|طنيين|طنين|ثلاثة|ثلاث|أربعة|أربع|اربعة|اربع|خمسة|خمس|ستة|ست)\s*طن/i);
    if (capMatch) {
        const capNum = wordNumMap[capMatch[1]] || capMatch[1];
        capacity = `${capNum} طن`;
        text = text.replace(capMatch[0], '').trim();
    }

    // Build product name
    let name = brand ? `مكيف ${brand}` : 'مكيف';
    if (capacity) name += ` ${capacity}`;

    return { name, quantity, price, hasQuantity, hasPrice };
}

function parseQuantityAndName(token) {
    return parseItemChunk(token);
}

// Parse text list of items
function parseTextItems(text, splitSpaces = true) {
    if (!text) return [];
    let s = toEnglishDigits(text.trim());

    // Normalize speech typos
    s = s.replace(/مكييفات|مكيفات|مكيفه|مكفيات/gi, 'مكيف');
    s = s.replace(/اجري|قري/gi, 'جري');
    s = s.replace(/في شر/gi, 'فيشر');
    s = s.replace(/فوجى/gi, 'فوجي');
    s = s.replace(/بيتك/gi, 'بيسك');
    s = s.replace(/لا\s*ف?\s*ريال|لاف\s*ريال|لافيال|لاف/gi, 'آلاف ريال');

    // Split on explicit delimiters first
    let lines = s.split(/[\n\r،,؛;\-•*]|\s+و\s+|\s+أو\s+|\s+ثم\s+/);
    let chunks = [];

    // Further split lines when multiple AC brands occur in a single continuous line
    lines.forEach(line => {
        const brandMatches = [...line.matchAll(/(?:خمس|خمسة|ست|ستة|سبع|سبعة|ثمان|ثمانية|تسع|تسعة|عشر|عشرة|عدد|كمية|\d+)?\s*(?:مكيف\s+)?(?:جري|بيسك|فيشر|فوجي)/gi)];
        if (brandMatches.length > 1) {
            for (let i = 0; i < brandMatches.length; i++) {
                const start = brandMatches[i].index;
                const end = (i < brandMatches.length - 1) ? brandMatches[i + 1].index : line.length;
                chunks.push(line.substring(start, end));
            }
        } else {
            chunks.push(line);
        }
    });

    const items = [];
    chunks.forEach(c => {
        let cleaned = c.trim();
        if (!cleaned) return;
        cleaned = cleanArabicWawPrefix(cleaned);
        if (cleaned) {
            const parsed = parseItemChunk(cleaned);
            if (parsed.name) {
                items.push(parsed);
            }
        }
    });

    return items;
}

// Open Smart Import dialog
function openSmartImportModal(gIndex) {
    currentImportGIndex = gIndex;
    parsedImportItems = [];
    
    // Reset inputs
    document.getElementById('importTextArea').value = '';
    
    // Reset tabs
    document.getElementById('tabTextImport').classList.add('active');
    document.getElementById('tabVoiceImport').classList.remove('active');
    const tabAudioFileImport = document.getElementById('tabAudioFileImport');
    if (tabAudioFileImport) tabAudioFileImport.classList.remove('active');
    
    document.getElementById('contentTextImport').style.display = 'block';
    document.getElementById('contentVoiceImport').style.display = 'none';
    const contentAudioFileImport = document.getElementById('contentAudioFileImport');
    if (contentAudioFileImport) contentAudioFileImport.style.display = 'none';

    // Reset Audio file state
    const importAudioFile = document.getElementById('importAudioFile');
    if (importAudioFile) importAudioFile.value = '';
    const audioElement = document.getElementById('audioElement');
    if (audioElement) {
        audioElement.pause();
        audioElement.src = '';
    }
    const audioPlayerCard = document.getElementById('audioPlayerCard');
    if (audioPlayerCard) audioPlayerCard.style.display = 'none';
    const audioTranscribeTextArea = document.getElementById('audioTranscribeTextArea');
    if (audioTranscribeTextArea) audioTranscribeTextArea.value = '';
    
    // Stop recording if active
    if (isSpeechRecording && speechRecognition) {
        speechRecognition.stop();
    }
    
    // Reset speech states
    const recordBtn = document.getElementById('btnVoiceRecord');
    recordBtn.classList.remove('recording');
    document.getElementById('voiceWaves').style.display = 'none';
    document.getElementById('voiceMicIcon').className = 'fa-solid fa-microphone';
    document.getElementById('voiceStatusText').setAttribute('data-i18n', 'voiceStatusReady');
    document.getElementById('voiceStatusText').textContent = translations[state.language].voiceStatusReady;
    
    updateImportBadges();
    
    const smartImportModal = document.getElementById('smartImportModal');
    smartImportModal.style.display = 'flex';
}

// Update badges container
function updateImportBadges() {
    const container = document.getElementById('importBadgesContainer');
    const noItemsText = document.getElementById('noImportItemsText');
    const countBadge = document.getElementById('parsedCountBadge');
    
    // Remove existing badges except the "no items" text
    const badges = container.querySelectorAll('.import-badge');
    badges.forEach(b => b.remove());
    
    countBadge.textContent = parsedImportItems.length;
    
    if (parsedImportItems.length === 0) {
        noItemsText.style.display = 'block';
        return;
    }
    
    noItemsText.style.display = 'none';
    
    parsedImportItems.forEach((item, index) => {
        const badge = document.createElement('div');
        badge.className = 'import-badge';
        const quantityLabel = item.quantity > 1 ? ` (${item.quantity}x)` : '';
        const priceLabel = item.price > 0 ? ` [${item.price} ر.س]` : '';
        badge.innerHTML = `
            <span>${item.name}${quantityLabel}${priceLabel}</span>
            <span class="remove-badge" data-index="${index}">&times;</span>
        `;
        container.appendChild(badge);
    });
}

// Initialize on page load
window.addEventListener('DOMContentLoaded', init);



// «للتواصل للاقتراحات أو الملاحظات»: the envelope copies the email (both views, 2026-12-23)
document.addEventListener('click', e => {
    const btn = e.target.closest && e.target.closest('[data-copy-email]');
    if (!btn) return;
    const email = btn.getAttribute('data-copy-email');
    const tr = translations[state.language] || translations.ar;
    const done = () => {
        showToast(`${tr.contactCopied} ✓`);
        btn.classList.add('copied');
        setTimeout(() => btn.classList.remove('copied'), 1400);
    };
    const fallback = () => {
        try {
            const ta = document.createElement('textarea');
            ta.value = email; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
            document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
            done();
        } catch (err) { window.location.href = 'mailto:' + email; }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(email).then(done, fallback);
    else fallback();
});
