// =====================================================================
// وضع الحاسبة — Calculator Mode (v2)
// A calculator-style view over the same data as the detailed view.
//
// Two ways to enter a product, both writing to state.groups:
//   1) Step buttons: الكمية (1) → السعر (2) → الخصم (3) → الخصم الثابت (when needed),
//      each opening a small input sheet.
//   2) Keypad for fast users: price × qty =,  n خصم %,  n خصم ثابت,  مجموعة +.
// The receipt tape is live: tap an item to rename or edit it. The dock offers
// quote, receipt image, WhatsApp, copy, PDF, Excel, smart reader and final price.
// =====================================================================
(function () {
    'use strict';

    const MODE_KEY = 'sales_calc_view_mode';
    const TOUR_KEY = 'sales_calc_tour_done_v1';

    const T = {
        ar: {
            toggle: 'وضع الحاسبة',
            back: 'الوضع المفصّل',
            vat: 'ضريبة', group: 'مجموعة', discounts: 'خصومات',
            totalVat: 'الإجمالي شامل الضريبة', totalNoVat: 'الإجمالي',
            typing: 'إدخال', qtyLabel: 'الكمية', saved: 'التوفير',
            hintStart: 'ابدأ بالخطوة الأولى: الكمية',
            hintPrice: 'الآن الخطوة الثانية: السعر',
            hintQty: 'اكتب الكمية ثم =',
            hintNext: 'أضف خصماً، أو منتجاً جديداً، أو مجموعة جديدة',
            item: 'صنف', disc: 'خصم', perUnit: 'للوحدة',
            effective: 'الخصم الفعلي', subtotal: 'صافي',
            beforeVat: 'قبل الضريبة', vatLine: 'ضريبة', grand: 'الإجمالي',
            empty: 'الإيصال فارغ. ابدأ بالخطوة الأولى: الكمية.',
            tapToName: 'اضغط على الصنف في الإيصال لتسميته',
            sQty: 'الكمية', sQtySub: 'الخطوة الأولى',
            sPrice: 'السعر', sPriceSub: 'الخطوة الثانية',
            sDisc: 'الخصم', sDiscSub: 'الخطوة الثالثة',
            sFixed: 'خصم ثابت', sFixedSub: 'عند الحاجة',
            kVat: 'ضريبة', kPct: 'خصم %', kFixed: 'خصم ثابت', kGroup: 'مجموعة +', kAdd: 'أضف', kClear: 'مسح',
            clearConfirm: 'هل تريد مسح العملية والبدء من جديد؟', cleared: 'تم مسح العملية ✨', freshStart: 'بدأت عملية جديدة · العملية السابقة محفوظة في السجل',
            dReverse: 'الخصم العكسي', dQuote: 'عرض سعر', dImage: 'صورة الإيصال', dShare: 'واتساب',
            dCopy: 'نسخ', dPdf: 'PDF', dExcel: 'إكسل', dSmart: 'القارئ الذكي',
            dHistory: 'السجل', dCompare: 'مقارنة', dVideos: 'شرح البرنامج', dSave: 'حفظ المشروع', dLoad: 'استيراد مشروع',
            presets: 'الخصومات المعتمدة', suggest: 'أصناف محفوظة',
            hTitle: 'سجل آخر العمليات', hHelp: 'اضغط على أي عملية لاسترجاعها. تُحفظ العملية تلقائياً عند المسح أو المشاركة أو عرض السعر.',
            hEmpty: 'لا توجد عمليات محفوظة بعد.', hClear: 'مسح السجل',
            receiptDetailed: 'إيصال حساب مفصّل', rpTitle: 'التقرير والتحليل التفصيلي', rpOpen: 'عرض التقرير والتحليل التفصيلي', rpShort: 'هيكل الصفقة وكل خصم خطوة بخطوة',
            rpHelp: 'تفاصيل العملية كاملة: هيكل الصفقة، ثم كل مجموعة بأصنافها وخصوماتها خطوة بخطوة.',
            rpStruct: 'تحليل وهيكل الصفقة', rpNet: 'الصافي الفعلي', rpSaved: 'مبلغ التوفير', rpOriginal: 'إجمالي السعر الأصلي',
            rpEffective: 'نسبة الخصم الفعلية', rpSteps: 'تسلسل الخصومات', rpNoDisc: 'لا توجد خصومات على هذه المجموعة.',
            rpGroupFinal: 'الإجمالي', rpGroupFinalVat: 'الإجمالي شامل الضريبة', rpCopy: 'نسخ التقرير', rpPdf: 'تصدير PDF',
            hSwitch: 'حفظ السجل', hOnTitle: 'السجل مفعّل', hOnSub: 'آخر 10 عمليات تُحفظ في جهازك فقط، ولا يراها أحد غيرك.',
            hOffTitle: 'السجل متوقف', hOffSub: 'لن تُحفظ أي عملية. فعّله متى شئت.', hOffHelp: 'السجل متوقف على هذا الجهاز، فلا تُحفظ عملياتك.',
            hOffEmpty: 'لا يُحفظ شيء والسجل متوقف.', hOnToast: 'تم تفعيل السجل ✓', hOffKept0: 'تم إيقاف السجل',
            hOffAskTitle: 'إيقاف السجل', hOffAskHelp: 'في السجل {n} عمليات محفوظة. ماذا تريد أن نفعل بها؟',
            hOffWipe: 'إيقاف وحذف المحفوظ', hOffWipeSub: 'يُمسح السجل كاملاً من هذا الجهاز.',
            hOffKeep: 'إيقاف مع الإبقاء عليها', hOffKeepSub: 'تبقى كما هي، ولا يُضاف إليها جديد.',
            hOffWiped: 'تم إيقاف السجل وحذف العمليات المحفوظة', hOffKept: 'تم إيقاف السجل، والعمليات السابقة باقية',
            hFirstSaved: 'حُفظت العملية في السجل. يمكنك إيقافه من زر «السجل».', hRestored: 'تم استرجاع العملية ✅', hItems: 'أصناف',
            cTitle: 'مقارنة العروض', cHelp: 'احفظ العملية الحالية كعرض باسم تختاره، ثم جهّز عرضاً آخر وقارن بينهما.',
            cName: 'اسم العرض', cNamePh: 'مثال: مكيف جري 18 أو عرض الفرع',
            cSave: 'حفظ العملية الحالية كعرض', cEmpty: 'لا توجد عروض للمقارنة بعد.', cBest: 'الأوفر',
            cMore: 'أغلى بـ', cOpen: 'فتح', cRemove: 'حذف', cShare: 'مشاركة المقارنة', cSaved: 'تم حفظ العرض للمقارنة ✅',
            cNeedName: 'اكتب اسماً للعرض', cMax: 'الحد الأقصى 4 عروض، احذف عرضاً أولاً', cOrig: 'قبل الخصم', cDisc: 'الخصم',
            cHeader: 'مقارنة عروض الأسعار',
            qcTitle: 'مقارنة الأصناف', qcHelp: 'اكتب اسم كل صنف وسعره وكميته، ويمكنك إضافة حتى 8 أصناف، ثم اضغط «النتيجة».', qcItem: 'الصنف', qcAdd: 'إضافة صنف', qcVat: 'احتساب الضريبة', qcPartial: 'أكمل السعر والكمية في {n}', qcImgTitle: 'مقارنة بين أصناف', qcMore: 'أغلى بـ', qcFrom: 'من', qcAnd: 'و', vTitle: 'شرح البرنامج', vHelp: 'اختر الشرح الذي تريد مشاهدته.', vTour: 'الشرح التفاعلي', vTourHint: 'جولة سريعة بالخطوات داخل وضع الحاسبة', vVideo: 'فيديو', vLink: 'رابط خارجي', vEmpty: 'لا توجد شروحات مضافة حالياً.',
            qcA: 'الصنف الأول', qcB: 'الصنف الثاني', qcName: 'اسم الصنف', qcPrice: 'السعر', qcQty: 'الكمية',
            qcResult: 'النتيجة', qcNeed: 'اكتب السعر والكمية لصنفين على الأقل', qcUnit: 'سعر القطعة', qcTotal: 'الإجمالي',
            qcInclVat: 'شامل الضريبة', qcCheaper: 'أوفر بـ', qcSame: 'السعران متساويان', qcImage: 'إرسال صورة', qcText: 'إرسال نص', qcPdf: 'PDF للجوال', qcPdfHint: 'يرسل الملف نفسه', qcLink: 'رابط PDF للكمبيوتر', qcLinkHint: 'يفتح واتساب ويب', forDevice: 'مناسب لجهازك', waTitle: 'إرسال عبر واتساب', waHelp: 'اختر طريقة الإرسال المناسبة لجهازك.', waFile: 'ملف PDF (للجوال)', waFileHint: 'يرسل الملف نفسه عبر قائمة المشاركة', waLinkBtn: 'رابط PDF (للكمبيوتر)', waLinkHint: 'يفتح واتساب ويب برسالة فيها رابط الملف', waText: 'نص فقط', waTextHint: 'يرسل الإيصال كنص', pdfSaved: 'تم حفظ ملف PDF. أرفقه في واتساب ✅', pdfShared: 'تم تجهيز ملف PDF ✅', qcReset: 'مقارنة جديدة',
            shQtyTitle: 'الخطوة الأولى: الكمية', shQtyHelp: 'كم قطعة من هذا المنتج؟',
            shPriceTitle: 'الخطوة الثانية: السعر', shPriceHelp: 'سعر القطعة الواحدة قبل الخصم',
            shNameOpt: 'اسم الصنف (اختياري)', shNamePh: 'مثال: مكيف سبليت 18',
            shDiscTitle: 'الخطوة الثالثة: نسب الخصم', shDiscHelp: 'أضف نسبة أو أكثر، وتُطبّق بالتتابع (نسبة فوق نسبة)',
            shDiscAdd: 'إضافة', shDiscList: 'النسب المضافة', shDiscNone: 'لم تُضف نسب بعد', shDiscMore: '+ نسبة',
            vatIncl: 'شامل الضريبة', currency: 'العملة',
            shFixedTitle: 'خصم ثابت', shFixedHelp: 'مبلغ يُخصم من كل قطعة',
            shReverseTitle: 'حاسبة الخصم العكسي ⚡', shReverseHelp: 'اكتب المبلغ النهائي الذي يريده العميل، فتظهر نسبة الخصم المطلوبة',
            rvApply: 'تطبيق الخصم على الحسابات ⚡', rvNeeded: 'نسبة الخصم المطلوبة', rvCurrent: 'الإجمالي الحالي', rvOrig: 'السعر الأصلي قبل الخصم', rvNew: 'الإجمالي بعد التطبيق',
            shEditTitle: 'تعديل الصنف', shName: 'اسم الصنف', shQty: 'الكمية', shPrice: 'سعر الوحدة',
            confirm: 'تأكيد', cancel: 'إلغاء', save: 'حفظ', del: 'حذف الصنف', next: 'التالي: السعر',
            errPctNeedsNumber: 'اكتب نسبة الخصم أولاً ثم اضغط «خصم %»',
            errFixedNeedsNumber: 'اكتب مبلغ الخصم أولاً ثم اضغط «خصم ثابت»',
            errAddFirst: 'اضغط = لإضافة المنتج أولاً',
            errPctRange: 'نسبة الخصم يجب أن تكون أكبر من 0 وأقل من 100',
            errNoProducts: 'أضف منتجاً أولاً',
            errValue: 'اكتب رقماً أكبر من صفر',
            errReverseHigh: 'المبلغ أكبر من السعر الأصلي',
            reverseDone: 'تم ضبط الخصم ليصبح الإجمالي',
            rvTabLinked: 'على العملية الحالية', rvTabFree: 'حساب مستقل',
            rvFreeHelp: 'اكتب السعر والسعر بعد الخصم، فتظهر نسبة الخصم الدقيقة',
            rvPrice: 'السعر', rvAfter: 'السعر بعد الخصم', rvPct: 'نسبة الخصم', rvAmount: 'مبلغ الخصم',
            rvMixVat: 'السعر بعد الخصم شامل الضريبة (والسعر الأول بدونها)',
            rvCopy: 'نسخ النسبة', rvCopied: 'تم نسخ النسبة',
            rvAfterHigh: 'السعر بعد الخصم أكبر من السعر',
            rvNoOp: 'لا توجد عملية بعد. أضف صنفاً، أو استخدم «حساب مستقل».',
            rvTotalPct: 'النسبة الكلية من السعر الأصلي', rvExtraPct: 'النسبة الإضافية فوق خصوماتك الحالية',
            rvAddExtra: 'إضافة النسبة الإضافية كخصم ⚡', rvReplace: 'استبدال كل الخصومات بالنسبة الكلية',
            rvExtraHigh: 'المبلغ أعلى من الإجمالي الحالي',
            stQty: 'كمية', stPrice: 'سعر', stDisc: 'خصم', stSend: 'إرسال',
            backBtn: 'رجوع', editOp: 'تعديل العملية', opTitle: 'العملية الحالية', opHelp: 'اضغط على أي سطر لتعديله أو حذفه',
            opAddItem: 'صنف', opAddDisc: 'خصم', opRename: 'تسمية المجموعة', opRenameLabel: 'اسم المجموعة', opDelGroup: 'حذف المجموعة',
            opEmpty: 'لا توجد عملية بعد', opDone: 'تم',
            shEditDiscTitle: 'تعديل الخصم', shEditDiscPct: 'نسبة الخصم %', shEditDiscFixed: 'مبلغ الخصم للوحدة',
            sameHint: 'نفس خصومات المجموعة تُطبَّق تلقائياً', delDisc: 'حذف الخصم',
            lvAfterAdd: 'الإجمالي بعد الإضافة', lvAfterDisc: 'الإجمالي بعد الخصم', lvAfterEdit: 'الإجمالي بعد التعديل', lvCurrent: 'الإجمالي الحالي',
            nxTitle: 'ماذا بعد؟', nxSame: 'صنف آخر بنفس الخصومات', nxSameHint: 'يُضاف إلى نفس المجموعة وتُطبّق عليه خصوماتها',
            nxGroup: 'مجموعة جديدة', nxGroupHint: 'صنف بخصومات مختلفة',
            nxFixed: 'إضافة خصم مبلغ', nxFixedHint: 'مبلغ ثابت يُخصم من كل وحدة',
            nxDone: 'انتهيت ✓', nxDoneHint: 'أرسل النتيجة للعميل',
            noDisc: 'بدون خصم',
            sdTitle: 'إرسال النتيجة', sdItems: 'أصناف', sdTotal: 'الإجمالي', sdSaved: 'التوفير',
            sdQuote: 'عرض سعر', sdQuoteHint: 'عرض سعر رسمي برقم متسلسل',
            sdImage: 'صورة الإيصال', sdImageHint: 'صورة واضحة للعميل',
            sdShare: 'واتساب', sdShareHint: 'ملف أو رابط أو نص',
            sdPdf: 'PDF', sdPdfHint: 'تقرير النتائج',
            sdCopy: 'نسخ النص', sdLast: 'آخر استخدام',
            sdReady: 'النتيجة جاهزة', sdFinal: 'الإجمالي النهائي', sdSavedPill: 'وفّر العميل', sdGroups: 'مجموعات', sdVatIncl: 'شامل الضريبة',
            sdQuick: 'إرسال سريع', sdFav: 'الأكثر استخداماً', sdOr: 'أو أرسلها بطريقة أخرى',
            sdClient: 'العميل', sdClientAdd: 'أضف اسم العميل وجواله (اختياري)', sdClientName: 'اسم العميل', sdClientPhone: 'جوال العميل',
            sdClientNote: 'يظهر في عرض السعر والتقرير، وتصله رسالة واتساب مباشرة', sdTo: 'إلى',
            sdNew: 'عملية جديدة', sdNewDone: 'بدأت عملية جديدة · السابقة محفوظة في السجل', sdClose: 'إغلاق', sdHello: 'السلام عليكم',
            copied: 'تم نسخ الإيصال ✅',
            groupAdded: 'بدأت مجموعة جديدة',
            undone: 'تم التراجع عن آخر سطر',
            vatOn: 'الضريبة مفعّلة', vatOff: 'الضريبة متوقفة',
            imageSaved: 'تم حفظ صورة الإيصال. أرفقها في واتساب ✅',
            imageShared: 'تم تجهيز صورة الإيصال ✅',
            receiptOf: 'إيصال حساب', issuedBy: 'صادر من',
            shortcuts: 'لوحة المفاتيح: الأرقام · * للكمية · Enter للإضافة · % للخصم · Delete للمسح · Esc للخروج',
            tourSkip: 'تخطي', tourNext: 'التالي', tourDone: 'ابدأ الآن', tourOf: 'من',
            tour: [
                ['qty', 'الخطوة الأولى: اضغط «الكمية» واكتب عدد القطع.'],
                ['price', 'الخطوة الثانية: اضغط «السعر» واكتب سعر القطعة، فيُضاف المنتج للإيصال مباشرة.'],
                ['disc', 'الخطوة الثالثة: اضغط «الخصم» وأضف نسبة أو أكثر، مثل 10% ثم 5%.'],
                ['fixed', 'عند الحاجة: خصم بمبلغ ثابت يُطرح من كل قطعة.'],
                ['tape', 'هذا الإيصال: اضغط على أي صنف لتسميته أو تعديل كميته وسعره.'],
                ['dock', 'ومن هنا: شرح البرنامج، ثم السجل والمقارنة وحفظ المشروع واستيراده، ثم صورة الإيصال وعرض السعر وواتساب وPDF، ثم إكسل والنسخ والقارئ الذكي والخصم العكسي.'],
                ['keys', 'وللسرعة: لوحة الأرقام تعمل مثل أي حاسبة: السعر × الكمية ثم =.'],
                ['help', 'تستطيع إعادة هذا الشرح في أي وقت من زر المساعدة، ومن زر ⓘ بجانبه تفتح صفحة «حول البرنامج».']
            ]
        },
        en: {
            toggle: 'Calculator Mode',
            back: 'Detailed View',
            vat: 'VAT', group: 'Group', discounts: 'Discounts',
            totalVat: 'Total incl. VAT', totalNoVat: 'Total',
            typing: 'Input', qtyLabel: 'Quantity', saved: 'Saved',
            hintStart: 'Start with step one: Quantity',
            hintPrice: 'Now step two: Price',
            hintQty: 'Type quantity, then =',
            hintNext: 'Add a discount, a new product or a new group',
            item: 'Item', disc: 'Discount', perUnit: 'per unit',
            effective: 'Effective discount', subtotal: 'Net',
            beforeVat: 'Before VAT', vatLine: 'VAT', grand: 'Total',
            empty: 'The receipt is empty. Start with step one: Quantity.',
            tapToName: 'Tap an item on the receipt to name it',
            sQty: 'Quantity', sQtySub: 'Step 1',
            sPrice: 'Price', sPriceSub: 'Step 2',
            sDisc: 'Discount', sDiscSub: 'Step 3',
            sFixed: 'Fixed Disc', sFixedSub: 'If needed',
            kVat: 'VAT', kPct: 'Disc %', kFixed: 'Fixed', kGroup: 'Group +', kAdd: 'Add', kClear: 'Clear',
            clearConfirm: 'Clear this calculation and start over?', cleared: 'Calculation cleared ✨', freshStart: 'New calculation · the previous one is in History',
            dReverse: 'Reverse Discount', dQuote: 'Quote', dImage: 'Receipt Image', dShare: 'WhatsApp',
            dCopy: 'Copy', dPdf: 'PDF', dExcel: 'Excel', dSmart: 'Smart Reader',
            dHistory: 'History', dCompare: 'Compare', dVideos: 'Tutorials', dSave: 'Save Project', dLoad: 'Import Project',
            presets: 'Approved discounts', suggest: 'Saved products',
            hTitle: 'Recent calculations', hHelp: 'Tap a calculation to bring it back. It is saved automatically when you clear, share or make a quote.',
            hEmpty: 'No saved calculations yet.', hClear: 'Clear history',
            receiptDetailed: 'Detailed calculation receipt', rpTitle: 'Detailed report & analysis', rpOpen: 'Show detailed report & analysis', rpShort: 'Deal structure and every discount step by step',
            rpHelp: 'The whole calculation: the deal structure, then each group with its items and discounts step by step.',
            rpStruct: 'Deal structure', rpNet: 'Net value', rpSaved: 'Amount saved', rpOriginal: 'Original total',
            rpEffective: 'Effective discount', rpSteps: 'Discount sequence', rpNoDisc: 'No discounts on this group.',
            rpGroupFinal: 'Total', rpGroupFinalVat: 'Total incl. VAT', rpCopy: 'Copy report', rpPdf: 'Export PDF',
            hSwitch: 'Keep history', hOnTitle: 'History is on', hOnSub: 'The last 10 calculations are kept on this device only; nobody else sees them.',
            hOffTitle: 'History is off', hOffSub: 'Nothing is kept. Turn it on any time.', hOffHelp: 'History is off on this device, so your calculations are not kept.',
            hOffEmpty: 'Nothing is kept while history is off.', hOnToast: 'History turned on ✓', hOffKept0: 'History turned off',
            hOffAskTitle: 'Turn history off', hOffAskHelp: 'There are {n} saved calculations. What should we do with them?',
            hOffWipe: 'Turn off and delete them', hOffWipeSub: 'The whole history is wiped from this device.',
            hOffKeep: 'Turn off and keep them', hOffKeepSub: 'They stay as they are; nothing new is added.',
            hOffWiped: 'History turned off and saved calculations deleted', hOffKept: 'History turned off; earlier calculations kept',
            hFirstSaved: 'The calculation was kept in History. You can turn it off from the History button.', hRestored: 'Calculation restored ✅', hItems: 'items',
            cTitle: 'Compare offers', cHelp: 'Save the current calculation as an offer with a name you choose, then build another and compare.',
            cName: 'Offer name', cNamePh: 'e.g. Gree AC 18 or Branch offer',
            cSave: 'Save current calculation as an offer', cEmpty: 'No offers to compare yet.', cBest: 'Best value',
            cMore: 'Costs more by', cOpen: 'Open', cRemove: 'Remove', cShare: 'Share comparison', cSaved: 'Offer saved for comparison ✅',
            cNeedName: 'Type a name for the offer', cMax: 'Maximum 4 offers; remove one first', cOrig: 'Before discount', cDisc: 'Discount',
            cHeader: 'Price offers comparison',
            qcTitle: 'Compare items', qcHelp: 'Type each item\'s name, price and quantity (up to 8 items), then press "Result".', qcItem: 'Item', qcAdd: 'Add item', qcVat: 'Include VAT', qcPartial: 'Complete the price and quantity of {n}', qcImgTitle: 'Items comparison', qcMore: 'Dearer by', qcFrom: 'than', qcAnd: 'and', vTitle: 'App tutorials', vHelp: 'Choose the tutorial you want to watch.', vTour: 'Interactive guide', vTourHint: 'A quick step-by-step tour of calculator mode', vVideo: 'Video', vLink: 'External link', vEmpty: 'No tutorials added yet.',
            qcA: 'First item', qcB: 'Second item', qcName: 'Item name', qcPrice: 'Price', qcQty: 'Quantity',
            qcResult: 'Result', qcNeed: 'Enter price and quantity for at least two items', qcUnit: 'Unit price', qcTotal: 'Total',
            qcInclVat: 'incl. VAT', qcCheaper: 'Cheaper by', qcSame: 'Both prices are equal', qcImage: 'Send image', qcText: 'Send text', qcPdf: 'PDF for phone', qcPdfHint: 'Sends the file itself', qcLink: 'PDF link for computer', qcLinkHint: 'Opens WhatsApp Web', forDevice: 'Best for this device', waTitle: 'Send via WhatsApp', waHelp: 'Choose the way that suits your device.', waFile: 'PDF file (phone)', waFileHint: 'Sends the file itself via the share menu', waLinkBtn: 'PDF link (computer)', waLinkHint: 'Opens WhatsApp Web with a link to the file', waText: 'Text only', waTextHint: 'Sends the receipt as text', pdfSaved: 'PDF saved. Attach it in WhatsApp ✅', pdfShared: 'PDF ready ✅', qcReset: 'New comparison',
            shQtyTitle: 'Step 1: Quantity', shQtyHelp: 'How many pieces of this product?',
            shPriceTitle: 'Step 2: Price', shPriceHelp: 'Price of one piece before discount',
            shNameOpt: 'Item name (optional)', shNamePh: 'e.g. Split AC 18',
            shDiscTitle: 'Step 3: Discount rates', shDiscHelp: 'Add one or more rates; they apply in sequence',
            shDiscAdd: 'Add', shDiscList: 'Added rates', shDiscNone: 'No rates added yet', shDiscMore: '+ rate',
            vatIncl: 'VAT inclusive', currency: 'Currency',
            shFixedTitle: 'Fixed discount', shFixedHelp: 'Amount taken off each piece',
            shReverseTitle: 'Reverse Discount ⚡', shReverseHelp: 'Type the final amount the client wants to see the discount needed',
            rvApply: 'Apply discount to calculation ⚡', rvNeeded: 'Discount needed', rvCurrent: 'Current total', rvOrig: 'Original price before discount', rvNew: 'Total after applying',
            shEditTitle: 'Edit item', shName: 'Item name', shQty: 'Quantity', shPrice: 'Unit price',
            confirm: 'Confirm', cancel: 'Cancel', save: 'Save', del: 'Delete item', next: 'Next: Price',
            errPctNeedsNumber: 'Type the discount percent first, then press "Disc %"',
            errFixedNeedsNumber: 'Type the discount amount first, then press "Fixed"',
            errAddFirst: 'Press = to add the product first',
            errPctRange: 'Discount must be above 0 and below 100',
            errNoProducts: 'Add a product first',
            errValue: 'Enter a number greater than zero',
            errReverseHigh: 'Amount is higher than the original price',
            reverseDone: 'Discount set so the total is',
            rvTabLinked: 'On this calculation', rvTabFree: 'Standalone',
            rvFreeHelp: 'Type the price and the price after discount to get the exact discount rate',
            rvPrice: 'Price', rvAfter: 'Price after discount', rvPct: 'Discount rate', rvAmount: 'Discount amount',
            rvMixVat: 'Price after discount includes VAT (the first price does not)',
            rvCopy: 'Copy rate', rvCopied: 'Rate copied',
            rvAfterHigh: 'Price after discount is higher than the price',
            rvNoOp: 'No calculation yet. Add an item, or use “Standalone”.',
            rvTotalPct: 'Total rate from the original price', rvExtraPct: 'Extra rate on top of your current discounts',
            rvAddExtra: 'Add the extra rate as a discount ⚡', rvReplace: 'Replace all discounts with the total rate',
            rvExtraHigh: 'Amount is higher than the current total',
            stQty: 'Qty', stPrice: 'Price', stDisc: 'Discount', stSend: 'Send',
            backBtn: 'Back', editOp: 'Edit calculation', opTitle: 'Current calculation', opHelp: 'Tap any line to edit or delete it',
            opAddItem: 'Item', opAddDisc: 'Discount', opRename: 'Rename group', opRenameLabel: 'Group name', opDelGroup: 'Delete group',
            opEmpty: 'No calculation yet', opDone: 'Done',
            shEditDiscTitle: 'Edit discount', shEditDiscPct: 'Discount rate %', shEditDiscFixed: 'Discount per unit',
            sameHint: 'The group discounts apply automatically', delDisc: 'Delete discount',
            lvAfterAdd: 'Total after adding', lvAfterDisc: 'Total after discount', lvAfterEdit: 'Total after editing', lvCurrent: 'Current total',
            nxTitle: 'What next?', nxSame: 'Another item, same discounts', nxSameHint: 'Added to the same group with its discounts',
            nxGroup: 'New group', nxGroupHint: 'An item with different discounts',
            nxFixed: 'Add a fixed discount', nxFixedHint: 'A fixed amount off each unit',
            nxDone: 'Done ✓', nxDoneHint: 'Send the result to the client',
            noDisc: 'No discount',
            sdTitle: 'Send the result', sdItems: 'items', sdTotal: 'Total', sdSaved: 'Saved',
            sdQuote: 'Quotation', sdQuoteHint: 'Official quote with a serial number',
            sdImage: 'Receipt image', sdImageHint: 'A clear picture for the client',
            sdShare: 'WhatsApp', sdShareHint: 'File, link or text',
            sdPdf: 'PDF', sdPdfHint: 'Results report',
            sdCopy: 'Copy text', sdLast: 'Last used',
            sdReady: 'Result ready', sdFinal: 'Final total', sdSavedPill: 'Client saves', sdGroups: 'groups', sdVatIncl: 'VAT incl.',
            sdQuick: 'Quick send', sdFav: 'Most used', sdOr: 'or send it another way',
            sdClient: 'Client', sdClientAdd: 'Add the client name and mobile (optional)', sdClientName: 'Client name', sdClientPhone: 'Client mobile',
            sdClientNote: 'Shown on the quotation and report; WhatsApp opens their chat directly', sdTo: 'to',
            sdNew: 'New calculation', sdNewDone: 'New calculation started · the previous one is in the history', sdClose: 'Close', sdHello: 'Hello',
            copied: 'Receipt copied ✅',
            groupAdded: 'New group started',
            undone: 'Last line undone',
            vatOn: 'VAT on', vatOff: 'VAT off',
            imageSaved: 'Receipt image saved. Attach it in WhatsApp ✅',
            imageShared: 'Receipt image ready ✅',
            receiptOf: 'Calculation receipt', issuedBy: 'Issued by',
            shortcuts: 'Keyboard: digits · * quantity · Enter add · % discount · Delete clear · Esc exit',
            tourSkip: 'Skip', tourNext: 'Next', tourDone: 'Start now', tourOf: 'of',
            tour: [
                ['qty', 'Step 1: tap "Quantity" and type the number of pieces.'],
                ['price', 'Step 2: tap "Price" and type the unit price; the product goes straight onto the receipt.'],
                ['disc', 'Step 3: tap "Discount" and add one or more rates, like 10% then 5%.'],
                ['fixed', 'If needed: a fixed amount taken off each piece.'],
                ['tape', 'This is the receipt: tap any item to name it or edit its quantity and price.'],
                ['dock', 'From here: the program guide, then history, compare, save and import a project, then receipt image, quote, WhatsApp and PDF, then Excel, copy, smart reader and reverse discount.'],
                ['keys', 'For speed: the keypad works like any calculator: price × quantity, then =.'],
                ['help', 'You can replay this guide any time from the help button; the ⓘ button next to it opens About.']
            ]
        }
    };

    // ---------- input state (local to this view) ----------
    let buffer = '';          // digits typed on the keypad
    let pendingPrice = null;  // keypad: price waiting for a quantity after ×
    let pendingQty = null;    // steps: quantity chosen in step 1, waiting for a price
    let pendingName = null;   // item name typed (or picked) in step 1
    let pendingSug = null;    // a saved product picked in step 1: {name, price} → fills the price in step 2
    let lastAddedKey = null;  // animates the newest tape line

    const L = () => (state.language === 'en' ? 'en' : 'ar');
    const t = key => T[L()][key];
    const fmt = n => formatNumber(Number(n) || 0);
    const num = v => {
        const n = parseFloat(toEnglishDigits(String(v === undefined || v === null ? '' : v)).replace(/,/g, ''));
        return isNaN(n) ? 0 : n;
    };
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const $ = id => document.getElementById(id);
    const appName = () => (translations[L()] && translations[L()].title) || (L() === 'ar' ? 'حاسبة الدهمشي الذكية' : 'Al Dahmashy Smart Calculator');
    const issuedLine = () => `${t('issuedBy')} ${appName()}`;   // «صادر من …» at the bottom of every output
    const isOpen = () => { const r = $('calcModeOverlay'); return r && !r.hidden; };

    // ---------- pure computation, same rules as calculate() ----------
    function compute() {
        let original = 0, net = 0;
        const groups = (state.groups || []).map((g, gi) => {
            const all = g.products || [];
            const products = all.filter(p => num(p.price) > 0);
            const totalQty = products.reduce((s, p) => s + (num(p.quantity) || 0), 0);
            let gOriginal = 0;
            const lines = [];
            all.forEach((p, pi) => {
                if (!(num(p.price) > 0)) return;
                const price = num(p.price), qty = num(p.quantity) || 0;
                const total = price * qty;
                gOriginal += total;
                const named = !!(p.name || '').trim();
                lines.push({ kind: 'product', key: 'p' + p.id, gid: g.id, pid: p.id, named, name: named ? p.name.trim() : `${t('item')} ${pi + 1}`, price, qty, total });
            });
            let current = gOriginal;
            if (gOriginal > 0) {
                (g.discounts || []).forEach(d => {
                    const start = current;
                    let amount, label;
                    if (d.type === 'percent') {
                        amount = preciseRound(start * ((Number(d.value) || 0) / 100));
                        label = `${t('disc')} ${formatNumberForVatLabel(Number(d.value) || 0)}%`;
                    } else {
                        amount = preciseRound((Number(d.value) || 0) * totalQty);
                        label = `${t('disc')} ${fmt(d.value)} ${t('perUnit')}` + (totalQty > 1 ? ` × ${totalQty}` : '');
                    }
                    current = Math.max(0, preciseRound(start - amount));
                    lines.push({ kind: 'discount', key: 'd' + d.id, gid: g.id, did: d.id, label, amount });
                });
            }
            original += gOriginal;
            net += current;
            return {
                id: g.id,
                name: (g.name || '').trim() || `${t('group')} ${gi + 1}`,
                lines,
                original: gOriginal,
                net: current,
                showEffective: (g.discounts || []).length > 1 && gOriginal > 0,
                effective: gOriginal > 0 ? ((gOriginal - current) / gOriginal) * 100 : 0,
                discountCount: (g.discounts || []).length,
                hasProducts: products.length > 0
            };
        });
        net = preciseRound(net);
        const vat = state.applyVat ? preciseRound(net * ((Number(state.vatRate) || 0) / 100)) : 0;
        const final = preciseRound(net + vat);
        const saved = Math.max(0, preciseRound(original - net));
        const savedPct = original > 0 ? (saved / original) * 100 : 0;
        return { groups, original, net, vat, final, saved, savedPct };
    }

    // ---------- mutations on state.groups ----------
    // the guided flow remembers what it just did, so «رجوع» can undo it step by step
    let flowStack = [];
    let flowGroupId = null;      // set when adding to a group chosen from «العملية الحالية»
    let skipDiscOnce = false;    // «صنف آخر بنفس الخصومات»: no discount window for this item
    let client = { name: '', phone: '' };   // optional client details from «إرسال النتيجة»
    const resetFlow = () => { flowStack = []; flowGroupId = null; skipDiscOnce = false; client = { name: '', phone: '' }; };
    function currentGroup() {
        if (flowGroupId && state.groups) {
            const fg = state.groups.find(x => String(x.id) === String(flowGroupId));
            if (fg) return fg;
            flowGroupId = null;
        }
        if (!state.groups || state.groups.length === 0) {
            state.groups = [{ id: generateId(), name: getGroupName(0, L()), products: [], discounts: [], activePresetId: '', collapsed: false }];
        }
        return state.groups[state.groups.length - 1];
    }
    const isBlankProduct = p => !(p.name && String(p.name).trim()) && !(num(p.price) > 0);
    const groupHasProducts = g => (g.products || []).some(p => num(p.price) > 0);

    function commit(toastMsg) {
        saveState();
        renderGroups();
        calculate();          // wrapped in setup(): also re-renders this view
        if (toastMsg) showToast(toastMsg);
    }

    function addProduct(price, qty, name) {
        const g = currentGroup();
        g.products = (g.products || []).filter(p => !isBlankProduct(p));
        const id = generateId();
        g.products.push({ id, name: name || '', price, quantity: qty });
        lastAddedKey = 'p' + id;
        commit();
        return { gid: g.id, pid: id };
    }

    function addDiscounts(list) {
        const g = currentGroup();
        if (!groupHasProducts(g)) { flash(t('errNoProducts')); return false; }
        g.discounts = g.discounts || [];
        const ids = [];
        list.forEach(({ type, value }) => {
            const id = generateId();
            g.discounts.push({ id, type, value });
            ids.push(id);
            lastAddedKey = 'd' + id;
        });
        g.activePresetId = '';
        commit();
        return { gid: g.id, ids };
    }

    function removeProduct(gid, pid) {
        const g = (state.groups || []).find(x => String(x.id) === String(gid));
        if (!g) return null;
        const p = (g.products || []).find(x => String(x.id) === String(pid));
        g.products = (g.products || []).filter(x => String(x.id) !== String(pid));
        if (!groupHasProducts(g)) g.discounts = [];
        commit();
        return p || null;
    }
    function removeDiscounts(gid, ids) {
        const g = (state.groups || []).find(x => String(x.id) === String(gid));
        if (!g) return [];
        const removed = (g.discounts || []).filter(d => ids.includes(d.id));
        g.discounts = (g.discounts || []).filter(d => !ids.includes(d.id));
        commit();
        return removed;
    }

    function newGroup() {
        flowGroupId = null;
        const g = currentGroup();
        if (!groupHasProducts(g)) return flash(t('errNoProducts'));
        state.groups.push({ id: generateId(), name: getGroupName(state.groups.length, L()), products: [], discounts: [], activePresetId: '', collapsed: false });
        commit(t('groupAdded'));
    }

    function undo() {
        if (buffer) { buffer = buffer.slice(0, -1); return render(); }
        if (pendingPrice !== null) { buffer = String(pendingPrice); pendingPrice = null; return render(); }
        if (pendingQty !== null) { pendingQty = null; pendingName = null; pendingSug = null; return render(); }
        const g = currentGroup();
        const products = (g.products || []).filter(p => !isBlankProduct(p));
        if ((g.discounts || []).length > 0) g.discounts.pop();
        else if (products.length > 0) g.products = products.slice(0, -1);
        else if (state.groups.length > 1) state.groups.pop();
        else return;
        commit(t('undone'));
    }

    // clears straight away; asks first only when the admin turned on «طلب تأكيد قبل مسح العملية».
    // the cleared calculation is kept in the history, so nothing is lost.
    function clearAll() {
        const hasData = compute().original > 0 || state.groups.length > 1;
        if (hasData && state.calcClearConfirm && !confirm(t('clearConfirm'))) return;
        saveToHistory();
        buffer = ''; pendingPrice = null; pendingQty = null; pendingName = null; pendingSug = null; resetFlow();
        state.groups = [{ id: generateId(), name: getGroupName(0, L()), products: [{ id: generateId(), name: '', price: '', quantity: '' }], discounts: [], activePresetId: '', collapsed: false }];
        const target = $('targetFinalPriceInput'); if (target) target.value = '';
        const badge = $('reverseDiscountBadge'); if (badge) badge.style.display = 'none';
        commit(hasData ? t('cleared') : '');
    }

    // opening calculator mode starts from 0; the previous calculation is kept in the history
    function startFresh() {
        buffer = ''; pendingPrice = null; pendingQty = null; pendingName = null; pendingSug = null; resetFlow();
        const hadData = compute().original > 0 || (state.groups || []).length > 1;
        if (!hadData) return;
        saveToHistory();
        state.groups = [{ id: generateId(), name: getGroupName(0, L()), products: [{ id: generateId(), name: '', price: '', quantity: '' }], discounts: [], activePresetId: '', collapsed: false }];
        const target = $('targetFinalPriceInput'); if (target) target.value = '';
        const badge = $('reverseDiscountBadge'); if (badge) badge.style.display = 'none';
        saveState(); renderGroups(); calculate();
        if (historyOn()) showToast(t('freshStart'));
    }

    function toggleVat() {
        state.applyVat = !state.applyVat;
        if (typeof applyVatCheckbox !== 'undefined' && applyVatCheckbox) applyVatCheckbox.checked = state.applyVat;
        commit(state.applyVat ? t('vatOn') : t('vatOff'));
    }

    function applyReverse(target) {
        const r = compute();
        if (!(target > 0)) return flash(t('errValue'));
        if (!(r.original > 0)) return flash(t('errNoProducts'));
        const netTarget = state.applyVat && state.vatRate > 0 ? target / (1 + state.vatRate / 100) : target;
        const pct = ((r.original - netTarget) / r.original) * 100;
        if (pct < 0) return flash(t('errReverseHigh'));
        const rounded = parseFloat(pct.toFixed(6));
        state.groups.forEach(g => { g.discounts = rounded > 0 ? [{ id: generateId(), type: 'percent', value: rounded }] : []; g.activePresetId = ''; });
        buffer = '';
        lastAddedKey = null;
        commit();
        showToast(`${t('reverseDone')} ${fmt(compute().final)} ${getActiveCurrency()}`);
    }

    // ---------- keypad ----------
    function press(k) {
        if (navigator.vibrate) { try { navigator.vibrate(8); } catch (e) { /* ignore */ } }
        if (/^[0-9]$/.test(k) || k === '00') {
            if (buffer.replace('.', '').length >= 12) return;
            if (buffer === '0') buffer = '';
            buffer += (k === '00' && buffer === '') ? '0' : k;
            return render();
        }
        switch (k) {
            case '.':
                if (!buffer.includes('.')) buffer = (buffer || '0') + '.';
                return render();
            case 'back': return undo();
            case 'clear': return clearAll();
            case 'times':
                if (!buffer) return flash(t('hintQty'));
                if (pendingPrice !== null) return flash(t('errAddFirst'));
                pendingPrice = num(buffer); buffer = '';
                return render();
            case 'add': {
                if (pendingPrice !== null) {
                    const qty = buffer ? num(buffer) : 1, price = pendingPrice;
                    pendingPrice = null; buffer = '';
                    if (price > 0 && qty > 0) addProduct(price, qty); else render();
                    return;
                }
                if (buffer) {
                    const price = num(buffer), qty = pendingQty || 1;
                    buffer = ''; pendingQty = null; pendingName = null; pendingSug = null;
                    if (price > 0) addProduct(price, qty); else render();
                    return;
                }
                return flash(t('hintStart'));
            }
            case 'pct': {
                if (pendingPrice !== null) return flash(t('errAddFirst'));
                if (!buffer) return flash(t('errPctNeedsNumber'));
                const v = num(buffer);
                if (!(v > 0) || v >= 100) return flash(t('errPctRange'));
                buffer = '';
                return addDiscounts([{ type: 'percent', value: v }]);
            }
            case 'fixed': {
                if (pendingPrice !== null) return flash(t('errAddFirst'));
                if (!buffer) return flash(t('errFixedNeedsNumber'));
                const v = num(buffer); buffer = '';
                if (v > 0) return addDiscounts([{ type: 'fixed', value: v }]);
                return render();
            }
            case 'group':
                if (pendingPrice !== null || buffer) return flash(t('errAddFirst'));
                return newGroup();
            case 'vat': return toggleVat();
        }
    }

    function flash(msg) {
        const el = $('cmHint');
        if (el) { el.textContent = msg; el.classList.remove('cm-hint-warn'); void el.offsetWidth; el.classList.add('cm-hint-warn'); }
        const disp = $('cmDisplay');
        if (disp) { disp.classList.remove('cm-shake'); void disp.offsetWidth; disp.classList.add('cm-shake'); }
        return false;
    }

    // ---------- input sheet ----------
    // cfg: { title, help, fields:[{key,label,type:'num'|'text',value,placeholder}], chips:[...],
    //        list:true (discount list), primary, secondary:{label,danger,onClick}, onConfirm(values,list) }
    let sheetCfg = null, sheetList = [];

    function openSheet(cfg) {
        sheetCfg = cfg;
        sheetList = [];
        $('cmSheetTitle').textContent = cfg.title;
        $('cmSheetHelp').textContent = cfg.help || '';
        renderProg(cfg.step || 0);
        const sheetEl = $('cmSheet');
        sheetEl.className = 'cm-sheet' + (sheetEl.classList.contains('open') ? ' open' : '') + (cfg.className ? ' ' + cfg.className : '');
        const backBtn = $('cmSheetBack');
        if (backBtn) {
            backBtn.hidden = !cfg.back;
            backBtn.innerHTML = `<i class="fa-solid ${L() === 'ar' ? 'fa-arrow-right' : 'fa-arrow-left'}"></i> ${t('backBtn')}`;
        }
        const card = document.querySelector('#cmSheet .cm-sheet-card');
        if (card) { card.style.transform = ''; card.style.transition = ''; }
        const fields = $('cmSheetFields');
        fields.innerHTML = cfg.fields.map(f => {
            const input = `<input id="cmF_${f.key}" type="text" ${f.type === 'num' ? 'inputmode="decimal" dir="ltr" class="cm-num"' : ''}
                        autocomplete="off" placeholder="${esc(f.placeholder || '')}" value="${esc(f.value === undefined || f.value === null ? '' : f.value)}">`;
            // discount window: ONE box holding the chosen discounts as green chips, then the typing place (2026-12-23)
            const box = cfg.list ? `<span class="cm-tokbox" id="cmTokBox"><span class="cm-tokens" id="cmTokens"></span><span class="cm-rate cm-rate-draft" id="cmDraft"><span class="cm-draft-fit"><span class="cm-draft-mirror" id="cmDraftMirror" aria-hidden="true"></span>${input}</span><i class="cm-draft-pct">%</i><button type="button" class="cm-draft-x" id="cmDraftX" aria-label="remove">×</button></span></span>` : input;
            return `
            <label class="cm-field${cfg.list ? ' cm-field-rate' : ''}">
                <span>${esc(f.label)}</span>
                <span class="cm-field-row">
                    ${box}
                </span>
            </label>`;
        }).join('') + (cfg.afterFields || '');
        if (cfg.list) syncDraft();
        $('cmSheetBody').innerHTML = cfg.body || '';
        $('cmSheetBody').hidden = !cfg.body;
        const chips = $('cmSheetChips');
        let chipsHtml = '';
        if (cfg.presets && cfg.presets.length) {
            chipsHtml += `<div class="cm-chips-title">${t('presets')}</div>` + cfg.presets.map((pr, i) =>
                `<button type="button" class="cm-chip cm-chip-preset" data-preset="${i}"><i class="fa-solid fa-certificate"></i> ${esc(pr.label)}</button>`).join('') + '<div class="cm-chips-break"></div>';
        }
        chipsHtml += (cfg.chips || []).map(c => `<button type="button" class="cm-chip" data-chip="${c}">${c}${cfg.list ? '%' : ''}</button>`).join('');
        chips.innerHTML = chipsHtml;
        chips.hidden = !chipsHtml;
        $('cmSheetSuggest').innerHTML = '';
        $('cmSheetSuggest').hidden = true;
        if (cfg.suggest) setupSuggest();
        $('cmSheetListWrap').hidden = true;   // the chosen discounts now live inside the discount box itself
        $('cmSheetListTitle').textContent = t('shDiscList');
        $('cmSheetPrimary').textContent = cfg.primary || t('confirm');
        $('cmSheetPrimary').hidden = !!cfg.noPrimary;
        $('cmSheetCancel').classList.toggle('cm-full', !!cfg.noPrimary);
        $('cmSheetCancel').textContent = cfg.cancelLabel || t('cancel');
        const sec = $('cmSheetSecondary');
        if (cfg.secondary) { sec.hidden = false; sec.textContent = cfg.secondary.label; sec.classList.toggle('danger', !!cfg.secondary.danger); }
        else sec.hidden = true;
        $('cmSheetError').textContent = '';
        renderSheetList();
        const sheet = $('cmSheet');
        sheet.hidden = false;
        sheet.setAttribute('dir', L() === 'ar' ? 'rtl' : 'ltr');
        requestAnimationFrame(() => sheet.classList.add('open'));
        const first = fields.querySelector(cfg.focus ? '#cmF_' + cfg.focus : 'input');
        if (first) setTimeout(() => { first.focus(); first.select(); }, 200);
        if (cfg.onOpen) cfg.onOpen();
        updateLive(true);
    }

    // ---------- sheet header: progress bar and the live total ----------
    const STEP_KEYS = ['stQty', 'stPrice', 'stDisc', 'stSend'];
    function renderProg(step) {
        const el = $('cmSheetProg');
        if (!el) return;
        if (!step) { el.hidden = true; el.innerHTML = ''; return; }
        el.hidden = false;
        el.innerHTML = STEP_KEYS.map((k, i) => `<div class="cm-prog-step${i + 1 < step ? ' done' : ''}${i + 1 === step ? ' cur' : ''}"><span class="cm-prog-bar"></span><span class="cm-prog-lbl">${t(k)}</span></div>`).join('');
    }
    // runs a change on a copy of the groups and returns the totals, leaving the real calculation untouched
    function previewWith(mut) {
        const orig = state.groups;
        state.groups = JSON.parse(JSON.stringify(orig || []));
        try { mut(); return compute(); } finally { state.groups = orig; }
    }
    function updateLive(first) {
        const box = $('cmSheetLive');
        if (!box || !sheetCfg) return;
        if (sheetCfg.live === false) { box.hidden = true; return; }
        let res = null;
        if (sheetCfg.preview) { try { res = sheetCfg.preview(sheetValues(), sheetList.slice()); } catch (e) { res = null; } }
        if (!res) {
            const r = compute();
            if (!(r.original > 0)) { box.hidden = true; return; }
            res = { label: t('lvCurrent'), value: fmt(r.final), cur: getActiveCurrency() };
        }
        box.hidden = false;
        if (res.html) $('cmSheetLiveLabel').innerHTML = res.label; else $('cmSheetLiveLabel').textContent = res.label;
        let extra = $('cmSheetLiveExtra');
        if (!extra) { extra = document.createElement('div'); extra.id = 'cmSheetLiveExtra'; extra.className = 'cm-sheet-live-extra'; box.appendChild(extra); }
        if (first) extra.innerHTML = sheetCfg.liveExtra || '';
        $('cmSheetLiveCur').textContent = res.cur === undefined ? getActiveCurrency() : res.cur;
        const v = $('cmSheetLiveValue');
        if (v.textContent !== res.value) {
            v.textContent = res.value;
            if (!first) { v.classList.remove('bump'); void v.offsetWidth; v.classList.add('bump'); }
        }
    }
    const liveTotal = (r, label) => ({ label, value: fmt(r.final), cur: getActiveCurrency() });

    // a short tick animation, then the next window
    function playSuccess(next) {
        const el = $('cmSuccess');
        const reduce = document.documentElement.hasAttribute('data-reduce-motion') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
        if (!el || reduce) { if (next) next(); return; }
        if (navigator.vibrate) { try { navigator.vibrate([10, 40, 18]); } catch (e) { /* ignore */ } }
        el.hidden = false;
        el.classList.remove('play'); void el.offsetWidth; el.classList.add('play');
        setTimeout(() => { el.classList.remove('play'); el.hidden = true; if (next) next(); }, 950);
    }

    // product suggestions from the admin list (name, optional price) inside the price window
    function adminProducts() {
        // the admin's main product-list switch (same as the detailed view) AND the calculator-mode switch
        if (state.showProductList === false || state.calcProducts === false || !Array.isArray(state.customProducts)) return [];
        return state.customProducts.map(e => (typeof parseProductEntry === 'function' ? parseProductEntry(e) : { name: String(e || '').trim(), price: 0 })).filter(p => p.name);
    }
    function setupSuggest() {
        const nameInput = $('cmF_name');
        if (!nameInput) return;
        const box = $('cmSheetSuggest');
        const draw = () => {
            const q = nameInput.value.trim().toLowerCase();
            const all = adminProducts();
            if (!all.length) { box.hidden = true; return; }
            const list = (q ? all.filter(p => p.name.toLowerCase().includes(q)) : all.filter(p => p.price > 0).concat(all.filter(p => !(p.price > 0)))).slice(0, 8);
            if (!list.length) { box.hidden = true; return; }
            box.hidden = false;
            box.innerHTML = `<div class="cm-chips-title">${t('suggest')}</div>` + list.map(p =>
                `<button type="button" class="cm-sug" data-name="${esc(p.name)}" data-price="${p.price || ''}"><span>${esc(p.name)}</span>${p.price > 0 ? `<b>${fmt(p.price)}</b>` : ''}</button>`).join('');
        };
        nameInput.addEventListener('input', draw);
        draw();
    }

    function closeSheet() {
        const sheet = $('cmSheet');
        sheet.classList.remove('open');
        setTimeout(() => { if (!sheet.classList.contains('open')) sheet.hidden = true; }, 220);
        sheetCfg = null;
        render();
    }

    function sheetValues() {
        const out = {};
        (sheetCfg.fields || []).forEach(f => { out[f.key] = $('cmF_' + f.key).value; });
        return out;
    }

    function sheetError(msg) {
        const el = $('cmSheetError');
        el.textContent = msg;
        el.classList.remove('cm-hint-warn'); void el.offsetWidth; el.classList.add('cm-hint-warn');
    }

    // discount sheet: several rates typed one by one, from chips, or as "10+5+2"
    function parseRates(text) {
        return toEnglishDigits(String(text || '')).split(/[+،,\s]+/).map(s => parseFloat(s)).filter(v => !isNaN(v));
    }
    let sheetPresetId = '';
    function addRatesFromInput() {
        const input = $('cmF_rate');
        if (!input) return true;
        const vals = parseRates(input.value);
        if (!vals.length) return true;
        if (vals.some(v => !(v > 0) || v >= 100)) { sheetError(t('errPctRange')); return false; }
        sheetList.push(...vals.map(value => ({ type: 'percent', value })));
        sheetPresetId = '';
        input.value = '';
        $('cmSheetError').textContent = '';
        renderSheetList();
        syncDraft();
        input.focus();
        return true;
    }
    // the number being typed looks like a green chip straight away (2026-12-23)
    function syncDraft() {
        const input = $('cmF_rate'), chip = $('cmDraft');
        if (!input || !chip) return;
        const raw = toEnglishDigits(input.value || '').trim();
        const v = parseFloat(raw);
        chip.classList.toggle('has', raw !== '');
        chip.classList.toggle('bad', raw !== '' && !(v > 0 && v < 100));
        const mirror = $('cmDraftMirror');
        if (mirror) mirror.textContent = input.value || '';     // the hidden copy gives the chip its exact width
    }
    function onDraftInput() {
        const input = $('cmF_rate');
        if (!input) return;
        const raw = toEnglishDigits(input.value || '');
        // «+» or a space or a comma closes the current chip and starts the next one
        if (/[+،,\s]/.test(raw)) {
            const parts = raw.split(/[+،,\s]+/);
            const rest = parts.pop();
            input.value = parts.join('+');
            if (parts.some(p => p.trim())) addRatesFromInput();
            input.value = rest || '';
        }
        syncDraft();
    }
    function renderSheetList() {
        const wrap = $('cmTokens') || $('cmSheetList');
        setTimeout(() => updateLive(), 0);
        // mark the approved discount that is currently chosen
        document.querySelectorAll('#cmSheetChips [data-preset]').forEach(b => {
            const pr = sheetCfg && sheetCfg.presets ? sheetCfg.presets[Number(b.getAttribute('data-preset'))] : null;
            b.classList.toggle('on', !!(pr && sheetPresetId && pr.id === sheetPresetId));
        });
        const input = $('cmF_rate');
        if (input && sheetCfg && sheetCfg.list) input.placeholder = sheetList.length ? t('shDiscMore') : '0';
        if (!wrap) return;
        if (!sheetList.length) { wrap.innerHTML = wrap.id === 'cmTokens' ? '' : `<span class="cm-sheet-empty">${t('shDiscNone')}</span>`; return; }
        const arrow = L() === 'ar' ? 'fa-arrow-left' : 'fa-arrow-right';
        wrap.innerHTML = sheetList.map((d, i) => `${i > 0 ? `<i class="fa-solid ${arrow} cm-rate-arrow"></i>` : ''}<span class="cm-rate${d.type === 'percent' ? '' : ' cm-rate-fixed'}"><b>${d.type === 'percent' ? formatNumberForVatLabel(d.value) + '%' : fmt(d.value) + ' ' + esc(getActiveCurrency())}</b><button type="button" data-rm="${i}" aria-label="remove">×</button></span>`).join('');
    }

    function sheetConfirm() {
        if (!sheetCfg) return;
        if (sheetCfg.list && !addRatesFromInput()) return;
        const cfg = sheetCfg;
        const res = cfg.onConfirm(sheetValues(), sheetList.slice());
        if (res !== false && sheetCfg === cfg) closeSheet();
    }

    // ---------- the steps ----------
    function goBack(fn) { closeSheet(); setTimeout(fn, 240); }

    function stepQty() {
        openSheet({
            title: t('shQtyTitle'), help: skipDiscOnce ? t('sameHint') : t('shQtyHelp'), step: 1,
            fields: [
                { key: 'qty', label: t('shQty'), type: 'num', value: pendingQty || '', placeholder: '0' },
                { key: 'name', label: t('shNameOpt'), type: 'text', value: pendingName || '', placeholder: t('shNamePh') }
            ],
            suggest: adminProducts().length > 0,
            focus: 'qty',
            chips: [1, 2, 3, 4, 5, 10],
            primary: t('next'),
            onConfirm: v => {
                const q = v.qty.trim() === '' ? 1 : num(v.qty);
                if (!(q > 0)) { sheetError(t('errValue')); return false; }
                pendingQty = q;
                pendingName = (v.name || '').trim();
                const sugPrice = pendingSug && pendingSug.name === pendingName ? pendingSug.price : '';
                closeSheet();
                setTimeout(() => stepPrice(sugPrice ? { price: sugPrice } : null), 240);
            }
        });
    }

    function stepPrice(prefill) {
        prefill = prefill || {};
        if (prefill.name !== undefined) pendingName = prefill.name;
        openSheet({
            title: t('shPriceTitle'), step: 2,
            back: () => goBack(stepQty),
            preview: v => {
                const price = num(v.price);
                if (!(price > 0)) return null;
                return liveTotal(previewWith(() => {
                    const g = currentGroup();
                    g.products = (g.products || []).filter(p => !isBlankProduct(p));
                    g.products.push({ id: 'preview', name: '', price, quantity: pendingQty || 1 });
                }), t('lvAfterAdd'));
            },
            help: (pendingName ? pendingName + ' · ' : '') + t('shPriceHelp') + (pendingQty ? ` · ${t('shQty')}: ${pendingQty}` : ''),
            fields: [
                { key: 'price', label: t('shPrice'), type: 'num', value: prefill.price || buffer || '', placeholder: '0' }
            ],
            afterFields: currencyChipsHtml() + vatTickHtml(),
            onConfirm: v => {
                const price = num(v.price);
                if (!(price > 0)) { sheetError(t('errValue')); return false; }
                const qty = pendingQty || 1;
                const name = (pendingName || '').trim();
                pendingQty = null; pendingName = null; pendingSug = null; buffer = ''; pendingPrice = null;
                const added = addProduct(price, qty, name);
                flowStack.push({ kind: 'product', gid: added.gid, pid: added.pid, price, qty, name, skipped: skipDiscOnce });
                closeSheet();
                if (skipDiscOnce) {        // «صنف آخر بنفس الخصومات»: the group's discounts already apply
                    skipDiscOnce = false;
                    if (guideOn()) setTimeout(openWhatNext, 260);
                    return;
                }
                setTimeout(stepDisc, 260);     // continue to step 3
            }
        });
    }

    // price window: «شامل الضريبة» tick (the same switch as the detailed view's VAT checkbox)
    function vatTickHtml() {
        return `<label class="cm-vat-tick${state.applyVat ? ' on' : ''}"><input type="checkbox" class="cm-vat-cb" id="cmVatTick"${state.applyVat ? ' checked' : ''}>
            <span>${t('vatIncl')} <b class="cm-ltr">${formatNumberForVatLabel(state.vatRate)}%</b></span></label>`;
    }
    function setVat(on) {
        if (!!state.applyVat === !!on) return;
        state.applyVat = !!on;
        if (typeof applyVatCheckbox !== 'undefined' && applyVatCheckbox) applyVatCheckbox.checked = state.applyVat;
        saveState(); calculate(); updateLive();
        const lbl = document.querySelector('#cmSheetFields .cm-vat-tick');
        if (lbl) lbl.classList.toggle('on', state.applyVat);
    }
    // price window: small currency chips (no UAE dirham)
    const CM_CURRENCIES = ['SAR', 'QAR', 'KWD', 'EGP', 'USD'];
    function currencyChipsHtml() {
        const names = L() === 'ar' ? { SAR: 'ريال سعودي', QAR: 'ريال قطري', KWD: 'دينار كويتي', EGP: 'جنيه مصري', USD: 'دولار' } : { SAR: 'Saudi', QAR: 'Qatari', KWD: 'Kuwaiti', EGP: 'Egyptian', USD: 'US' };
        const sym = c => (currencyDisplaySymbols[L()] || {})[c] || c;
        return `<div class="cm-curs" role="radiogroup" aria-label="${esc(t('currency'))}"><span class="cm-curs-lbl"><i class="fa-solid fa-coins"></i> ${t('currency')}</span>`
            + CM_CURRENCIES.map(c => `<button type="button" class="cm-cur${state.currency === c ? ' on' : ''}" data-cur="${c}" role="radio" aria-checked="${state.currency === c}"><b>${esc(sym(c))}</b><span>${names[c]}</span></button>`).join('')
            + `</div>`;
    }
    function setCurrency(c) {
        if (!CM_CURRENCIES.includes(c)) return;
        state.currency = c;
        if (typeof currencySelect !== 'undefined' && currencySelect) currencySelect.value = c;
        if (typeof toggleCustomCurrencyVisibility === 'function') toggleCustomCurrencyVisibility();
        saveState(); renderGroups(); calculate(); updateLive();
        document.querySelectorAll('#cmSheetFields [data-cur]').forEach(b => { const on = b.getAttribute('data-cur') === c; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); });
    }

    // the admin's approved discounts (same list as the detailed view's preset menu)
    function approvedPresets() {
        return (state.presets || []).filter(pr => Array.isArray(pr.discounts) && pr.discounts.length).map(pr => {
            const name = pr.isSystem ? (translations[L()][pr.nameKey] || '') : (pr.name || '');
            const rates = pr.discounts.map(d => d.type === 'percent' ? formatNumberForVatLabel(d.value) + '%' : fmt(d.value)).join(' + ');
            return { id: pr.id, label: name ? `${name} (${rates})` : rates, discounts: pr.discounts };
        });
    }

    // «رجوع» from a window that comes after a product was added: take the product back out and edit it again
    function backToPrice() {
        const top = flowStack[flowStack.length - 1];
        if (top && top.kind === 'product') {
            flowStack.pop();
            removeProduct(top.gid, top.pid);
            pendingQty = top.qty;
            skipDiscOnce = !!top.skipped;
            return goBack(() => stepPrice({ price: top.price, name: top.name }));
        }
        goBack(stepQty);
    }

    function stepDisc(prefillList) {
        if (!groupHasProducts(currentGroup())) return flash(t('errNoProducts'));
        openSheet({
            title: t('shDiscTitle'), help: t('shDiscHelp'), step: 3,
            back: backToPrice,
            onOpen: () => { if (prefillList && prefillList.length) { sheetList = prefillList.slice(); renderSheetList(); } },
            preview: (v, list) => {
                const typed = parseRates(v.rate).filter(x => x > 0 && x < 100).map(value => ({ type: 'percent', value }));
                const all = list.concat(typed);
                if (!all.length) return null;
                return liveTotal(previewWith(() => {
                    const g = currentGroup();
                    g.discounts = (g.discounts || []).concat(all.map((d, i) => ({ id: 'pv' + i, type: d.type, value: d.value })));
                }), t('lvAfterDisc'));
            },
            fields: [{ key: 'rate', label: '%', type: 'num', placeholder: '0' }],
            chips: [2, 3, 4, 5, 6, 35],
            presets: approvedPresets(),
            list: true,
            secondary: guideOn() ? { label: t('noDisc'), onClick: () => { flowStack.push({ kind: 'nodisc' }); closeSheet(); setTimeout(openWhatNext, 260); } } : null,
            onConfirm: (v, list) => {
                if (!list.length) { sheetError(t('errValue')); return false; }
                const g = currentGroup();
                const wasEmpty = !(g.discounts || []).length;
                const ok = addDiscounts(list.map(d => ({ type: d.type, value: d.value })));
                if (ok) flowStack.push({ kind: 'disc', gid: ok.gid, ids: ok.ids, list: list.slice() });
                if (sheetPresetId && wasEmpty) { g.activePresetId = sheetPresetId; saveState(); renderGroups(); calculate(); }
                sheetPresetId = '';
                if (ok && guideOn()) setTimeout(openWhatNext, 260);
            }
        });
    }

    function stepFixed(prefill) {
        if (!groupHasProducts(currentGroup())) return flash(t('errNoProducts'));
        openSheet({
            title: t('shFixedTitle'), help: t('shFixedHelp'), step: 3,
            back: guideOn() && flowStack.length ? () => goBack(openWhatNext) : null,
            preview: v => {
                const a = num(v.amount);
                if (!(a > 0)) return null;
                return liveTotal(previewWith(() => {
                    const g = currentGroup();
                    g.discounts = (g.discounts || []).concat([{ id: 'pvf', type: 'fixed', value: a }]);
                }), t('lvAfterDisc'));
            },
            fields: [{ key: 'amount', label: `${getActiveCurrency()} ${t('perUnit')}`, type: 'num', value: prefill || '', placeholder: '0' }],
            onConfirm: v => {
                const a = num(v.amount);
                if (!(a > 0)) { sheetError(t('errValue')); return false; }
                const ok = addDiscounts([{ type: 'fixed', value: a }]);
                if (ok) flowStack.push({ kind: 'fixed', gid: ok.gid, ids: ok.ids, value: a });
                if (ok && guideOn()) setTimeout(openWhatNext, 260);
            }
        });
    }

    // linked to the calculation: total rate from the original price, and the extra rate on top of the current discounts
    function reverseCalc(target, r) {
        const netTarget = state.applyVat && state.vatRate > 0 ? target / (1 + state.vatRate / 100) : target;
        const pct = r.original > 0 ? ((r.original - netTarget) / r.original) * 100 : 0;
        const extra = r.net > 0 ? ((r.net - netTarget) / r.net) * 100 : 0;
        return { pct, extra, valid: target > 0 && pct >= 0 && netTarget <= r.original + 0.001, extraValid: target > 0 && extra > 0.000001 };
    }

    // adds the same extra rate to every group, so the overall net lands on the target
    function applyExtra(target) {
        const r = compute();
        const c = reverseCalc(target, r);
        if (!c.extraValid) return flash(t('rvExtraHigh'));
        const rate = parseFloat(c.extra.toFixed(6));
        state.groups.forEach(g => {
            if (!groupHasProducts(g)) return;
            g.discounts = g.discounts || [];
            const id = generateId();
            g.discounts.push({ id, type: 'percent', value: rate });
            lastAddedKey = 'd' + id;
            g.activePresetId = '';
        });
        buffer = '';
        commit();
        showToast(`${t('reverseDone')} ${fmt(compute().final)} ${getActiveCurrency()}`);
    }

    const pct4 = v => (Math.round(v * 10000) / 10000).toFixed(4).replace(/\.?0+$/, '') + '%';

    function openReverse(tab) {
        const r = compute();
        const cur = getActiveCurrency();
        const hasOp = r.original > 0;
        tab = tab || (hasOp ? 'linked' : 'free');
        const hasDisc = hasOp && r.net < r.original - 0.001;
        const vatF = state.applyVat ? 1 + state.vatRate / 100 : 1;
        const tabs = `<div class="cm-rv-tabs" role="tablist">
            <button type="button" data-rvtab="linked" class="${tab === 'linked' ? 'on' : ''}">${t('rvTabLinked')}</button>
            <button type="button" data-rvtab="free" class="${tab === 'free' ? 'on' : ''}">${t('rvTabFree')}</button></div>`;
        const numIn = (id, label) => `<label class="cm-field"><span>${esc(label)}</span><span class="cm-field-row"><input id="${id}" type="text" inputmode="decimal" dir="ltr" class="cm-num" autocomplete="off" placeholder="0"></span></label>`;
        let body, cfgExtra;
        if (tab === 'free') {
            body = `${tabs}<p class="cm-rv-help">${t('rvFreeHelp')}</p>
                <div class="cm-rv-fields">${numIn('cmRvP', `${t('rvPrice')} (${cur})`)}${numIn('cmRvA', `${t('rvAfter')} (${cur})`)}</div>
                <label class="cm-rv-switch"><input type="checkbox" id="cmRvMix"> <span>${t('rvMixVat')} <span class="cm-ltr">${formatNumberForVatLabel(state.vatRate)}%</span></span></label>
                <div class="cm-rv">
                    <div class="cm-rv-row"><span>${t('rvAmount')}</span><b class="cm-ltr" id="cmRvAmt">—</b></div>
                    <div class="cm-rv-big"><span>${t('rvPct')}</span><b class="cm-ltr" id="cmRvOut">—</b></div>
                </div>
                <button type="button" class="cm-rv-copy" id="cmRvCopy" disabled><i class="fa-regular fa-copy"></i> ${t('rvCopy')}</button>`;
            cfgExtra = {
                noPrimary: true,
                preview: () => {
                    const p = num($('cmRvP').value);
                    let a = num($('cmRvA').value);
                    if ($('cmRvMix').checked && state.vatRate > 0) a = a / (1 + state.vatRate / 100);
                    if (!(p > 0) || !$('cmRvA').value.trim() || a > p + 0.000001) return { label: t('rvPct'), value: '—', cur: '' };
                    return { label: t('rvPct'), value: pct4(((p - a) / p) * 100), cur: '' };
                },
                onOpen: () => {
                    const P = $('cmRvP'), A = $('cmRvA'), M = $('cmRvMix'), out = $('cmRvOut'), amt = $('cmRvAmt'), copyBtn = $('cmRvCopy');
                    let last = '';
                    const upd = () => {
                        const p = num(P.value);
                        let a = num(A.value);
                        if (M.checked && state.vatRate > 0) a = a / (1 + state.vatRate / 100);
                        last = '';
                        copyBtn.disabled = true;
                        if (!(p > 0) || !(A.value.trim())) { out.textContent = '—'; out.className = 'cm-ltr'; amt.textContent = '—'; return; }
                        if (a > p + 0.000001) { out.textContent = t('rvAfterHigh'); out.className = 'cm-ltr bad'; amt.textContent = '—'; return; }
                        const pc = ((p - a) / p) * 100;
                        last = pct4(pc);
                        out.textContent = last; out.className = 'cm-ltr ok';
                        amt.textContent = `${fmt(p - a)} ${cur}`;
                        copyBtn.disabled = false;
                    };
                    [P, A].forEach(i => i.addEventListener('input', upd));
                    M.addEventListener('change', upd);
                    copyBtn.addEventListener('click', () => {
                        if (!last) return;
                        const v = last.replace('%', '');
                        const done = () => showToast(`${t('rvCopied')}: ${last}`);
                        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(v).then(done, () => fallbackCopy(v, done));
                        else fallbackCopy(v, done);
                    });
                    setTimeout(() => P.focus(), 200);
                }
            };
        } else if (!hasOp) {
            body = `${tabs}<p class="cm-rv-help">${t('rvNoOp')}</p>`;
            cfgExtra = { noPrimary: true, live: false };
        } else {
            body = `${tabs}<p class="cm-rv-help">${t('shReverseHelp')}</p>
                <div class="cm-rv-fields">${numIn('cmRvT', `${state.applyVat ? t('totalVat') : t('totalNoVat')} (${cur})`)}</div>
                <div class="cm-rv">
                    <div class="cm-rv-row"><span>${t('rvOrig')}</span><b class="cm-ltr">${fmt(r.original * vatF)} ${esc(cur)}</b></div>
                    <div class="cm-rv-row"><span>${t('rvCurrent')}</span><b class="cm-ltr">${fmt(r.final)} ${esc(cur)}</b></div>
                    ${hasDisc ? `<div class="cm-rv-big"><span>${t('rvExtraPct')}</span><b class="cm-ltr" id="cmRvExtra">—</b></div>` : ''}
                    <div class="cm-rv-big${hasDisc ? ' cm-rv-sub' : ''}"><span>${hasDisc ? t('rvTotalPct') : t('rvNeeded')}</span><b class="cm-ltr" id="cmRvPct">—</b></div>
                </div>`;
            cfgExtra = {
                preview: () => {
                    const target = num($('cmRvT').value);
                    if (!(target > 0)) return null;
                    const k = reverseCalc(target, r);
                    if (!(hasDisc ? k.extraValid : k.valid)) return null;
                    return { label: t('rvNew'), value: fmt(target), cur: getActiveCurrency() };
                },
                primary: hasDisc ? t('rvAddExtra') : t('rvApply'),
                secondary: hasDisc ? { label: t('rvReplace'), onClick: () => {
                    const target = num($('cmRvT').value);
                    if (!(target > 0)) { sheetError(t('errValue')); return; }
                    if (!reverseCalc(target, compute()).valid) { sheetError(t('errReverseHigh')); return; }
                    closeSheet(); applyReverse(target);
                } } : null,
                onOpen: () => {
                    const input = $('cmRvT');
                    if (buffer) input.value = buffer;
                    const upd = () => {
                        const target = num(input.value);
                        const out = $('cmRvPct'), ex = $('cmRvExtra');
                        if (!(target > 0)) { out.textContent = '—'; out.className = 'cm-ltr'; if (ex) { ex.textContent = '—'; ex.className = 'cm-ltr'; } return; }
                        const c = reverseCalc(target, r);
                        out.textContent = c.valid ? pct4(c.pct) : t('errReverseHigh');
                        out.className = 'cm-ltr' + (c.valid ? ' ok' : ' bad');
                        if (ex) { ex.textContent = c.extraValid ? pct4(c.extra) : t('rvExtraHigh'); ex.className = 'cm-ltr' + (c.extraValid ? ' ok' : ' bad'); }
                    };
                    input.addEventListener('input', upd);
                    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); sheetConfirm(); } });
                    upd();
                    setTimeout(() => { input.focus(); input.select(); }, 200);
                },
                onConfirm: () => {
                    const target = num($('cmRvT').value);
                    if (!(target > 0)) { sheetError(t('errValue')); return false; }
                    const c = reverseCalc(target, compute());
                    if (hasDisc) {
                        if (!c.extraValid) { sheetError(t('rvExtraHigh')); return false; }
                        closeSheet(); applyExtra(target); return;
                    }
                    if (!c.valid) { sheetError(t('errReverseHigh')); return false; }
                    closeSheet(); applyReverse(target);
                }
            };
        }
        openSheet(Object.assign({
            title: t('shReverseTitle'), help: '', fields: [], body,
            onBodyClick: e => {
                const b = e.target.closest('[data-rvtab]');
                if (!b) return;
                const want = b.getAttribute('data-rvtab');
                if (want !== tab) openReverse(want);
            }
        }, cfgExtra));
    }

    // ---------- guided flow: «ماذا بعد؟» after a discount, then «إرسال النتيجة» after «انتهيت» ----------
    const guideOn = () => state.calcGuide !== false;
    const SEND_LAST_KEY = 'sales_calc_send_last_v1';
    const optBtn = (attr, key, icon, label, hint, extraCls, badge) => `<button type="button" class="cm-wa-opt cm-go-opt${extraCls ? ' ' + extraCls : ''}" ${attr}="${key}">
        <i class="${icon}"></i><span><b>${label}</b>${hint ? `<small>${hint}</small>` : ''}</span>${badge ? `<em class="wa-rec">${badge}</em>` : ''}</button>`;

    const nxKey = (key, icon, label, hint) => `<button type="button" class="cm-nx-key" data-nx="${key}"><i class="${icon}"></i><b>${label}</b><small>${hint}</small></button>`;

    // «رجوع» from «ماذا بعد؟»: undo the last discount (or the skipped one) and reopen its window
    function whatNextBack() {
        const top = flowStack[flowStack.length - 1];
        if (!top) return closeSheet();
        if (top.kind === 'disc') { flowStack.pop(); removeDiscounts(top.gid, top.ids); return goBack(() => stepDisc(top.list)); }
        if (top.kind === 'fixed') { flowStack.pop(); removeDiscounts(top.gid, top.ids); return goBack(() => stepFixed(top.value)); }
        if (top.kind === 'nodisc') { flowStack.pop(); return goBack(() => stepDisc()); }
        if (top.kind === 'product') return backToPrice();
        closeSheet();
    }

    function openWhatNext() {
        const r = compute();
        if (!(r.original > 0)) return;
        openSheet({
            title: t('nxTitle'), help: '', step: 4,
            fields: [], noPrimary: true,
            back: flowStack.length ? whatNextBack : null,
            secondary: { label: `✎ ${t('editOp')}`, onClick: () => goBack(openOperation) },
            body: `<div class="cm-nx-grid">
                ${nxKey('same', 'fa-solid fa-plus', t('nxSame'), t('nxSameHint'))}
                ${nxKey('group', 'fa-solid fa-layer-group', t('nxGroup'), t('nxGroupHint'))}
                ${nxKey('fixed', 'fa-solid fa-coins', t('nxFixed'), t('nxFixedHint'))}
                <button type="button" class="cm-nx-key cm-nx-done" data-nx="done"><span class="cm-nx-eq">=</span><b>${t('nxDone')}</b><small>${t('nxDoneHint')}</small></button>
            </div>`,
            onBodyClick: e => {
                const b = e.target.closest('[data-nx]');
                if (!b) return;
                const k = b.getAttribute('data-nx');
                closeSheet();
                if (k === 'same') skipDiscOnce = true;
                if (k === 'group') {
                    flowGroupId = null;
                    const g = currentGroup();
                    if (!groupHasProducts(g)) return;
                    state.groups.push({ id: generateId(), name: getGroupName(state.groups.length, L()), products: [], discounts: [], activePresetId: '', collapsed: false });
                    commit(t('groupAdded'));
                }
                if (k === 'done') { flowGroupId = null; setTimeout(() => playSuccess(openSend), 180); return; }
                const next = { same: stepQty, group: stepQty, fixed: stepFixed }[k];
                if (next) setTimeout(next, 260);
            }
        });
    }

    // which send options the admin shows in the detailed view (same rule as the dock)
    function dockAllowed(key) {
        const src = DOCK_SOURCE[key];
        if (!src) return true;
        const el = $(src);
        return !!el && getComputedStyle(el).display !== 'none';
    }

    // fills the client fields of the quotation / report windows after they open
    function fillClient(nameId, phoneId) {
        if (!client.name && !client.phone) return;
        setTimeout(() => {
            [[nameId, client.name], [phoneId, client.phone]].forEach(([id, v]) => {
                const el = $(id);
                if (el && v) { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); }
            });
        }, 60);
    }
    const SEND_RUN = {
        quote: () => { DOCK.quote(); fillClient('quoteCustomerName', 'quoteCustomerPhone'); },
        pdf: () => { DOCK.pdf(); fillClient('pdfCustomerName', 'pdfCustomerPhone'); },
        image: () => DOCK.image(),
        share: () => DOCK.share(),
        copy: () => DOCK.copy()
    };

    // ---------- «التقرير والتحليل التفصيلي» in calculator mode (2026-12-23) ----------
    function reportGroups() {
        // the same arithmetic as the detailed view's report: each discount step from the running price
        return (state.groups || []).map((g, gi) => {
            const items = (g.products || []).filter(p => num(p.price) > 0);
            const totalQty = items.reduce((a, p) => a + (num(p.quantity) || 0), 0);
            const original = items.reduce((a, p) => a + num(p.price) * (num(p.quantity) || 0), 0);
            let cur = original;
            const steps = original > 0 ? (g.discounts || []).map(d => {
                const start = cur;
                const pct = d.type === 'percent';
                const amount = pct ? preciseRound(start * ((Number(d.value) || 0) / 100)) : preciseRound((Number(d.value) || 0) * totalQty);
                cur = Math.max(0, preciseRound(start - amount));
                return { pct, value: Number(d.value) || 0, qty: totalQty, start, amount, end: cur };
            }) : [];
            const net = cur;
            const vat = state.applyVat ? preciseRound(net * ((Number(state.vatRate) || 0) / 100)) : 0;
            return {
                name: (g.name || '').trim() || `${t('group')} ${gi + 1}`,
                items: items.map((p, pi) => ({ name: (p.name || '').trim() || `${t('item')} ${pi + 1}`, qty: num(p.quantity) || 0, price: num(p.price), total: num(p.price) * (num(p.quantity) || 0) })),
                original, steps, net, vat, final: preciseRound(net + vat)
            };
        }).filter(g => g.items.length);
    }
    function openReport(fromSend) {
        const r = compute();
        if (!(r.original > 0)) return flash(t('errNoProducts'));
        const cur = esc(getActiveCurrency());
        const money = v => `<span class="cm-ltr">${fmt(v)}</span> <small>${cur}</small>`;
        const whole = r.original + r.vat;
        const pc = v => whole > 0 ? (v / whole) * 100 : 0;
        const segs = [
            ['net', r.net, t('rpNet')],
            ...(state.applyVat ? [['vat', r.vat, `${t('vatLine')} ${formatNumberForVatLabel(state.vatRate)}%`]] : []),
            ['saved', r.saved, t('rpSaved')]
        ];
        const bar = segs.filter(x => x[1] > 0).map(([k, v]) => `<span class="cm-rp-seg cm-rp-${k}" style="width:${pc(v).toFixed(3)}%">${pc(v) > 7 ? `<b class="cm-ltr">${pc(v).toFixed(0)}%</b>` : ''}</span>`).join('');
        const legend = segs.map(([k, v, lbl]) => `<div class="cm-rp-leg cm-rp-${k}"><span class="cm-rp-leg-l"><i></i>${lbl}</span><b>${money(v)}</b><small class="cm-ltr">${pc(v).toFixed(1)}%</small></div>`).join('');
        const kpiList = [
            ['fa-tags', t('rpOriginal'), money(r.original), ''],
            ['fa-hand-holding-dollar', t('rpSaved'), money(r.saved), 'saved'],
            ['fa-percent', t('rpEffective'), `<span class="cm-ltr">${r.savedPct.toFixed(2)}%</span>`, 'saved'],
            ...(state.applyVat ? [['fa-scale-balanced', t('beforeVat'), money(r.net), ''], ['fa-receipt', `${t('vatLine')} ${formatNumberForVatLabel(state.vatRate)}%`, money(r.vat), 'vat']] : []),
            ['fa-circle-check', t('grand'), money(r.final), 'final']
        ];
        // two per row; when the count before the final total is odd, the last of them takes the whole row
        const lastOdd = (kpiList.length - 1) % 2 === 1 ? kpiList.length - 2 : -1;
        const kpis = kpiList.map(([ic, lbl, val, k], i) => `<div class="cm-rp-kpi${k ? ' cm-rp-k-' + k : ''}${i === lastOdd ? ' cm-rp-wide' : ''}"><i class="fa-solid ${ic}"></i><span>${lbl}</span><b>${val}</b></div>`).join('');
        const arrow = L() === 'ar' ? 'fa-arrow-left' : 'fa-arrow-right';
        const groupsHtml = reportGroups().map((g, gi) => {
            const items = g.items.map(it => `<div class="cm-rp-item"><span class="cm-rp-item-n">${esc(it.name)}<small class="cm-ltr">${it.qty} × ${fmt(it.price)}</small></span><b>${money(it.total)}</b></div>`).join('');
            const flow = g.steps.length ? `<div class="cm-rp-flow">${g.steps.map((st, i) => {
                const left = g.original > 0 ? (st.end / g.original) * 100 : 0;
                const tag = st.pct ? `${formatNumberForVatLabel(st.value)}%` : `${fmt(st.value)} ${cur}${st.qty > 1 ? ` × ${st.qty}` : ''}`;
                return `<div class="cm-rp-step" style="--d:${i}">
                    <span class="cm-rp-step-n">${i + 1}</span>
                    <div class="cm-rp-step-b">
                        <div class="cm-rp-step-top"><span class="cm-rp-step-tag cm-ltr">${tag}</span><span class="cm-rp-step-amt">−<span class="cm-ltr">${fmt(st.amount)}</span></span></div>
                        <div class="cm-rp-step-line"><span class="cm-ltr">${fmt(st.start)}</span><i class="fa-solid ${arrow}"></i><b class="cm-ltr">${fmt(st.end)}</b></div>
                        <div class="cm-rp-step-bar"><span style="width:${left.toFixed(2)}%"></span></div>
                    </div>
                </div>`;
            }).join('')}</div>` : `<div class="cm-rp-none">${t('rpNoDisc')}</div>`;
            const eff = g.original > 0 ? ((g.original - g.net) / g.original) * 100 : 0;
            return `<section class="cm-rp-card cm-rp-group" style="--d:${gi}">
                <h4><span><i class="fa-solid fa-boxes-stacked"></i> ${esc(g.name)}</span><em>${g.items.length} ${t('hItems')}</em></h4>
                <div class="cm-rp-items">${items}</div>
                <div class="cm-rp-row"><span>${t('rpOriginal')}</span><b>${money(g.original)}</b></div>
                <div class="cm-rp-sub"><i class="fa-solid fa-stairs"></i> ${t('rpSteps')}${g.steps.length > 1 ? ` <em>${t('effective')} <b class="cm-ltr">${eff.toFixed(2)}%</b></em>` : ''}</div>
                ${flow}
                ${state.applyVat ? `<div class="cm-rp-row"><span>${t('beforeVat')}</span><b>${money(g.net)}</b></div><div class="cm-rp-row cm-rp-vatrow"><span>${t('vatLine')} ${formatNumberForVatLabel(state.vatRate)}%</span><b>${money(g.vat)}</b></div>` : ''}
                <div class="cm-rp-row cm-rp-final"><span>${state.applyVat ? t('rpGroupFinalVat') : t('rpGroupFinal')}</span><b>${money(g.final)}</b></div>
            </section>`;
        }).join('');
        const acts = [
            dockAllowed('copy') ? `<button type="button" data-rp="copy"><i class="fa-regular fa-copy"></i>${t('rpCopy')}</button>` : '',
            dockAllowed('pdf') ? `<button type="button" data-rp="pdf"><i class="fa-solid fa-file-pdf"></i>${t('rpPdf')}</button>` : '',
            dockAllowed('image') ? `<button type="button" data-rp="image"><i class="fa-solid fa-image"></i>${t('sdImage')}</button>` : ''
        ].filter(Boolean).join('');
        openSheet({
            title: t('rpTitle'), help: t('rpHelp'), fields: [], noPrimary: true, live: true,
            className: 'cm-sheet-report', cancelLabel: t('sdClose'),
            back: fromSend ? () => goBack(openSend) : null,
            preview: () => ({ label: t('grand'), value: fmt(r.final), cur: getActiveCurrency() }),
            body: `<div class="cm-rp">
                <section class="cm-rp-card cm-rp-struct">
                    <h4><span><i class="fa-solid fa-chart-pie"></i> ${t('rpStruct')}</span></h4>
                    <div class="cm-rp-bar">${bar}</div>
                    <div class="cm-rp-legend">${legend}</div>
                </section>
                <div class="cm-rp-kpis">${kpis}</div>
                ${groupsHtml}
                ${acts ? `<div class="cm-rp-acts">${acts}</div>` : ''}
            </div>`,
            onBodyClick: e => {
                const b = e.target.closest('[data-rp]');
                if (!b) return;
                const k = b.getAttribute('data-rp');
                if (k === 'copy') return SEND_RUN.copy();
                closeSheet(); setTimeout(k === 'image' ? () => shareImage(true) : SEND_RUN.pdf, 240);
            }
        });
    }

    // counts the hero total up from zero
    function countUp(el, to, ms) {
        const reduce = document.documentElement.hasAttribute('data-reduce-motion') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
        if (!el || reduce) { if (el) el.textContent = fmt(to); return; }
        const t0 = performance.now();
        const step = now => {
            const k = Math.min(1, (now - t0) / ms);
            const e = 1 - Math.pow(1 - k, 3);
            el.textContent = fmt(k < 1 ? to * e : to);
            if (k < 1 && el.isConnected) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }

    function openSend() {
        const r = compute();
        if (!(r.original > 0)) return flash(t('errNoProducts'));
        saveToHistory();
        const items = r.groups.reduce((s, g) => s + g.lines.filter(l => l.kind === 'product').length, 0);
        const groups = r.groups.filter(g => g.hasProducts).length;
        const cur = getActiveCurrency();
        const META = {
            share: ['fa-brands fa-whatsapp', t('sdShare'), t('sdShareHint')],
            quote: ['fa-solid fa-file-invoice-dollar', t('sdQuote'), t('sdQuoteHint')],
            image: ['fa-solid fa-image', t('sdImage'), t('sdImageHint')],
            pdf: ['fa-solid fa-file-pdf', t('sdPdf'), t('sdPdfHint')]
        };
        const avail = ['share', 'quote', 'image', 'pdf'].filter(dockAllowed);
        if (!avail.length) avail.push('image');
        const lastRaw = safeGetLocalStorage(SEND_LAST_KEY) || '';
        const hero = avail.includes(lastRaw) ? lastRaw : avail[0];
        const rest = avail.filter(k => k !== hero);
        const toLine = () => client.phone ? `${t('sdTo')} <b class="cm-ltr">${esc(client.phone)}</b>` : META[hero][2];
        const heroHtml = `<button type="button" class="cm-sd-hero cm-sd-${hero}" data-sd="${hero}" style="--i:1">
                <span class="cm-sd-hero-ic"><i class="${META[hero][0]}"></i></span>
                <span class="cm-sd-hero-txt"><em>${lastRaw === hero ? t('sdLast') : t('sdQuick')}</em><b>${META[hero][1]}</b><small id="cmSdHeroSub">${toLine()}</small></span>
                <span class="cm-sd-hero-go"><i class="fa-solid ${L() === 'ar' ? 'fa-arrow-left' : 'fa-arrow-right'}"></i></span>
            </button>`;
        const restHtml = rest.map((k, i) => `<button type="button" class="cm-sd-tile cm-sd-${k}" data-sd="${k}" style="--i:${i + 2}"><i class="${META[k][0]}"></i><b>${META[k][1]}</b></button>`).join('');
        const hasClient = !!(client.name || client.phone);
        const clientHtml = `<div class="cm-sd-client${hasClient ? ' open' : ''}" id="cmSdClient" style="--i:0">
                <button type="button" class="cm-sd-client-toggle" data-sd="client"><i class="fa-solid fa-user-plus"></i><span>${hasClient ? t('sdClient') : t('sdClientAdd')}</span><i class="fa-solid fa-chevron-down cm-sd-chev"></i></button>
                <div class="cm-sd-client-body"><div class="cm-sd-client-in">
                    <div class="cm-sd-client-row">
                        <input type="text" id="cmSdName" autocomplete="off" placeholder="${t('sdClientName')}" value="${esc(client.name)}">
                        <input type="tel" id="cmSdPhone" inputmode="tel" dir="ltr" autocomplete="off" placeholder="05xxxxxxxx" value="${esc(client.phone)}">
                    </div>
                    <small>${t('sdClientNote')}</small>
                </div></div>
            </div>`;
        const reportHtml = `<button type="button" class="cm-sd-report" data-sd="report" style="--i:${rest.length + 2}"><i class="fa-solid fa-chart-pie"></i><span><b>${t('rpTitle')}</b><small>${t('rpShort')}</small></span><i class="fa-solid ${L() === 'ar' ? 'fa-chevron-left' : 'fa-chevron-right'} cm-sd-report-go"></i></button>`;
        const utilHtml = `<div class="cm-sd-util" style="--i:${rest.length + 3}">
                ${dockAllowed('copy') ? `<button type="button" data-sd="copy"><i class="fa-regular fa-copy"></i>${t('sdCopy')}</button>` : ''}
                <button type="button" data-sd="edit"><i class="fa-solid fa-pen-to-square"></i>${t('editOp')}</button>
                <button type="button" data-sd="new"><i class="fa-solid fa-plus"></i>${t('sdNew')}</button>
            </div>`;
        const metaLine = [`<span><b class="cm-ltr">${items}</b> ${t('sdItems')}</span>`,
            groups > 1 ? `<span><b class="cm-ltr">${groups}</b> ${t('sdGroups')}</span>` : '',
            state.applyVat ? `<span>${t('sdVatIncl')} <b class="cm-ltr">${formatNumberForVatLabel(state.vatRate)}%</b></span>` : ''].filter(Boolean).join('<i class="cm-dot"></i>');
        openSheet({
            title: t('sdTitle'), help: '', fields: [], noPrimary: true, step: 5,
            className: 'cm-sheet-send', cancelLabel: t('sdClose'),
            back: guideOn() ? () => goBack(openWhatNext) : null,
            preview: () => ({ label: `<i class="fa-solid fa-circle-check"></i> ${t('sdReady')}`, html: true, value: fmt(r.final), cur }),
            liveExtra: `${r.saved > 0 ? `<div class="cm-sd-save"><i class="fa-solid fa-tags"></i> ${t('sdSavedPill')} <b class="cm-ltr">${fmt(r.saved)}</b> <span class="cm-ltr">(${r.savedPct.toFixed(1)}%)</span></div>` : ''}<div class="cm-sd-meta">${metaLine}</div>`,
            body: `${clientHtml}${heroHtml}${rest.length ? `<div class="cm-sd-or"><span>${t('sdOr')}</span></div><div class="cm-sd-tiles cm-sd-n${rest.length}">${restHtml}</div>` : ''}${reportHtml}${utilHtml}`,
            onOpen: () => {
                countUp($('cmSheetLiveValue'), r.final, 750);
                const nm = $('cmSdName'), ph = $('cmSdPhone');
                const sync = () => {
                    client.name = nm.value.trim(); client.phone = ph.value.trim();
                    const sub = $('cmSdHeroSub');
                    if (sub) sub.innerHTML = toLine();
                };
                nm.addEventListener('input', sync); ph.addEventListener('input', sync);
            },
            onBodyClick: e => {
                const b = e.target.closest('[data-sd]');
                if (!b) return;
                const k = b.getAttribute('data-sd');
                if (k === 'client') {
                    const box = $('cmSdClient');
                    box.classList.toggle('open');
                    if (box.classList.contains('open')) setTimeout(() => $('cmSdName').focus(), 120);
                    return;
                }
                if (k === 'edit') return goBack(openOperation);
                if (k === 'report') return goBack(() => openReport(true));
                if (k === 'new') {
                    closeSheet();
                    clearAll();
                    showToast(t('sdNewDone'));
                    return setTimeout(stepQty, 320);
                }
                if (k !== 'copy') safeSetLocalStorage(SEND_LAST_KEY, k);
                b.classList.add('cm-sd-pressed');
                setTimeout(() => { closeSheet(); const fn = SEND_RUN[k]; if (fn) setTimeout(fn, 240); }, 140);
            }
        });
    }

    // ---------- «العملية الحالية»: every line of the calculation, editable ----------
    function openOperation() {
        const r = compute();
        const cur = getActiveCurrency();
        const groupsHtml = r.groups.map(g => {
            const lines = g.lines.map(l => l.kind === 'product'
                ? `<button type="button" class="cm-op-line" data-op="p" data-g="${esc(l.gid)}" data-p="${esc(l.pid)}"><span class="cm-op-l"><b>${esc(l.name)}</b><small class="cm-ltr">${fmt(l.price)} × ${l.qty}</small></span><span class="cm-ltr">${fmt(l.total)}</span><i class="fa-solid fa-pen"></i></button>`
                : `<button type="button" class="cm-op-line cm-op-disc" data-op="d" data-g="${esc(l.gid)}" data-d="${esc(l.did)}"><span class="cm-op-l"><b>${esc(l.label)}</b></span><span class="cm-ltr">−${fmt(l.amount)}</span><i class="fa-solid fa-pen"></i></button>`).join('');
            return `<div class="cm-op-group">
                <div class="cm-op-ghead"><button type="button" class="cm-op-gname" data-op="rename" data-g="${esc(g.id)}">${esc(g.name)} <i class="fa-solid fa-pen"></i></button><span class="cm-ltr">${fmt(g.net)} ${esc(cur)}</span></div>
                ${lines || `<div class="cm-op-empty">${t('opEmpty')}</div>`}
                <div class="cm-op-acts">
                    <button type="button" data-op="additem" data-g="${esc(g.id)}"><i class="fa-solid fa-plus"></i> ${t('opAddItem')}</button>
                    ${g.hasProducts ? `<button type="button" data-op="adddisc" data-g="${esc(g.id)}"><i class="fa-solid fa-percent"></i> ${t('opAddDisc')}</button>` : ''}
                    ${r.groups.length > 1 ? `<button type="button" class="danger" data-op="delgroup" data-g="${esc(g.id)}"><i class="fa-solid fa-trash"></i></button>` : ''}
                </div>
            </div>`;
        }).join('');
        openSheet({
            title: t('opTitle'), help: r.original > 0 ? t('opHelp') : t('opEmpty'), fields: [],
            primary: t('opDone'),
            body: `<div class="cm-op">${groupsHtml}</div>`,
            onConfirm: () => { closeSheet(); if (guideOn() && compute().original > 0) setTimeout(openWhatNext, 260); },
            onBodyClick: e => {
                const b = e.target.closest('[data-op]');
                if (!b) return;
                const op = b.getAttribute('data-op'), gid = b.getAttribute('data-g');
                const back = () => setTimeout(openOperation, 260);
                if (op === 'p') return goBack(() => editProduct(gid, b.getAttribute('data-p'), back));
                if (op === 'd') return goBack(() => editDiscount(gid, b.getAttribute('data-d'), back));
                if (op === 'rename') return goBack(() => renameGroup(gid, back));
                if (op === 'delgroup') {
                    state.groups = state.groups.filter(x => String(x.id) !== String(gid));
                    if (String(flowGroupId) === String(gid)) flowGroupId = null;
                    commit();
                    return openOperation();
                }
                if (op === 'additem') { flowStack = []; flowGroupId = gid; skipDiscOnce = false; return goBack(stepQty); }
                if (op === 'adddisc') { flowStack = []; flowGroupId = gid; return goBack(() => stepDisc()); }
            }
        });
    }

    function editDiscount(gid, did, after) {
        const g = (state.groups || []).find(x => String(x.id) === String(gid));
        const d = g && (g.discounts || []).find(x => String(x.id) === String(did));
        if (!d) return;
        const isPct = d.type === 'percent';
        openSheet({
            title: t('shEditDiscTitle'), help: '',
            fields: [{ key: 'val', label: isPct ? t('shEditDiscPct') : `${t('shEditDiscFixed')} (${getActiveCurrency()})`, type: 'num', value: d.value, placeholder: '0' }],
            primary: t('save'),
            preview: v => {
                const val = num(v.val);
                if (!(val > 0) || (isPct && val >= 100)) return null;
                return liveTotal(previewWith(() => {
                    const gg = state.groups.find(x => String(x.id) === String(gid));
                    const dd = gg && gg.discounts.find(x => String(x.id) === String(did));
                    if (dd) dd.value = val;
                }), t('lvAfterEdit'));
            },
            secondary: { label: t('delDisc'), danger: true, onClick: () => {
                g.discounts = g.discounts.filter(x => x.id !== d.id);
                g.activePresetId = '';
                closeSheet(); commit();
                if (after) after();
            } },
            onConfirm: v => {
                const val = num(v.val);
                if (!(val > 0) || (isPct && val >= 100)) { sheetError(isPct ? t('errPctRange') : t('errValue')); return false; }
                d.value = val; g.activePresetId = '';
                lastAddedKey = 'd' + d.id;
                closeSheet(); commit();
                if (after) after();
            }
        });
    }

    function renameGroup(gid, after) {
        const g = (state.groups || []).find(x => String(x.id) === String(gid));
        if (!g) return;
        openSheet({
            title: t('opRename'), help: '', live: false,
            fields: [{ key: 'name', label: t('opRenameLabel'), type: 'text', value: g.name || '', placeholder: t('opRenameLabel') }],
            primary: t('save'),
            onConfirm: v => {
                const name = (v.name || '').trim();
                if (name) g.name = name;
                closeSheet(); commit();
                if (after) after();
            }
        });
    }

    function editProduct(gid, pid, after) {
        const g = (state.groups || []).find(x => String(x.id) === String(gid));
        const p = g && (g.products || []).find(x => String(x.id) === String(pid));
        if (!p) return;
        openSheet({
            title: t('shEditTitle'), help: '',
            preview: v => {
                const price = num(v.price), qty = num(v.qty);
                if (!(price > 0) || !(qty > 0)) return null;
                return liveTotal(previewWith(() => {
                    const gg = state.groups.find(x => String(x.id) === String(gid));
                    const pp = gg && gg.products.find(x => String(x.id) === String(pid));
                    if (pp) { pp.price = price; pp.quantity = qty; }
                }), t('lvAfterEdit'));
            },
            fields: [
                { key: 'name', label: t('shName'), type: 'text', value: p.name || '', placeholder: t('shNamePh') },
                { key: 'qty', label: t('shQty'), type: 'num', value: p.quantity, placeholder: '0' },
                { key: 'price', label: t('shPrice'), type: 'num', value: p.price, placeholder: '0' }
            ],
            primary: t('save'),
            secondary: {
                label: t('del'), danger: true,
                onClick: () => {
                    g.products = g.products.filter(x => x.id !== p.id);
                    if (!groupHasProducts(g)) g.discounts = [];
                    closeSheet();
                    commit();
                    if (after) after();
                }
            },
            onConfirm: v => {
                const price = num(v.price), qty = num(v.qty);
                if (!(price > 0) || !(qty > 0)) { sheetError(t('errValue')); return false; }
                p.name = (v.name || '').trim(); p.price = price; p.quantity = qty;
                lastAddedKey = 'p' + p.id;
                if (after) { closeSheet(); commit(); after(); return; }
                commit();
            }
        });
    }

    // ---------- dock actions ----------
    function clickExisting(id) {
        if (!(compute().original > 0)) return flash(t('errNoProducts'));
        const btn = $(id);
        if (btn) btn.click();
    }

    // the receipt text, greeting the client by name when it is known
    function waMessage() {
        const hello = client.name ? `${t('sdHello')} ${client.name}${L() === 'ar' ? '،' : ','}\n\n` : '';
        return hello + receiptText();
    }

    function receiptText() {
        const r = compute();
        const cur = getTextCurrency();
        const out = [`🧾 ${t('receiptOf')}`, '━━━━━━━━━━━━━━'];
        r.groups.forEach(g => {
            if (!g.lines.length) return;
            if (r.groups.length > 1) out.push(`▸ ${g.name}`);
            g.lines.forEach(l => {
                if (l.kind === 'product') out.push(`${l.name}: ${fmt(l.price)} × ${l.qty} = ${fmt(l.total)} ${cur}`);
                else out.push(`${l.label}: −${fmt(l.amount)} ${cur}`);
            });
            if (g.showEffective) out.push(`${t('effective')}: ${g.effective.toFixed(2)}%`);
            out.push(`${t('subtotal')}: ${fmt(g.net)} ${cur}`, '');
        });
        if (state.applyVat) {
            out.push(`${t('beforeVat')}: ${fmt(r.net)} ${cur}`);
            out.push(`${t('vatLine')} ${formatNumberForVatLabel(state.vatRate)}%: ${fmt(r.vat)} ${cur}`);
        }
        if (r.saved > 0) out.push(`${t('saved')}: ${fmt(r.saved)} ${cur} (${r.savedPct.toFixed(2)}%)`);
        out.push('━━━━━━━━━━━━━━', `${t('grand')}: ${fmt(r.final)} ${cur}`, '', issuedLine());
        return out.join('\n');
    }

    function copyReceipt() {
        if (!(compute().original > 0)) return flash(t('errNoProducts'));
        const text = receiptText();
        const done = () => showToast(t('copied'));
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
        else fallbackCopy(text, done);
    }
    function fallbackCopy(text, done) {
        const ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (e) { /* ignore */ }
        ta.remove();
    }

    // WhatsApp: choose PDF file (phones), PDF link (computers) or text only
    function shareText() {
        if (!(compute().original > 0)) return flash(t('errNoProducts'));
        const mobile = window.ShareTools.isMobile();
        const opt = (key, icon, label, hint, rec) => `<button type="button" class="cm-wa-opt${rec ? ' wa-recommended' : ''}" data-wa="${key}">
            <i class="${icon}"></i><span><b>${label}</b><small>${hint}</small></span>${rec ? `<em class="wa-rec">${t('forDevice')}</em>` : ''}</button>`;
        const makePdf = async () => window.ShareTools.canvasesToPdf(window.ShareTools.splitToPages(await drawReceipt()));
        openSheet({
            title: t('waTitle'), help: t('waHelp'), fields: [], noPrimary: true,
            body: `<div class="cm-wa-opts">${opt('file', 'fa-solid fa-mobile-screen-button', t('waFile'), t('waFileHint'), mobile)}${opt('link', 'fa-solid fa-desktop', t('waLinkBtn'), t('waLinkHint'), !mobile)}${opt('text', 'fa-brands fa-whatsapp', t('waText'), t('waTextHint'), false)}</div>`,
            onBodyClick: e => {
                const b = e.target.closest('[data-wa]');
                if (!b) return;
                const how = b.getAttribute('data-wa');
                const name = `receipt-${window.ShareTools.stamp()}.pdf`;
                const msg = waMessage();
                if (how === 'link') window.ShareTools.sendPdfToWhatsApp({ makePdf, name, message: msg, phone: client.phone });
                else if (how === 'file') window.ShareTools.sharePdfFile({ makePdf, name, message: msg });
                else {
                    if (typeof triggerUsageStats === 'function') triggerUsageStats();
                    const ph = window.ShareTools.normalizePhone(client.phone);
                    window.open('https://api.whatsapp.com/send?' + (ph ? `phone=${ph}&` : '') + 'text=' + encodeURIComponent(msg), '_blank', 'noopener');
                }
                closeSheet();
            }
        });
    }

    // the program logo as a stamp sitting on the orange line under an image's header
    let logoImgP = null;
    function loadLogoImg() {
        if (!logoImgP) logoImgP = new Promise(res => {
            const im = new Image();
            im.onload = () => res(im);
            im.onerror = () => res(null);
            im.src = 'logo.svg';
        });
        return logoImgP;
    }
    function drawStamp(ctx, img, cx, cy, size, ring) {
        if (!img) return;
        const r = size * 0.28, x = cx - size / 2, y = cy - size / 2, pad = 5;
        const rr = (X, Y, w, h, rad) => { ctx.beginPath(); ctx.moveTo(X + rad, Y); ctx.arcTo(X + w, Y, X + w, Y + h, rad); ctx.arcTo(X + w, Y + h, X, Y + h, rad); ctx.arcTo(X, Y + h, X, Y, rad); ctx.arcTo(X, Y, X + w, Y, rad); ctx.closePath(); };
        ctx.save();
        ctx.shadowColor = 'rgba(0,0,0,0.28)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 4;
        ctx.fillStyle = ring; rr(x - pad, y - pad, size + pad * 2, size + pad * 2, r + pad); ctx.fill();
        ctx.restore();
        ctx.save(); rr(x, y, size, size, r); ctx.clip(); ctx.drawImage(img, x, y, size, size); ctx.restore();
    }

    // ---------- receipt image (drawn on a canvas, branded) ----------
    async function drawReceipt() {
        const r = compute();
        const cur = getActiveCurrency();
        const rtl = L() === 'ar';
        const primary = (getComputedStyle(document.body).getPropertyValue('--primary') || '').trim() || '#d4af37';
        const W = 720, S = 2, PAD = 44;
        const font = (w, s) => `${w} ${s}px 'IBM Plex Sans Arabic', 'Tajawal', sans-serif`;
        try { await loadRiyalSign(); await document.fonts.ready; } catch (e) { /* ignore */ }

        const rows = [];
        const multi = r.groups.length > 1;
        r.groups.forEach(g => {
            if (!g.lines.length) return;
            if (multi) rows.push({ type: 'group', text: g.name, h: 44 });
            g.lines.forEach(l => {
                if (l.kind === 'product') rows.push({ type: 'product', name: l.name, meta: `${fmt(l.price)} × ${l.qty}`, val: fmt(l.total), h: 62 });
                else rows.push({ type: 'disc', name: l.label, val: '−' + fmt(l.amount), h: 42 });
            });
            if (g.showEffective) rows.push({ type: 'eff', text: `${t('effective')} ${g.effective.toFixed(2)}%`, h: 34 });
            rows.push({ type: 'sub', name: multi ? g.name : t('subtotal'), val: fmt(g.net), h: 50 });
        });
        const HEADER = 140, LOGO_GAP = 22;
        const logo = await loadLogoImg();
        const smallCount = (state.applyVat ? 2 : 0) + (r.saved > 0 ? 1 : 0);
        const H = HEADER + LOGO_GAP + 24 + rows.reduce((s, x) => s + x.h, 0) + 24 + smallCount * 32 + 14 + 76 + 90;

        const c = document.createElement('canvas');
        c.width = W * S; c.height = H * S;
        const ctx = c.getContext('2d');
        ctx.scale(S, S);
        ctx.direction = rtl ? 'rtl' : 'ltr';
        ctx.textBaseline = 'middle';
        const startX = rtl ? W - PAD : PAD, endX = rtl ? PAD : W - PAD;
        const alignStart = rtl ? 'right' : 'left', alignEnd = rtl ? 'left' : 'right';
        const numText = (txt, x, y, align) => { ctx.save(); ctx.direction = 'ltr'; ctx.textAlign = align; ctx.fillText(txt, x, y); ctx.restore(); };
        const rule = (yy, dashed, color, width = 1) => {
            ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width;
            if (dashed) ctx.setLineDash([6, 5]);
            ctx.beginPath(); ctx.moveTo(PAD, yy); ctx.lineTo(W - PAD, yy); ctx.stroke(); ctx.restore();
        };

        ctx.fillStyle = '#fffdf7';
        ctx.fillRect(0, 0, W, H);
        const grad = ctx.createLinearGradient(0, 0, W, HEADER);
        grad.addColorStop(0, '#111318'); grad.addColorStop(1, '#24272e');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, HEADER);
        ctx.fillStyle = primary;
        ctx.fillRect(0, HEADER - 6, W, 6);
        ctx.fillStyle = primary;
        ctx.font = font(800, 34);
        ctx.textAlign = alignStart;
        ctx.fillText(t('receiptOf'), startX, 54);
        ctx.fillStyle = 'rgba(255,255,255,0.72)';
        ctx.font = font(500, 18);
        const now = new Date();
        const p2 = n => String(n).padStart(2, '0');
        const dateStr = `${now.getFullYear()}/${p2(now.getMonth() + 1)}/${p2(now.getDate())}  ${p2(now.getHours())}:${p2(now.getMinutes())}`;
        numText(dateStr, startX, 96, alignStart);
        drawStamp(ctx, logo, W / 2, HEADER - 3, 58, '#fffdf7');

        let y = HEADER + LOGO_GAP + 24;
        rows.forEach(row => {
            const mid = y + row.h / 2;
            if (row.type === 'group') {
                ctx.fillStyle = '#a16207'; ctx.font = font(800, 17); ctx.textAlign = 'center';
                ctx.fillText(row.text, W / 2, mid);
            } else if (row.type === 'product') {
                ctx.fillStyle = '#1f2937'; ctx.font = font(700, 21); ctx.textAlign = alignStart;
                ctx.fillText(row.name, startX, mid - 10);
                ctx.fillStyle = '#9ca3af'; ctx.font = font(500, 16);
                numText(row.meta, startX, mid + 15, alignStart);
                ctx.fillStyle = '#111827'; ctx.font = font(700, 21);
                numText(row.val, endX, mid - 10, alignEnd);
                rule(y + row.h, true, '#ebe6da');
            } else if (row.type === 'disc') {
                ctx.fillStyle = '#be123c'; ctx.font = font(600, 19); ctx.textAlign = alignStart;
                ctx.fillText(row.name, startX, mid);
                numText(row.val, endX, mid, alignEnd);
                rule(y + row.h, true, '#ebe6da');
            } else if (row.type === 'eff') {
                ctx.fillStyle = '#047857'; ctx.font = font(700, 16); ctx.textAlign = alignStart;
                ctx.fillText(row.text, startX, mid);
            } else if (row.type === 'sub') {
                rule(y + 4, true, '#cfc7b4');
                ctx.fillStyle = '#111827'; ctx.font = font(800, 21); ctx.textAlign = alignStart;
                ctx.fillText(row.name, startX, mid + 2);
                numText(row.val, endX, mid + 2, alignEnd);
            }
            y += row.h;
        });

        y += 12; rule(y, false, '#cfc7b4', 3); y += 12;
        const small = (label, val) => {
            ctx.fillStyle = '#6b7280'; ctx.font = font(500, 18); ctx.textAlign = alignStart;
            ctx.fillText(label, startX, y + 16);
            numText(val, endX, y + 16, alignEnd);
            y += 32;
        };
        if (state.applyVat) {
            small(t('beforeVat'), fmt(r.net));
            small(`${t('vatLine')} ${formatNumberForVatLabel(state.vatRate)}%`, fmt(r.vat));
        }
        if (r.saved > 0) small(t('saved'), `${fmt(r.saved)} (${r.savedPct.toFixed(2)}%)`);

        y += 14;
        const bx = PAD, bw = W - PAD * 2, bh = 76;
        ctx.fillStyle = '#111318';
        if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(bx, y, bw, bh, 16); ctx.fill(); } else ctx.fillRect(bx, y, bw, bh);
        ctx.fillStyle = '#ffffff'; ctx.font = font(800, 24); ctx.textAlign = alignStart;
        ctx.fillText(t('grand'), rtl ? bx + bw - 24 : bx + 24, y + bh / 2);
        ctx.fillStyle = primary; ctx.font = font(800, 32);
        numText(`${fmt(r.final)} ${cur}`, rtl ? bx + 24 : bx + bw - 24, y + bh / 2, alignEnd);

        ctx.fillStyle = '#9ca3af'; ctx.font = font(600, 15); ctx.textAlign = 'center';
        ctx.fillText(issuedLine(), W / 2, H - 38);
        return c;
    }

    // the detailed receipt image (from «التقرير والتحليل التفصيلي» only, 2026-12-24):
    // every group with its items, each discount step from → to, the group's totals, and the deal structure
    async function drawDetailedReceipt() {
        const r = compute();
        const groups = reportGroups();
        const cur = getActiveCurrency();
        const rtl = L() === 'ar';
        const primary = (getComputedStyle(document.body).getPropertyValue('--primary') || '').trim() || '#d4af37';
        const W = 760, S = 2, PAD = 44;
        const font = (w, s) => `${w} ${s}px 'IBM Plex Sans Arabic', 'Tajawal', sans-serif`;
        try { await loadRiyalSign(); await document.fonts.ready; } catch (e) { /* ignore */ }
        const vatLbl = `${t('vatLine')} ${formatNumberForVatLabel(state.vatRate)}%`;

        const rows = [];
        rows.push({ type: 'struct', h: 128 });
        groups.forEach(g => {
            rows.push({ type: 'ghead', text: g.name, badge: `${g.items.length} ${t('hItems')}`, h: 58 });
            g.items.forEach(it => rows.push({ type: 'product', name: it.name, meta: `${fmt(it.price)} × ${it.qty}`, val: fmt(it.total), h: 60 }));
            rows.push({ type: 'gline', name: t('rpOriginal'), val: fmt(g.original), bold: true, h: 40 });
            if (g.steps.length) {
                rows.push({ type: 'cap', text: t('rpSteps'), h: 34 });
                g.steps.forEach((st, i) => rows.push({
                    type: 'step', n: i + 1,
                    tag: st.pct ? `${formatNumberForVatLabel(st.value)}%` : `${fmt(st.value)}${st.qty > 1 ? ' × ' + st.qty : ''}`,
                    from: fmt(st.start), to: fmt(st.end), amt: '−' + fmt(st.amount),
                    left: g.original > 0 ? st.end / g.original : 0, h: 70
                }));
                if (g.steps.length > 1) rows.push({ type: 'eff', text: `${t('effective')} ${(g.original > 0 ? ((g.original - g.net) / g.original) * 100 : 0).toFixed(2)}%`, h: 32 });
            }
            if (state.applyVat) {
                rows.push({ type: 'gline', name: t('beforeVat'), val: fmt(g.net), h: 36 });
                rows.push({ type: 'gline', name: vatLbl, val: fmt(g.vat), h: 36 });
            }
            rows.push({ type: 'gfinal', name: state.applyVat ? t('rpGroupFinalVat') : t('rpGroupFinal'), val: fmt(g.final), h: 62 });
            rows.push({ type: 'gap', h: 18 });
        });
        const HEADER = 150, LOGO_GAP = 22;
        const logo = await loadLogoImg();
        const smallCount = 2 + (state.applyVat ? 2 : 0) + (r.saved > 0 ? 1 : 0);
        const H = HEADER + LOGO_GAP + 20 + rows.reduce((a, x) => a + x.h, 0) + 16 + smallCount * 34 + 14 + 80 + 90;

        const c = document.createElement('canvas');
        c.width = W * S; c.height = H * S;
        const ctx = c.getContext('2d');
        ctx.scale(S, S);
        ctx.direction = rtl ? 'rtl' : 'ltr';
        ctx.textBaseline = 'middle';
        const startX = rtl ? W - PAD : PAD, endX = rtl ? PAD : W - PAD;
        const alignStart = rtl ? 'right' : 'left', alignEnd = rtl ? 'left' : 'right';
        const numText = (txt, x, y, align) => { ctx.save(); ctx.direction = 'ltr'; ctx.textAlign = align; ctx.fillText(txt, x, y); ctx.restore(); };
        const rule = (yy, dashed, color, width = 1) => {
            ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = width;
            if (dashed) ctx.setLineDash([6, 5]);
            ctx.beginPath(); ctx.moveTo(PAD, yy); ctx.lineTo(W - PAD, yy); ctx.stroke(); ctx.restore();
        };
        const rr = (x, y, w, h, rad, fill) => {
            ctx.fillStyle = fill;
            if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(x, y, w, h, rad); ctx.fill(); } else ctx.fillRect(x, y, w, h);
        };
        // x from the reading start: in Arabic the start is the right side
        const sx = d => rtl ? W - PAD - d : PAD + d;

        ctx.fillStyle = '#fffdf7';
        ctx.fillRect(0, 0, W, H);
        const grad = ctx.createLinearGradient(0, 0, W, HEADER);
        grad.addColorStop(0, '#111318'); grad.addColorStop(1, '#24272e');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, HEADER);
        ctx.fillStyle = primary;
        ctx.fillRect(0, HEADER - 6, W, 6);
        ctx.fillStyle = primary; ctx.font = font(800, 34); ctx.textAlign = alignStart;
        ctx.fillText(t('receiptDetailed'), startX, 52);
        ctx.fillStyle = 'rgba(255,255,255,0.72)'; ctx.font = font(500, 17);
        ctx.fillText(t('rpShort'), startX, 90);
        const now = new Date();
        const p2 = n => String(n).padStart(2, '0');
        numText(`${now.getFullYear()}/${p2(now.getMonth() + 1)}/${p2(now.getDate())}  ${p2(now.getHours())}:${p2(now.getMinutes())}`, startX, 118, alignStart);
        drawStamp(ctx, logo, W / 2, HEADER - 3, 58, '#fffdf7');

        let y = HEADER + LOGO_GAP + 20;
        rows.forEach(row => {
            const mid = y + row.h / 2;
            if (row.type === 'struct') {
                // deal structure: net · VAT · saved, as parts of (original + VAT)
                const whole = r.original + r.vat;
                const segs = [['#10b981', r.net, t('rpNet')], ...(state.applyVat ? [['#f59e0b', r.vat, vatLbl]] : []), ['#dc2626', r.saved, t('rpSaved')]];
                ctx.fillStyle = '#111827'; ctx.font = font(800, 19); ctx.textAlign = alignStart;
                ctx.fillText(t('rpStruct'), startX, y + 14);
                const bx = PAD, bw = W - PAD * 2, by = y + 34, bh = 26;
                ctx.save();
                if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 13); ctx.clip(); }
                ctx.fillStyle = '#ece7db'; ctx.fillRect(bx, by, bw, bh);
                let x = rtl ? bx + bw : bx;     // Arabic: the bar starts from the right, like the legend under it
                segs.forEach(([col, v]) => {
                    const w = whole > 0 ? bw * (v / whole) : 0;
                    if (w <= 0) return;
                    const x0 = rtl ? x - w : x;
                    ctx.fillStyle = col; ctx.fillRect(x0, by, w, bh);
                    if (w > 46) { ctx.fillStyle = '#fff'; ctx.font = font(800, 14); numText(`${((v / whole) * 100).toFixed(0)}%`, x0 + w / 2, by + bh / 2, 'center'); }
                    x = rtl ? x - w : x + w;
                });
                ctx.restore();
                const colW = bw / segs.length;
                segs.forEach(([col, v, lbl], i) => {
                    const cx = rtl ? bx + bw - colW * i - colW / 2 : bx + colW * i + colW / 2;
                    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(cx, by + bh + 22, 5, 0, Math.PI * 2); ctx.fill();
                    ctx.fillStyle = '#6b7280'; ctx.font = font(700, 14); ctx.textAlign = 'center';
                    ctx.fillText(lbl, cx, by + bh + 40);
                    ctx.fillStyle = '#111827'; ctx.font = font(800, 16);
                    numText(`${fmt(v)}  (${whole > 0 ? ((v / whole) * 100).toFixed(1) : '0.0'}%)`, cx, by + bh + 62, 'center');
                });
            } else if (row.type === 'ghead') {
                rr(PAD, y + 8, W - PAD * 2, row.h - 14, 12, '#111318');
                ctx.fillStyle = primary; ctx.font = font(800, 19); ctx.textAlign = alignStart;
                ctx.fillText(row.text, sx(18), mid + 1);
                ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.font = font(700, 14); ctx.textAlign = alignEnd;
                ctx.fillText(row.badge, rtl ? PAD + 18 : W - PAD - 18, mid + 1);
            } else if (row.type === 'product') {
                ctx.fillStyle = '#1f2937'; ctx.font = font(700, 20); ctx.textAlign = alignStart;
                ctx.fillText(row.name, startX, mid - 10);
                ctx.fillStyle = '#9ca3af'; ctx.font = font(500, 15);
                numText(row.meta, startX, mid + 14, alignStart);
                ctx.fillStyle = '#111827'; ctx.font = font(700, 20);
                numText(row.val, endX, mid - 10, alignEnd);
                rule(y + row.h, true, '#ebe6da');
            } else if (row.type === 'gline') {
                ctx.fillStyle = row.bold ? '#111827' : '#4b5563'; ctx.font = font(row.bold ? 800 : 600, row.bold ? 18 : 17); ctx.textAlign = alignStart;
                ctx.fillText(row.name, startX, mid);
                numText(row.val, endX, mid, alignEnd);
            } else if (row.type === 'cap') {
                ctx.fillStyle = '#9a3412'; ctx.font = font(800, 15); ctx.textAlign = alignStart;
                ctx.fillText(row.text, startX, mid + 2);
            } else if (row.type === 'step') {
                rr(PAD, y + 4, W - PAD * 2, row.h - 8, 12, '#f4f0e6');
                // number badge
                const nx = sx(22);
                ctx.fillStyle = '#dc2626'; ctx.beginPath(); ctx.arc(nx, y + 24, 12, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#fff'; ctx.font = font(800, 13); numText(String(row.n), nx, y + 24, 'center');
                // rate tag
                ctx.font = font(800, 15);
                const tw = ctx.measureText(row.tag).width + 18;
                const tagX = rtl ? nx - 22 - tw : nx + 22;
                rr(tagX, y + 13, tw, 24, 7, '#10b981');
                ctx.fillStyle = '#fff'; numText(row.tag, tagX + tw / 2, y + 25, 'center');
                // amount at the other end
                ctx.fillStyle = '#dc2626'; ctx.font = font(800, 17);
                numText(row.amt, rtl ? PAD + 16 : W - PAD - 16, y + 25, alignEnd);
                // from → to
                ctx.font = font(600, 15); ctx.fillStyle = '#6b7280';
                const arrow = rtl ? '←' : '→';
                const flow = rtl ? `${row.to}  ${arrow}  ${row.from}` : `${row.from}  ${arrow}  ${row.to}`;
                numText(flow, rtl ? W - PAD - 16 : PAD + 16, y + 50, alignStart);
                // what is left of the price
                const lw = 150, lx = rtl ? PAD + 16 : W - PAD - 16 - lw, ly = y + 47;
                rr(lx, ly, lw, 6, 3, '#f3c9c9');
                rr(rtl ? lx + lw - lw * row.left : lx, ly, lw * row.left, 6, 3, '#10b981');
            } else if (row.type === 'eff') {
                ctx.fillStyle = '#047857'; ctx.font = font(700, 15); ctx.textAlign = alignStart;
                ctx.fillText(row.text, startX, mid);
            } else if (row.type === 'gfinal') {
                rr(PAD, y + 8, W - PAD * 2, row.h - 14, 12, '#e7f7ef');
                ctx.fillStyle = '#065f46'; ctx.font = font(800, 18); ctx.textAlign = alignStart;
                ctx.fillText(row.name, sx(18), mid + 1);
                ctx.fillStyle = '#059669'; ctx.font = font(800, 22);
                numText(row.val, rtl ? PAD + 18 : W - PAD - 18, mid + 1, alignEnd);
            }
            y += row.h;
        });

        y += 4; rule(y, false, '#cfc7b4', 3); y += 12;
        const small = (label, val, color) => {
            ctx.fillStyle = '#6b7280'; ctx.font = font(600, 17); ctx.textAlign = alignStart;
            ctx.fillText(label, startX, y + 17);
            ctx.fillStyle = color || '#111827'; ctx.font = font(700, 17);
            numText(val, endX, y + 17, alignEnd);
            y += 34;
        };
        small(t('rpOriginal'), fmt(r.original));
        if (r.saved > 0) small(t('rpSaved'), `−${fmt(r.saved)}`, '#dc2626');
        small(t('rpEffective'), `${r.savedPct.toFixed(2)}%`, '#dc2626');
        if (state.applyVat) {
            small(t('beforeVat'), fmt(r.net));
            small(vatLbl, fmt(r.vat), '#b45309');
        }
        y += 14;
        const bx = PAD, bw = W - PAD * 2, bh = 80;
        rr(bx, y, bw, bh, 16, '#111318');
        ctx.fillStyle = '#ffffff'; ctx.font = font(800, 24); ctx.textAlign = alignStart;
        ctx.fillText(t('grand'), rtl ? bx + bw - 24 : bx + 24, y + bh / 2);
        ctx.fillStyle = primary; ctx.font = font(800, 32);
        numText(`${fmt(r.final)} ${cur}`, rtl ? bx + 24 : bx + bw - 24, y + bh / 2, alignEnd);

        ctx.fillStyle = '#9ca3af'; ctx.font = font(600, 15); ctx.textAlign = 'center';
        ctx.fillText(issuedLine(), W / 2, H - 38);
        return c;
    }

    async function shareImage(detailed) {
        if (!(compute().original > 0)) return flash(t('errNoProducts'));
        detailed = detailed === true;
        const canvas = detailed ? await drawDetailedReceipt() : await drawReceipt();
        const blob = await new Promise(res => canvas.toBlob(res, 'image/png'));
        if (!blob) return;
        const stamp = new Date().toISOString().slice(0, 16).replace(/[-T:]/g, '');
        const fileName = `${detailed ? 'receipt-detailed' : 'receipt'}-${stamp}.png`;
        if (!window.ShareTools.isMobile()) return window.ShareTools.shareImageDesktop(blob, fileName);
        if (typeof triggerUsageStats === 'function') triggerUsageStats();
        try {
            const file = new File([blob], fileName, { type: 'image/png' });
            if (navigator.canShare && navigator.canShare({ files: [file] })) {
                await navigator.share({ files: [file], title: appName() });
                showToast(t('imageShared'));
                return;
            }
        } catch (e) {
            if (e && e.name === 'AbortError') return;
        }
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = fileName;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        showToast(t('imageSaved'));
    }

    // ---------- snapshots: history (automatic) and compare (named offers) ----------
    const HISTORY_KEY = 'sales_calc_history_v1';
    const COMPARE_KEY = 'sales_calc_compare_v1';
    const readList = key => { try { const v = JSON.parse(safeGetLocalStorage(key) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; } };
    const writeList = (key, list) => safeSetLocalStorage(key, JSON.stringify(list));
    const cloneGroups = () => JSON.parse(JSON.stringify(state.groups || []));

    function snapshot(name) {
        const r = compute();
        const names = r.groups.flatMap(g => g.lines.filter(l => l.kind === 'product').map(l => l.name));
        return {
            id: generateId(), at: Date.now(), name: name || '',
            groups: cloneGroups(), applyVat: !!state.applyVat, vatRate: state.vatRate,
            currency: getActiveCurrency(),
            items: names.length, label: names.slice(0, 3).join('، ') + (names.length > 3 ? '…' : ''),
            original: r.original, final: r.final, saved: r.saved, savedPct: r.savedPct
        };
    }
    const signature = groups => JSON.stringify((groups || []).map(g => [(g.products || []).filter(p => num(p.price) > 0).map(p => [p.name, num(p.price), num(p.quantity)]), (g.discounts || []).map(d => [d.type, Number(d.value)])]));

    // the user can switch the history off on their own device (2026-12-23)
    const HISTORY_ON_KEY = 'sales_calc_history_on_v1';
    const HISTORY_HINT_KEY = 'sales_calc_history_hint_v1';
    const historyAllowed = () => state.calcHistory !== false;                 // the admin's switch
    const historyOn = () => historyAllowed() && safeGetLocalStorage(HISTORY_ON_KEY) !== '0';
    function setHistoryOn(on, wipe) {
        safeSetLocalStorage(HISTORY_ON_KEY, on ? '1' : '0');
        if (!on && wipe) writeList(HISTORY_KEY, []);
        render();
    }

    function saveToHistory() {
        if (!historyOn() || !(compute().original > 0)) return;
        const list = readList(HISTORY_KEY);
        const snap = snapshot();
        const sig = signature(snap.groups);
        const existing = list.findIndex(h => signature(h.groups) === sig);
        if (existing >= 0) list.splice(existing, 1);
        list.unshift(snap);
        writeList(HISTORY_KEY, list.slice(0, 10));
        // the first time something is kept, say so once, and where to switch it off
        if (safeGetLocalStorage(HISTORY_HINT_KEY) !== '1') {
            safeSetLocalStorage(HISTORY_HINT_KEY, '1');
            setTimeout(() => showToast(t('hFirstSaved')), 2800);
        }
    }

    function restoreSnapshot(s) {
        saveToHistory();
        state.groups = JSON.parse(JSON.stringify(s.groups));
        state.applyVat = !!s.applyVat;
        if (s.vatRate !== undefined) state.vatRate = s.vatRate;
        if (typeof applyVatCheckbox !== 'undefined' && applyVatCheckbox) applyVatCheckbox.checked = state.applyVat;
        buffer = ''; pendingPrice = null; pendingQty = null; pendingName = null; pendingSug = null;
        commit();
    }

    const timeLabel = ms => {
        const d = new Date(ms), p2 = n => String(n).padStart(2, '0');
        return `${d.getFullYear()}/${p2(d.getMonth() + 1)}/${p2(d.getDate())} ${p2(d.getHours())}:${p2(d.getMinutes())}`;
    };

    function historySwitchHtml(on) {
        return `<div class="cm-hist-switch${on ? ' on' : ''}">
            <span class="cm-hist-switch-ic"><i class="fa-solid ${on ? 'fa-clock-rotate-left' : 'fa-eye-slash'}"></i></span>
            <span class="cm-hist-switch-txt"><b>${on ? t('hOnTitle') : t('hOffTitle')}</b><small>${on ? t('hOnSub') : t('hOffSub')}</small></span>
            <button type="button" class="cm-switch${on ? ' on' : ''}" role="switch" aria-checked="${on}" data-hist-toggle aria-label="${esc(t('hSwitch'))}"><span></span></button>
        </div>`;
    }
    function openHistoryOffAsk(count) {
        // switching off with saved calculations: delete them, or keep them hidden
        openSheet({
            title: t('hOffAskTitle'), help: t('hOffAskHelp').replace('{n}', count), fields: [], live: false,
            body: `<div class="cm-hist-ask">
                <button type="button" class="cm-hist-ask-btn danger" data-ask="wipe"><i class="fa-solid fa-trash-can"></i><span><b>${t('hOffWipe')}</b><small>${t('hOffWipeSub')}</small></span></button>
                <button type="button" class="cm-hist-ask-btn" data-ask="keep"><i class="fa-solid fa-box-archive"></i><span><b>${t('hOffKeep')}</b><small>${t('hOffKeepSub')}</small></span></button>
            </div>`,
            noPrimary: true, back: () => goBack(openHistory),
            onBodyClick: e => {
                const b = e.target.closest('[data-ask]');
                if (!b) return;
                const wipe = b.getAttribute('data-ask') === 'wipe';
                setHistoryOn(false, wipe);
                closeSheet();
                showToast(wipe ? t('hOffWiped') : t('hOffKept'));
            }
        });
    }

    function openHistory() {
        const on = historyOn();
        const list = readList(HISTORY_KEY);
        const rows = list.length ? `<div class="cm-hist">${list.map((h, i) => `
            <div class="cm-hist-row">
                <button type="button" class="cm-hist-open" data-open="${i}">
                    <span class="cm-hist-main"><b>${esc(h.label || '—')}</b><span class="cm-hist-total">${fmt(h.final)} <small>${esc(h.currency || '')}</small></span></span>
                    <span class="cm-hist-meta"><span class="cm-ltr">${timeLabel(h.at)}</span> · ${h.items} ${t('hItems')}${h.saved > 0 ? ` · ${t('saved')} ${h.savedPct.toFixed(1)}%` : ''}</span>
                </button>
                <button type="button" class="cm-hist-del" data-del="${i}" aria-label="delete"><i class="fa-solid fa-trash-can"></i></button>
            </div>`).join('')}</div>` : `<div class="cm-sheet-empty cm-pad">${on ? t('hEmpty') : t('hOffEmpty')}</div>`;
        const body = historySwitchHtml(on) + rows;
        openSheet({
            title: t('hTitle'), help: on ? t('hHelp') : t('hOffHelp'), fields: [], body, noPrimary: true, live: false,
            secondary: list.length ? { label: t('hClear'), danger: true, onClick: () => { writeList(HISTORY_KEY, []); closeSheet(); } } : null,
            onBodyClick: e => {
                if (e.target.closest('[data-hist-toggle]')) {
                    if (on) {
                        const n = readList(HISTORY_KEY).length;
                        if (n) { closeSheet(); setTimeout(() => openHistoryOffAsk(n), 240); }
                        else { setHistoryOn(false, false); openHistory(); showToast(t('hOffKept0')); }
                    } else { setHistoryOn(true); openHistory(); showToast(t('hOnToast')); }
                    return;
                }
                const o = e.target.closest('[data-open]'), d = e.target.closest('[data-del]');
                const items = readList(HISTORY_KEY);
                if (o) { const s = items[Number(o.getAttribute('data-open'))]; closeSheet(); if (s) { restoreSnapshot(s); showToast(t('hRestored')); } }
                else if (d) { items.splice(Number(d.getAttribute('data-del')), 1); writeList(HISTORY_KEY, items); openHistory(); }
            }
        });
    }

    function compareBody(list) {
        if (!list.length) return `<div class="cm-sheet-empty cm-pad">${t('cEmpty')}</div>`;
        const best = Math.min(...list.map(o => o.final));
        return `<div class="cm-cmp">${list.map((o, i) => {
            const isBest = list.length > 1 && o.final === best;
            const diff = o.final - best;
            return `<div class="cm-cmp-card${isBest ? ' best' : ''}">
                ${isBest ? `<span class="cm-cmp-badge"><i class="fa-solid fa-crown"></i> ${t('cBest')}</span>` : ''}
                <div class="cm-cmp-name">${esc(o.name)}</div>
                <div class="cm-cmp-items">${esc(o.label || '')}</div>
                <div class="cm-cmp-line"><span>${t('cOrig')}</span><span class="cm-ltr">${fmt(o.original)}</span></div>
                <div class="cm-cmp-line"><span>${t('cDisc')}</span><span class="cm-ltr">${o.savedPct.toFixed(2)}%</span></div>
                <div class="cm-cmp-total cm-ltr">${fmt(o.final)} <small>${esc(o.currency || '')}</small></div>
                <div class="cm-cmp-diff">${list.length > 1 && !isBest ? `${t('cMore')} <b class="cm-ltr">${fmt(diff)}</b>` : '&nbsp;'}</div>
                <div class="cm-cmp-actions">
                    <button type="button" data-copen="${i}">${t('cOpen')}</button>
                    <button type="button" class="danger" data-cdel="${i}">${t('cRemove')}</button>
                </div>
            </div>`;
        }).join('')}</div>${list.length > 1 ? `<button type="button" class="cm-cmp-share" data-cshare="1"><i class="fa-brands fa-whatsapp"></i> ${t('cShare')}</button>` : ''}`;
    }

    function compareText(list) {
        const best = Math.min(...list.map(o => o.final));
        const lines = [`⚖️ ${t('cHeader')}`, '━━━━━━━━━━━━━━'];
        list.forEach(o => {
            lines.push(`${o.final === best ? '👑 ' : '▫️ '}${o.name}: ${fmt(o.final)} ${o.currency || ''}` + (o.final !== best ? ` (+${fmt(o.final - best)})` : ''));
            if (o.label) lines.push(`   ${o.label}`);
        });
        return lines.join('\n');
    }

    const QC_KEY = 'sales_calc_quickcmp_v1';
    function qcRead() { try { return JSON.parse(safeGetLocalStorage(QC_KEY) || '{}') || {}; } catch (e) { return {}; } }

    const QC_MAX = 8;
    const qcLabel = i => `${t('qcItem')} ${i + 1}`;
    // items: [{name, price, qty}] as typed; vat: include VAT or not
    function qcCompute(items, vat) {
        const rate = Number(state.vatRate) || 0;
        const vatF = vat ? 1 + rate / 100 : 1;
        const list = [];
        let partial = null;
        items.forEach((d, i) => {
            const price = num(d.price), qty = num(d.qty);
            const filled = String(d.name || '').trim() || String(d.price || '').trim() || String(d.qty || '').trim();
            const ok = price > 0 && qty > 0;
            if (filled && !ok && partial === null) partial = i;
            if (ok) list.push({ idx: i, name: String(d.name || '').trim() || qcLabel(i), price, qty, unit: price * vatF, total: preciseRound(price * qty * vatF) });
        });
        if (!list.length) return { ok: false, partial };
        const min = Math.min(...list.map(x => x.total)), max = Math.max(...list.map(x => x.total));
        const allSame = min === max;
        list.forEach(x => { x.best = !allSame && x.total === min; x.diff = preciseRound(x.total - min); });
        const bestNames = list.filter(x => x.best).map(x => x.name);
        const dear = list.find(x => x.total === max);
        const diff = preciseRound(max - min);
        const pct = max > 0 ? diff / max * 100 : 0;
        return { ok: list.length >= 2 && partial === null, partial, list, vat, rate, allSame, bestNames, dear, diff, pct };
    }
    const qcVatNote = res => `${t('qcInclVat')} ${formatNumberForVatLabel(res.rate)}%`;
    const qcBestText = res => res.bestNames.join(` ${t('qcAnd')} `);

    function qcResultHtml(res) {
        const cur = esc(getActiveCurrency());
        const card = S => `<div class="cm-cmp-card${S.best ? ' best' : ''}">
            ${S.best ? `<span class="cm-cmp-badge"><i class="fa-solid fa-crown"></i> ${t('cBest')}</span>` : ''}
            <div class="cm-cmp-name">${esc(S.name)}</div>
            <div class="cm-cmp-line"><span>${t('qcUnit')}</span><span class="cm-ltr">${fmt(S.unit)}</span></div>
            <div class="cm-cmp-line"><span>${t('qcQty')}</span><span class="cm-ltr">${S.qty}</span></div>
            <div class="cm-cmp-total cm-ltr">${fmt(S.total)} <small>${cur}</small></div>
            <div class="cm-cmp-diff">${!res.allSame && !S.best ? `${t('qcMore')} <b class="cm-ltr">${fmt(S.diff)}</b>` : '&nbsp;'}</div>
        </div>`;
        const summary = res.allSame ? t('qcSame')
            : `<b>${esc(qcBestText(res))}</b> ${t('qcCheaper')} <b class="cm-ltr">${fmt(res.diff)} ${cur}</b> <span class="cm-ltr">(${res.pct.toFixed(2)}%)</span> ${t('qcFrom')} ${esc(res.dear.name)}`;
        return `<div class="cm-cmp cm-cmp-2">${res.list.map(card).join('')}</div>
            <div class="cm-qc-summary">${summary}</div>
            ${res.vat ? `<div class="cm-qc-vatnote"><i class="fa-solid fa-receipt"></i> ${qcVatNote(res)}</div>` : ''}
            <div class="cm-qc-share">
                <button type="button" class="cm-qc-btn cm-qc-img" data-qc="image"><i class="fa-solid fa-image"></i> ${t('qcImage')}</button>
                <button type="button" class="cm-qc-btn cm-qc-pdf${window.ShareTools.isMobile() ? ' wa-recommended' : ''}" data-qc="pdffile"><span><i class="fa-solid fa-mobile-screen-button"></i> ${t('qcPdf')}</span><small>${t('qcPdfHint')}</small><em class="wa-rec">${t('forDevice')}</em></button>
                <button type="button" class="cm-qc-btn cm-qc-link${window.ShareTools.isMobile() ? '' : ' wa-recommended'}" data-qc="pdf"><span><i class="fa-solid fa-desktop"></i> ${t('qcLink')}</span><small>${t('qcLinkHint')}</small><em class="wa-rec">${t('forDevice')}</em></button>
                <button type="button" class="cm-qc-btn cm-qc-txt" data-qc="text"><i class="fa-brands fa-whatsapp"></i> ${t('qcText')}</button>
            </div>
            <button type="button" class="cm-qc-reset" data-qc="reset">${t('qcReset')}</button>`;
    }

    function qcText(res) {
        const cur = getTextCurrency();
        const out = [`⚖️ ${t('qcImgTitle')}`, '━━━━━━━━━━━━━━'];
        res.list.forEach(S => out.push(`${S.best ? '👑' : '▫️'} ${S.name}: ${fmt(S.price)} × ${S.qty} = ${fmt(S.total)} ${cur}`));
        out.push('━━━━━━━━━━━━━━');
        out.push(res.allSame ? `= ${t('qcSame')}` : `✅ ${qcBestText(res)} ${t('qcCheaper')} ${fmt(res.diff)} ${cur} (${res.pct.toFixed(2)}%) ${t('qcFrom')} ${res.dear.name}`);
        if (res.vat) out.push(`(${qcVatNote(res)})`);
        out.push('', issuedLine());
        return out.join('\n');
    }

    async function qcImage(res) {
        const rtl = L() === 'ar', cur = getActiveCurrency();
        const primary = (getComputedStyle(document.body).getPropertyValue('--primary') || '').trim() || '#d4af37';
        const n = res.list.length, rows = Math.ceil(n / 2);
        const W = 760, S = 2, PAD = 36, HEAD = 142, CH = 262, GAP = 34;
        const logo = await loadLogoImg();
        const cardsTop = HEAD + 58;
        const sumY = cardsTop + rows * CH + (rows - 1) * GAP + 34;
        const H = sumY + 64 + 70;
        const font = (w, s) => `${w} ${s}px 'IBM Plex Sans Arabic', 'Tajawal', sans-serif`;
        try { await loadRiyalSign(); await document.fonts.ready; } catch (e) { /* ignore */ }
        const c = document.createElement('canvas'); c.width = W * S; c.height = H * S;
        const ctx = c.getContext('2d'); ctx.scale(S, S); ctx.direction = rtl ? 'rtl' : 'ltr'; ctx.textBaseline = 'middle';
        const iso = s => '\u2066' + s + '\u2069';   // keep numbers like 5.62% left-to-right inside Arabic text
        const numText = (txt, x, y, align) => { ctx.save(); ctx.direction = 'ltr'; ctx.textAlign = align; ctx.fillText(txt, x, y); ctx.restore(); };
        const round = (x, y, w, h, r) => { ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); };
        const fit = (txt, max) => { let s = txt; while (s.length > 1 && ctx.measureText(s).width > max) s = s.slice(0, -1); return s === txt ? s : s.slice(0, -1) + '…'; };
        ctx.fillStyle = '#fffdf7'; ctx.fillRect(0, 0, W, H);
        // header: big title + the calculator's name in small type; the VAT note sits on the other side
        const g = ctx.createLinearGradient(0, 0, W, HEAD); g.addColorStop(0, '#111318'); g.addColorStop(1, '#24272e');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, HEAD); ctx.fillStyle = primary; ctx.fillRect(0, HEAD - 6, W, 6);
        drawStamp(ctx, logo, W / 2, HEAD - 3, 58, '#fffdf7');
        const sx = rtl ? W - PAD : PAD;
        ctx.textAlign = rtl ? 'right' : 'left';
        ctx.fillStyle = '#f97316'; ctx.font = font(800, 40); ctx.fillText(t('qcImgTitle'), sx, 72);   // always orange, as Yousef asked
        if (res.vat) {
            ctx.font = font(700, 16);
            const label = `${t('qcInclVat')} ${iso(formatNumberForVatLabel(res.rate) + '%')}`;
            const pw = ctx.measureText(label).width + 34, px = rtl ? PAD : W - PAD - pw;
            ctx.strokeStyle = primary; ctx.lineWidth = 1.5; round(px, 62, pw, 36, 18); ctx.stroke();
            ctx.fillStyle = 'rgba(255,255,255,0.08)'; round(px, 62, pw, 36, 18); ctx.fill();
            ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.fillText(label, px + pw / 2, 80);
        }
        const cw = (W - PAD * 3) / 2;
        res.list.forEach((Sd, i) => {
            const row = Math.floor(i / 2), col = i % 2;
            const lone = (i === n - 1) && n % 2 === 1;
            let x = lone ? (W - cw) / 2 : (rtl ? (col === 0 ? W - PAD - cw : PAD) : (col === 0 ? PAD : PAD * 2 + cw));
            const cy = cardsTop + row * (CH + GAP), best = Sd.best;
            ctx.fillStyle = '#ffffff'; round(x, cy, cw, CH, 18); ctx.fill();
            ctx.lineWidth = best ? 4 : 1.5; ctx.strokeStyle = best ? '#10b981' : '#e5e1d8'; round(x, cy, cw, CH, 18); ctx.stroke();
            const cx = x + cw / 2;
            if (best) {
                ctx.fillStyle = '#10b981'; round(cx - 52, cy - 16, 104, 32, 16); ctx.fill();
                ctx.fillStyle = '#fff'; ctx.font = font(800, 16); ctx.textAlign = 'center'; ctx.fillText('👑 ' + t('cBest'), cx, cy);
            }
            ctx.textAlign = 'center';
            ctx.fillStyle = '#111827'; ctx.font = font(800, 24); ctx.fillText(fit(Sd.name, cw - 40), cx, cy + 50);
            ctx.fillStyle = '#6b7280'; ctx.font = font(600, 17);
            ctx.fillText(`${t('qcUnit')}: `, cx, cy + 92); numText(fmt(Sd.unit), cx, cy + 117, 'center');
            ctx.fillText(`${t('qcQty')}: ${Sd.qty}`, cx, cy + 150);
            ctx.fillStyle = best ? '#047857' : '#111827'; ctx.font = font(900, 32); numText(`${fmt(Sd.total)} ${cur}`, cx, cy + 197, 'center');
            if (!res.allSame && !best) {
                ctx.fillStyle = '#b91c1c'; ctx.font = font(700, 16);
                ctx.fillText(`${t('qcMore')} ${iso(fmt(Sd.diff))} ${cur}`, cx, cy + 236);
            }
        });
        ctx.fillStyle = '#111318'; round(PAD, sumY, W - PAD * 2, 64, 16); ctx.fill();
        ctx.fillStyle = '#ffffff'; ctx.font = font(800, 20); ctx.textAlign = 'center';
        const sum = res.allSame ? t('qcSame')
            : `${qcBestText(res)} ${t('qcCheaper')} ${iso(fmt(res.diff))} ${cur} ${iso('(' + res.pct.toFixed(2) + '%)')} ${t('qcFrom')} ${res.dear.name}`;
        ctx.fillText(fit(sum, W - PAD * 2 - 30), W / 2, sumY + 32);
        ctx.fillStyle = '#9ca3af'; ctx.font = font(600, 14); ctx.textAlign = 'center';
        ctx.fillText(issuedLine(), W / 2, sumY + 64 + 36);
        return c;
    }

    // A one-page PDF holding the picture (no library needed): A4 width, page height follows the picture.
    function canvasToPdf(canvas) {
        const jpeg = atob(canvas.toDataURL('image/jpeg', 0.92).split(',')[1]);
        const imgBytes = new Uint8Array(jpeg.length);
        for (let i = 0; i < jpeg.length; i++) imgBytes[i] = jpeg.charCodeAt(i);
        const pw = 595.28, ph = +(pw * canvas.height / canvas.width).toFixed(2);
        const enc = s => new TextEncoder().encode(s);
        const parts = [], offsets = [];
        let len = 0;
        const push = b => { parts.push(b); len += b.length; };
        push(enc('%PDF-1.4\n%\xFF\xFF\n'));
        const obj = (n, body) => { offsets[n] = len; push(enc(`${n} 0 obj\n`)); body.forEach(push); push(enc('\nendobj\n')); };
        const content = `q ${pw} 0 0 ${ph} 0 0 cm /Im0 Do Q`;
        obj(1, [enc('<< /Type /Catalog /Pages 2 0 R >>')]);
        obj(2, [enc('<< /Type /Pages /Kids [3 0 R] /Count 1 >>')]);
        obj(3, [enc(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`)]);
        obj(4, [enc(`<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imgBytes.length} >>\nstream\n`), imgBytes, enc('\nendstream')]);
        obj(5, [enc(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`)]);
        const xref = len;
        let x = 'xref\n0 6\n0000000000 65535 f \n';
        for (let n = 1; n <= 5; n++) x += String(offsets[n]).padStart(10, '0') + ' 00000 n \n';
        push(enc(x + `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`));
        return new Blob(parts, { type: 'application/pdf' });
    }

    async function shareBlob(blob, prefix, ext, sharedMsg, savedMsg) {
        const fileName = `${prefix}-${new Date().toISOString().slice(0, 16).replace(/[-T:]/g, '')}.${ext}`;
        if (typeof triggerUsageStats === 'function') triggerUsageStats();
        try {
            const file = new File([blob], fileName, { type: blob.type });
            if (navigator.canShare && navigator.canShare({ files: [file] })) {
                await navigator.share({ files: [file], title: appName() });
                showToast(sharedMsg);
                return;
            }
        } catch (e) { if (e && e.name === 'AbortError') return; }
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = fileName;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        showToast(savedMsg);
    }

    async function shareCanvas(canvas, prefix) {
        const blob = await new Promise(res => canvas.toBlob(res, 'image/png'));
        if (!blob) return;
        const fileName = `${prefix}-${new Date().toISOString().slice(0, 16).replace(/[-T:]/g, '')}.png`;
        if (!window.ShareTools.isMobile()) return window.ShareTools.shareImageDesktop(blob, fileName);
        try {
            const file = new File([blob], fileName, { type: 'image/png' });
            if (navigator.canShare && navigator.canShare({ files: [file] })) {
                await navigator.share({ files: [file], title: appName() });
                showToast(t('imageShared'));
                return;
            }
        } catch (e) { if (e && e.name === 'AbortError') return; }
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = fileName;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        showToast(t('imageSaved'));
    }

    // the compare window always opens empty (0); nothing from an earlier comparison is kept.
    // 2 boxes to start, «إضافة صنف» adds more (up to QC_MAX), and the VAT switch decides how totals are compared.
    function openCompare() {
        safeSetLocalStorage(QC_KEY, '{}');
        let items = [{}, {}];
        let vat = !!state.applyVat;
        let last = null;
        const box = (d, i) => `<div class="cm-qc-box">
            <div class="cm-qc-head">${qcLabel(i)}${items.length > 2 ? `<button type="button" class="cm-qc-del" data-qc="del" data-i="${i}" aria-label="remove"><i class="fa-solid fa-xmark"></i></button>` : ''}</div>
            <label class="cm-field"><span>${t('qcName')}</span><input id="cmQ_${i}name" type="text" autocomplete="off" placeholder="${t('qcName')}" value="${esc(d.name || '')}"></label>
            <label class="cm-field"><span>${t('qcPrice')}</span><input id="cmQ_${i}price" type="text" inputmode="decimal" dir="ltr" class="cm-num" autocomplete="off" placeholder="0" value="${esc(d.price || '')}"></label>
            <label class="cm-field"><span>${t('qcQty')}</span><input id="cmQ_${i}qty" type="text" inputmode="decimal" dir="ltr" class="cm-num" autocomplete="off" placeholder="0" value="${esc(d.qty || '')}"></label>
        </div>`;
        const read = () => items.map((d, i) => ({ name: $('cmQ_' + i + 'name').value, price: $('cmQ_' + i + 'price').value, qty: $('cmQ_' + i + 'qty').value }));
        const drawBoxes = () => {
            $('cmQcBoxes').innerHTML = items.map(box).join('');
            const add = $('cmQcAdd'); if (add) add.hidden = items.length >= QC_MAX;
        };
        const vatLabel = () => `${t('qcVat')} <span class="cm-ltr">${formatNumberForVatLabel(state.vatRate)}%</span>`;
        openSheet({
            title: t('qcTitle'), help: t('qcHelp'), fields: [], live: false,
            body: `<label class="cm-qc-vat"><input type="checkbox" id="cmQ_vat"${vat ? ' checked' : ''}><span class="cm-qc-switch"></span><span>${vatLabel()}</span></label>
                <div class="cm-qc" id="cmQcBoxes"></div>
                <button type="button" class="cm-qc-add" id="cmQcAdd" data-qc="add"><i class="fa-solid fa-plus"></i> ${t('qcAdd')}</button>
                <div id="cmQcResult"></div>`,
            primary: t('qcResult'),
            onOpen: () => {
                drawBoxes();
                $('cmQ_vat').addEventListener('change', e => { vat = e.target.checked; if (last) { last = null; $('cmQcResult').innerHTML = ''; } });
                const f = $('cmQ_0name'); if (f) setTimeout(() => f.focus(), 200);
            },
            onConfirm: () => {
                items = read();
                const res = qcCompute(items, vat);
                if (res.partial !== null && res.partial !== undefined) { sheetError(t('qcPartial').replace('{n}', qcLabel(res.partial))); return false; }
                if (!res.ok) { sheetError(t('qcNeed')); return false; }
                $('cmSheetError').textContent = '';
                last = res;
                $('cmQcResult').innerHTML = qcResultHtml(res);
                if (typeof triggerUsageStats === 'function') triggerUsageStats();
                setTimeout(() => $('cmQcResult').scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
                return false;     // keep the window open to show the result
            },
            onBodyClick: async e => {
                const b = e.target.closest('[data-qc]');
                if (!b) return;
                const act = b.getAttribute('data-qc');
                if (act === 'add' || act === 'del') {
                    items = read();
                    if (act === 'add' && items.length < QC_MAX) items.push({});
                    if (act === 'del' && items.length > 2) items.splice(Number(b.getAttribute('data-i')), 1);
                    drawBoxes();
                    $('cmQcResult').innerHTML = ''; last = null; $('cmSheetError').textContent = '';
                    if (act === 'add') { const f = $('cmQ_' + (items.length - 1) + 'name'); if (f) { f.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => f.focus(), 250); } }
                    return;
                }
                if (act === 'reset') {
                    items = [{}, {}];
                    drawBoxes();
                    $('cmQcResult').innerHTML = ''; last = null; $('cmQ_0name').focus();
                    return;
                }
                if (!last) return;
                if (act === 'pdffile') {
                    const res = last;
                    window.ShareTools.sharePdfFile({
                        makePdf: async () => window.ShareTools.canvasesToPdf([await qcImage(res)]),
                        name: `compare-${window.ShareTools.stamp()}.pdf`,
                        message: qcText(res)
                    });
                    return;
                }
                if (act === 'pdf') {
                    const res = last;
                    window.ShareTools.sendPdfToWhatsApp({
                        makePdf: async () => window.ShareTools.canvasesToPdf([await qcImage(res)]),
                        name: `compare-${window.ShareTools.stamp()}.pdf`,
                        message: qcText(res)
                    });
                    return;
                }
                if (act === 'text') window.open('https://api.whatsapp.com/send?text=' + encodeURIComponent(qcText(last)), '_blank', 'noopener');
                if (act === 'image') shareCanvas(await qcImage(last), 'compare');
            }
        });
    }

    // «شرح البرنامج» inside calculator mode: the interactive guide first, then the admin's tutorial videos
    function openVideos() {
        const vids = typeof getAllVideosList === 'function' ? getAllVideosList() : [];
        const embed = v => typeof getYoutubeEmbedUrl === 'function' && !!getYoutubeEmbedUrl(v.url);
        const body = `<div class="cm-vids">
            <button type="button" class="cm-vid cm-vid-tour" data-vid="tour">
                <span class="cm-vid-icon"><i class="fa-solid fa-hand-pointer"></i></span>
                <span class="cm-vid-text"><b>${t('vTour')}</b><small>${t('vTourHint')}</small></span>
                <i class="fa-solid fa-chevron-${L() === 'ar' ? 'left' : 'right'} cm-vid-go"></i>
            </button>
            ${vids.length ? vids.map((v, i) => `
            <button type="button" class="cm-vid" data-vid="${i}">
                <span class="cm-vid-num">${i + 1}</span>
                <span class="cm-vid-text"><b>${esc(v.title || '')}</b><small><i class="fa-${embed(v) ? 'brands fa-youtube' : 'solid fa-arrow-up-right-from-square'}"></i> ${embed(v) ? t('vVideo') : t('vLink')}</small></span>
                <span class="cm-vid-play"><i class="fa-solid fa-play"></i></span>
            </button>`).join('') : `<div class="cm-sheet-empty cm-pad">${t('vEmpty')}</div>`}
        </div>`;
        openSheet({
            title: t('vTitle'), help: t('vHelp'), fields: [], body, noPrimary: true, live: false,
            onBodyClick: e => {
                const b = e.target.closest('[data-vid]');
                if (!b) return;
                const v = b.getAttribute('data-vid');
                closeSheet();
                if (v === 'tour') { setTimeout(startTour, 250); return; }
                if (typeof openVideoGallery === 'function') openVideoGallery(Number(v));
            }
        });
    }

    const DOCK = {
        history: openHistory,
        compare: openCompare,
        videos: openVideos,
        reverse: () => openReverse(),
        quote: () => clickExisting('btnCreateQuotation'),
        image: () => shareImage(),
        share: shareText,
        copy: copyReceipt,
        pdf: () => clickExisting('btnCreateResultsPdf'),
        excel: () => clickExisting('btnExportCSV'),
        smart: () => { if (typeof openSmartImportModal === 'function') openSmartImportModal(state.groups.length - 1); },
        save: () => { const b = $('btnSaveProject'); if (b) b.click(); },
        load: () => { const b = $('btnLoadProject'); if (b) b.click(); }
    };
    // dock items follow the admin's button visibility in the detailed view
    const DOCK_SOURCE = { quote: 'btnCreateQuotation', pdf: 'btnCreateResultsPdf', excel: 'btnExportCSV', share: 'btnWhatsAppSendPdf', copy: 'btnCopyReport', save: 'btnSaveProject', load: 'btnLoadProject' };

    // ---------- rendering ----------
    function render() {
        if (!isOpen()) return;
        const root = $('calcModeOverlay');
        const r = compute();
        const cur = getActiveCurrency();
        const gr = r.groups[r.groups.length - 1] || { discountCount: 0, hasProducts: false };

        root.querySelectorAll('[data-cm]').forEach(el => { el.textContent = t(el.getAttribute('data-cm')); });
        root.setAttribute('dir', L() === 'ar' ? 'rtl' : 'ltr');
        $('cmLang').textContent = L() === 'ar' ? 'EN' : 'ع';
        $('cmBrandName').textContent = appName();
        const tr = translations[L()] || {};
        const sv = $('cmStatVisitorsWrap'), su = $('cmStatUsageWrap');
        if (sv) { sv.title = tr.visitorCountLabel || ''; sv.setAttribute('aria-label', sv.title); }
        if (su) { su.title = tr.usageCountLabel || ''; su.setAttribute('aria-label', su.title); }
        $('cmPaperName').textContent = appName();

        const vatEl = $('cmAnnVat');
        vatEl.textContent = `${t('vat')} ${formatNumberForVatLabel(state.vatRate)}%`;
        vatEl.classList.toggle('on', !!state.applyVat);
        $('cmAnnGroup').textContent = `${t('group')} ${state.groups.length}`;
        $('cmAnnGroup').classList.toggle('on', state.groups.length > 1);
        $('cmAnnDisc').textContent = `${t('discounts')} ${gr.discountCount}`;
        $('cmAnnDisc').classList.toggle('on', gr.discountCount > 0);
        $('cmCurrency').textContent = cur;

        const big = $('cmBig'), label = $('cmBigLabel');
        const typing = buffer !== '' || pendingPrice !== null;
        $('cmExpr').textContent = pendingPrice !== null ? `${fmt(pendingPrice)} ×`
            : (pendingQty !== null ? `${t('qtyLabel')}: ${pendingQty}` : (r.original > 0 ? `${fmt(r.original)} − ${fmt(r.saved)}` : ''));
        if (typing) {
            label.textContent = pendingPrice !== null ? t('qtyLabel') : t('typing');
            big.textContent = buffer ? formatTyping(buffer) : '1';
            big.classList.add('typing');
        } else {
            label.textContent = state.applyVat ? t('totalVat') : t('totalNoVat');
            big.textContent = fmt(r.final);
            big.classList.remove('typing');
        }
        $('cmSub').innerHTML = r.saved > 0 ? `${t('saved')} <b>${fmt(r.saved)}</b> · <b>${r.savedPct.toFixed(2)}%</b>` : '&nbsp;';

        // steps: show values and pulse the next one
        const cg = currentGroup();
        const discTxt = (cg.discounts || []).filter(d => d.type === 'percent').map(d => formatNumberForVatLabel(d.value) + '%').join('+');
        const fixedSum = (cg.discounts || []).filter(d => d.type !== 'percent').reduce((s, d) => s + (Number(d.value) || 0), 0);
        $('cmStepQtyVal').textContent = pendingQty !== null ? '× ' + pendingQty : '';
        $('cmStepDiscVal').textContent = discTxt;
        $('cmStepFixedVal').textContent = fixedSum > 0 ? fmt(fixedSum) : '';
        let next = null;
        if (pendingQty !== null) next = 'price';
        else if (!gr.hasProducts && !typing) next = 'qty';
        else if (gr.hasProducts && gr.discountCount === 0 && !typing) next = 'disc';
        root.querySelectorAll('.cm-step').forEach(s => s.classList.toggle('cm-next', s.getAttribute('data-step') === next));

        const hint = $('cmHint');
        hint.classList.remove('cm-hint-warn');
        hint.textContent = pendingPrice !== null ? t('hintQty')
            : pendingQty !== null ? t('hintPrice')
            : (r.original > 0 ? (r.groups.some(g => g.lines.some(l => l.kind === 'product' && !l.named)) ? t('tapToName') : t('hintNext')) : t('hintStart'));

        $('cmKeyVat').classList.toggle('active', !!state.applyVat);

        root.querySelectorAll('[data-dock="history"]').forEach(b => { b.hidden = !historyAllowed(); b.classList.toggle('cm-off', historyAllowed() && !historyOn()); });
        root.querySelectorAll('[data-dock]').forEach(b => {
            const src = DOCK_SOURCE[b.getAttribute('data-dock')];
            if (!src) return;
            const el = $(src);
            b.hidden = !el || getComputedStyle(el).display === 'none';
        });

        renderTape(r, cur);
    }

    function formatTyping(b) {
        const [i, d] = b.split('.');
        const int = Number(i || '0').toLocaleString('en-US');
        return d !== undefined ? `${int}.${d}` : int;
    }

    function renderTape(r, cur) {
        const rows = [];
        const multi = r.groups.length > 1;
        let any = false;
        const d = new Date(), p2 = n => String(n).padStart(2, '0');
        $('cmPaperDate').textContent = `${d.getFullYear()}/${p2(d.getMonth() + 1)}/${p2(d.getDate())}`;
        r.groups.forEach((g, gi) => {
            if (multi) rows.push(`<div class="cm-t-group"><span>${esc(g.name)}</span></div>`);
            g.lines.forEach(l => {
                any = true;
                const isNew = l.key === lastAddedKey ? ' cm-new' : '';
                if (l.kind === 'product') {
                    rows.push(`<button type="button" class="cm-t-row cm-t-item${isNew}${l.named ? '' : ' cm-unnamed'}" data-g="${esc(l.gid)}" data-p="${esc(l.pid)}">
                        <span class="cm-t-main"><span class="cm-t-name">${esc(l.name)}<i class="fa-solid fa-pen cm-edit-ic"></i></span><span class="cm-t-val">${fmt(l.total)}</span></span>
                        <span class="cm-t-meta">${fmt(l.price)} × ${l.qty}</span></button>`);
                } else {
                    rows.push(`<button type="button" class="cm-t-row cm-t-disc cm-t-dbtn${isNew}" data-g="${esc(l.gid)}" data-d="${esc(l.did)}"><span class="cm-t-main"><span class="cm-t-name">${esc(l.label)}<i class="fa-solid fa-pen cm-edit-ic"></i></span><span class="cm-t-val">−${fmt(l.amount)}</span></span></button>`);
                }
            });
            if (g.lines.length) {
                if (g.showEffective) rows.push(`<div class="cm-t-eff">${t('effective')} <b>${g.effective.toFixed(2)}%</b></div>`);
                rows.push(`<div class="cm-t-sub"><span>${multi ? esc(g.name) : t('subtotal')}</span><span>${fmt(g.net)}</span></div>`);
            } else if (multi && gi === r.groups.length - 1) {
                rows.push(`<div class="cm-t-placeholder">…</div>`);
            }
        });
        if (pendingPrice !== null || buffer || pendingQty !== null) {
            const lineTxt = pendingPrice !== null ? `${fmt(pendingPrice)} × ${buffer ? formatTyping(buffer) : '_'}`
                : pendingQty !== null ? `${buffer ? formatTyping(buffer) : '_'} × ${pendingQty}` : formatTyping(buffer);
            rows.push(`<div class="cm-t-pending"><span>${lineTxt}</span><span class="cm-caret"></span></div>`);
        }
        if (!any && !(pendingPrice !== null || buffer || pendingQty !== null)) rows.push(`<div class="cm-t-empty">${t('empty')}</div>`);
        if (any) {
            const foot = [];
            if (state.applyVat) {
                foot.push(`<div class="cm-t-foot-row"><span>${t('beforeVat')}</span><span>${fmt(r.net)}</span></div>`);
                foot.push(`<div class="cm-t-foot-row"><span>${t('vatLine')} ${formatNumberForVatLabel(state.vatRate)}%</span><span>${fmt(r.vat)}</span></div>`);
            }
            foot.push(`<div class="cm-t-total"><span>${t('grand')}</span><span>${fmt(r.final)} <small>${esc(cur)}</small></span></div>`);
            rows.push(`<div class="cm-t-foot">${foot.join('')}</div>`);
            rows.push(`<button type="button" class="cm-t-report" data-report><i class="fa-solid fa-chart-pie"></i> ${t('rpOpen')}</button>`);
        }
        $('cmTapeBody').innerHTML = rows.join('');
        const scroller = $('cmTapeScroll');
        if (scroller) scroller.scrollTop = scroller.scrollHeight;
        lastAddedKey = null;
    }

    // ---------- first-run guide with an animated pointer ----------
    let tourIdx = 0;
    const TOUR_TARGETS = { qty: '[data-step="qty"]', price: '[data-step="price"]', disc: '[data-step="disc"]', fixed: '[data-step="fixed"]', tape: '.cm-paper', dock: '.cm-dock', keys: '.cm-keys', help: '#cmHelp' };
    // where the finger points inside each highlighted area (first match that is visible)
    const HAND_TARGETS = {
        qty: ['[data-step="qty"]'], price: ['[data-step="price"]'],
        disc: ['[data-step="disc"]'], fixed: ['[data-step="fixed"]'],
        tape: ['.cm-t-item.cm-unnamed .cm-t-name', '.cm-t-item .cm-t-name', '.cm-t-empty'],
        dock: ['.cm-dock-btn:not([hidden])'], keys: ['[data-key="times"]'], help: ['#cmHelp']
    };
    function handPoint(key, fallback) {
        for (const sel of HAND_TARGETS[key] || []) {
            const el = document.querySelector('#calcModeOverlay ' + sel);
            if (el && el.offsetParent !== null) {
                const r = el.getBoundingClientRect();
                // the finger sits just under the element and points up at it, so its text stays readable
                const x = key === 'tape' ? r.left + Math.min(r.width / 2, 40) : r.left + r.width / 2;
                return { x, y: r.bottom + 2 };
            }
        }
        return { x: fallback.left + fallback.width / 2, y: fallback.bottom + 2 };
    }

    function startTour() {
        tourIdx = 0;
        const tour = $('cmTour');
        tour.hidden = false;
        tour.setAttribute('dir', L() === 'ar' ? 'rtl' : 'ltr');
        $('cmHand').classList.remove('cm-hand-in');
        showTourStep();
    }

    function showTourStep() {
        const steps = t('tour');
        const [key, text] = steps[tourIdx];
        const el = document.querySelector('#calcModeOverlay ' + TOUR_TARGETS[key]);
        if (!el || el.offsetParent === null) { if (tourIdx < steps.length - 1) { tourIdx++; return showTourStep(); } return endTour(); }
        el.scrollIntoView({ block: 'nearest' });
        const rect = el.getBoundingClientRect();
        const ring = $('cmTourRing'), hand = $('cmHand'), bubble = $('cmTourBubble');
        const pad = 6;
        Object.assign(ring.style, { top: rect.top - pad + 'px', left: rect.left - pad + 'px', width: rect.width + pad * 2 + 'px', height: rect.height + pad * 2 + 'px' });
        // the tip of the 👆 sits about 15px right and 3px down from the icon's corner
        const pt = handPoint(key, rect);
        const handBottom = pt.y + 44;
        hand.style.transform = `translate(${pt.x - 15}px, ${pt.y - 3}px)`;
        hand.classList.add('cm-hand-in');
        const tap = $('cmHandIcon');
        tap.classList.remove('cm-tap'); void tap.offsetWidth; tap.classList.add('cm-tap');
        $('cmTourText').textContent = text;
        $('cmTourCount').textContent = `${tourIdx + 1} ${t('tourOf')} ${steps.length}`;
        $('cmTourNext').textContent = tourIdx === steps.length - 1 ? t('tourDone') : t('tourNext');
        $('cmTourSkip').textContent = t('tourSkip');
        $('cmTourSkip').hidden = tourIdx === steps.length - 1;
        const vh = window.innerHeight, vw = window.innerWidth;
        const bw = Math.min(340, vw - 24);
        bubble.style.width = bw + 'px';
        const bh = bubble.offsetHeight || 140;
        const below = Math.max(rect.bottom, handBottom);
        const fitsBelow = below + 14 + bh < vh;
        const top = fitsBelow ? below + 12 : Math.max(12, rect.top - 16 - bh);
        const left = Math.min(Math.max(12, rect.left + rect.width / 2 - bw / 2), vw - bw - 12);
        bubble.style.top = Math.min(top, vh - bh - 12) + 'px';
        bubble.style.left = left + 'px';
        bubble.classList.remove('cm-pop'); void bubble.offsetWidth; bubble.classList.add('cm-pop');
    }

    function endTour() {
        $('cmTour').hidden = true;
        safeSetLocalStorage(TOUR_KEY, '1');
    }

    // ---------- open / close ----------
    function open(save = true) {
        const root = $('calcModeOverlay');
        if (!root) return;
        root.hidden = false;
        root.scrollTop = 0;
        document.body.classList.add('calc-mode-open');
        if (save) safeSetLocalStorage(MODE_KEY, 'calc');
        startFresh();
        render();
        if (!safeGetLocalStorage(TOUR_KEY)) setTimeout(startTour, 450);
    }

    // ---------- view lock from the admin («وضع العرض للزوار»: free / calc / detailed) ----------
    const isAdminUser = () => !!(state.currentUser && state.currentUser.isAdmin);
    function lockMode() {
        if (isAdminUser()) return 'free';          // the admin always sees both views
        return ['calc', 'detailed'].includes(state.viewMode) ? state.viewMode : 'free';
    }
    let lockReady = false;     // set once setup() has run
    function applyLock() {
        if (!lockReady) return;
        const mode = lockMode();
        const html = document.documentElement;
        html.classList.toggle('view-lock-calc', mode === 'calc');
        html.classList.toggle('view-lock-detailed', mode === 'detailed');
        const root = $('calcModeOverlay');
        if (!root) { html.classList.remove('boot-calc'); return; }
        const back = $('cmBack');
        if (back) back.hidden = mode === 'calc';
        document.querySelectorAll('[data-calc-toggle]').forEach(b => { b.hidden = mode === 'detailed'; });
        if (mode === 'calc' && root.hidden) open(false);              // keeps the visitor's own last choice saved
        else if (mode === 'detailed' && !root.hidden) close(false);
        html.classList.remove('boot-calc');
    }

    function close(save = true) {
        const root = $('calcModeOverlay');
        if (!root) return;
        if (save && lockMode() === 'calc') return;     // calculator only: there is no detailed view to go back to
        if (!$('cmSheet').hidden) closeSheet();
        $('cmTour').hidden = true;
        root.hidden = true;
        document.body.classList.remove('calc-mode-open');
        if (save) safeSetLocalStorage(MODE_KEY, 'detailed');
        buffer = ''; pendingPrice = null; pendingQty = null; pendingName = null; pendingSug = null;
        const toggle = $('btnCalcModeToggle');
        if (toggle) toggle.focus({ preventScroll: true });
    }

    function setup() {
        const root = $('calcModeOverlay');
        const toggle = $('btnCalcModeToggle');
        if (!root || !toggle) return;

        // stay in sync with every recalculation in the app (smart reader, quote edits, settings...)
        if (typeof window.calculate === 'function' && !window.calculate.__cmWrapped) {
            const orig = window.calculate;
            const wrapped = function () { const out = orig.apply(this, arguments); try { render(); } catch (e) { console.error(e); } return out; };
            wrapped.__cmWrapped = true;
            window.calculate = wrapped;
        }

        const toggles = document.querySelectorAll('[data-calc-toggle]');
        const updateToggleLabel = () => toggles.forEach(b => { const s = b.querySelector('span'); if (s) s.textContent = t('toggle'); });
        updateToggleLabel();
        document.querySelectorAll('#btnLangAr, #btnLangEn').forEach(b => b.addEventListener('click', () => setTimeout(() => { updateToggleLabel(); render(); }, 0)));

        toggles.forEach(b => b.addEventListener('click', () => { if (lockMode() !== 'detailed') open(); }));
        $('cmBack').addEventListener('click', () => close());
        $('cmLang').addEventListener('click', () => { const b = $(L() === 'ar' ? 'btnLangEn' : 'btnLangAr'); if (b) b.click(); });
        $('cmHelp').addEventListener('click', startTour);
        const cmpBtn = $('btnCompareItems');
        if (cmpBtn) cmpBtn.addEventListener('click', openCompare);
        // «صورة الإيصال» in the detailed view: same picture and same sending as in calculator mode
        const imgBtn = $('btnReceiptImage');
        if (imgBtn) imgBtn.addEventListener('click', () => {
            if (!(compute().original > 0)) { showToast(t('errNoProducts')); return; }
            shareImage();
        });
        // the large windows get the same calculator-screen header with the logo on top
        document.querySelectorAll('.modal-overlay .modal-card > .modal-header').forEach(h => {
            if (h.querySelector('.modal-logo')) return;
            const img = document.createElement('img');
            img.src = 'logo.svg'; img.alt = ''; img.className = 'modal-logo'; img.width = 46; img.height = 46;
            h.insertBefore(img, h.firstChild);
            h.classList.add('modal-head-brand');
        });
        const avatar = document.querySelector('#loginModal .login-avatar');
        if (avatar && !avatar.querySelector('img')) { avatar.innerHTML = '<img src="logo.svg" alt="">'; avatar.classList.add('login-avatar-logo'); }
        $('cmAbout').addEventListener('click', () => { const b = $('btnAboutApp'); if (b) b.click(); });
        root.querySelectorAll('[data-key]').forEach(btn => btn.addEventListener('click', () => press(btn.getAttribute('data-key'))));
        root.querySelectorAll('[data-dock]').forEach(btn => btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-dock');
            if (['quote', 'image', 'share', 'copy', 'pdf', 'excel'].includes(key)) saveToHistory();
            const fn = DOCK[key]; if (fn) fn();
        }));
        const STEPS = { qty: stepQty, price: stepPrice, disc: stepDisc, fixed: stepFixed };
        root.querySelectorAll('[data-step]').forEach(btn => btn.addEventListener('click', () => STEPS[btn.getAttribute('data-step')]()));

        $('cmTapeBody').addEventListener('click', e => {
            if (e.target.closest('[data-report]')) return openReport(false);
            const item = e.target.closest('.cm-t-item');
            if (item) return editProduct(item.getAttribute('data-g'), item.getAttribute('data-p'));
            const dl = e.target.closest('.cm-t-dbtn');
            if (dl) editDiscount(dl.getAttribute('data-g'), dl.getAttribute('data-d'));
        });

        $('cmSheetPrimary').addEventListener('click', sheetConfirm);
        $('cmSheetCancel').addEventListener('click', () => { pendingQty = null; pendingName = null; pendingSug = null; skipDiscOnce = false; closeSheet(); });
        $('cmSheetBack').addEventListener('click', () => { if (sheetCfg && sheetCfg.back) sheetCfg.back(); });
        const editOpBtn = $('cmEditOp');
        if (editOpBtn) editOpBtn.addEventListener('click', openOperation);
        $('cmSheetSecondary').addEventListener('click', () => { if (sheetCfg && sheetCfg.secondary) sheetCfg.secondary.onClick(); });
        $('cmSheet').addEventListener('click', e => { if (e.target.id === 'cmSheet') closeSheet(); });
        $('cmSheetChips').addEventListener('click', e => {
            if (!sheetCfg) return;
            const pre = e.target.closest('[data-preset]');
            if (pre && sheetCfg.presets) {
                const pr = sheetCfg.presets[Number(pre.getAttribute('data-preset'))];
                sheetList = pr.discounts.map(d => ({ type: d.type === 'percent' ? 'percent' : 'fixed', value: Number(d.value) || 0 }));
                sheetPresetId = pr.id;
                $('cmSheetError').textContent = '';
                renderSheetList();
                return;
            }
            const chip = e.target.closest('[data-chip]');
            if (!chip) return;
            const v = chip.getAttribute('data-chip');
            if (sheetCfg.list) { sheetList.push({ type: 'percent', value: parseFloat(v) }); sheetPresetId = ''; renderSheetList(); }
            else { const f = $('cmSheetFields').querySelector('input'); if (f) { f.value = v; f.focus(); updateLive(); } }
        });
        // inside the sheet fields: remove a chosen discount, tap the box to type, VAT tick, currency chips
        $('cmSheetFields').addEventListener('click', e => {
            const rm = e.target.closest('[data-rm]');
            if (rm) { e.preventDefault(); sheetList.splice(Number(rm.getAttribute('data-rm')), 1); sheetPresetId = ''; renderSheetList(); const i = $('cmF_rate'); if (i) i.focus(); return; }
            if (e.target.closest('#cmDraftX')) { e.preventDefault(); const i = $('cmF_rate'); if (i) { i.value = ''; syncDraft(); updateLive(); i.focus(); } $('cmSheetError').textContent = ''; return; }
            const cur = e.target.closest('[data-cur]');
            if (cur) { e.preventDefault(); setCurrency(cur.getAttribute('data-cur')); return; }
            if (e.target.closest('#cmTokBox') && e.target.tagName !== 'INPUT') { const i = $('cmF_rate'); if (i) i.focus(); }
        });
        $('cmSheetFields').addEventListener('change', e => { if (e.target.id === 'cmVatTick') setVat(e.target.checked); });
        $('cmSheetFields').addEventListener('keydown', e => {
            // Backspace in an empty discount box takes the last chosen discount out
            if (e.key === 'Backspace' && e.target.id === 'cmF_rate' && !e.target.value && sheetList.length) {
                e.preventDefault(); sheetList.pop(); sheetPresetId = ''; renderSheetList();
            }
        });
        $('cmSheetFields').addEventListener('input', e => { if (e.target.id === 'cmF_rate' && sheetCfg && sheetCfg.list) onDraftInput(); });
        $('cmSheetList').addEventListener('click', e => {
            const rm = e.target.closest('[data-rm]');
            if (rm) { sheetList.splice(Number(rm.getAttribute('data-rm')), 1); sheetPresetId = ''; renderSheetList(); }
        });
        $('cmSheetSuggest').addEventListener('click', e => {
            const s = e.target.closest('.cm-sug');
            if (!s) return;
            $('cmF_name').value = s.getAttribute('data-name');
            const price = s.getAttribute('data-price');
            const pf = $('cmF_price');
            if (price && pf) { pf.value = price; updateLive(); }
            pendingSug = price ? { name: s.getAttribute('data-name'), price } : null;
            $('cmSheetSuggest').hidden = true;
            ((pf && !pf.value) ? pf : $('cmSheetPrimary')).focus();
        });
        $('cmSheetBody').addEventListener('click', e => { if (sheetCfg && sheetCfg.onBodyClick) sheetCfg.onBodyClick(e); });
        ['input', 'change'].forEach(ev => {
            $('cmSheetFields').addEventListener(ev, () => updateLive());
            $('cmSheetBody').addEventListener(ev, () => updateLive());
        });
        // swipe the sheet down to close it (phones)
        (function () {
            const card = document.querySelector('#cmSheet .cm-sheet-card');
            const head = $('cmSheetHead');
            if (!card || !head) return;
            let y0 = null, dy = 0;
            head.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; dy = 0; card.style.transition = 'none'; }, { passive: true });
            head.addEventListener('touchmove', e => {
                if (y0 === null) return;
                dy = Math.max(0, e.touches[0].clientY - y0);
                card.style.transform = `translateY(${dy}px)`;
            }, { passive: true });
            const end = () => {
                if (y0 === null) return;
                y0 = null;
                card.style.transition = '';
                card.style.transform = '';
                if (dy > 90) { pendingQty = null; pendingName = null; pendingSug = null; closeSheet(); }
            };
            head.addEventListener('touchend', end);
            head.addEventListener('touchcancel', end);
        })();
        $('cmSheetFields').addEventListener('keydown', e => {
            if (e.key !== 'Enter') return;
            e.preventDefault();
            if (sheetCfg && sheetCfg.list && e.target.id === 'cmF_rate' && e.target.value.trim()) { addRatesFromInput(); return; }
            sheetConfirm();
        });

        $('cmTourNext').addEventListener('click', () => { if (tourIdx < t('tour').length - 1) { tourIdx++; showTourStep(); } else endTour(); });
        $('cmTourSkip').addEventListener('click', endTour);
        window.addEventListener('resize', () => { if (!$('cmTour').hidden) showTourStep(); });

        document.addEventListener('keydown', e => {
            if (!isOpen()) return;
            if (!$('cmSheet').hidden) { if (e.key === 'Escape') { e.preventDefault(); closeSheet(); } return; }
            if (!$('cmTour').hidden) { if (e.key === 'Escape') { e.preventDefault(); endTour(); } return; }
            const openModal = Array.from(document.querySelectorAll('.modal-overlay')).some(m => m.style.display && m.style.display !== 'none');
            if (openModal) return;
            if (e.ctrlKey || e.metaKey || e.altKey) return;
            if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
            const map = { Enter: 'add', '=': 'add', '+': 'add', '*': 'times', x: 'times', X: 'times', '%': 'pct', Backspace: 'back', Delete: 'clear', '.': '.', ',': '.', g: 'group', G: 'group', t: 'vat', T: 'vat' };
            let k = null;
            if (/^[0-9]$/.test(e.key)) k = e.key;
            else if (/^[٠-٩]$/.test(e.key)) k = String('٠١٢٣٤٥٦٧٨٩'.indexOf(e.key));
            else if (e.key === 'Escape') { e.preventDefault(); return close(); }
            else k = map[e.key] || null;
            if (k) {
                e.preventDefault();
                const btn = root.querySelector(`[data-key="${k}"]`);
                if (btn) { btn.classList.add('pressed'); setTimeout(() => btn.classList.remove('pressed'), 120); }
                press(k);
            }
        });

        lockReady = true;
        const lm = lockMode();
        if (lm === 'calc' || (lm === 'free' && safeGetLocalStorage(MODE_KEY) === 'calc')) open(false);
        applyLock();
    }

    window.addEventListener('DOMContentLoaded', setup);
    window.CalcMode = { open, close, applyLock, render, startTour, drawReceipt, drawDetailedReceipt, qcImage, qcCompute, canvasToPdf, openCompare };
})();
