// =====================================================================
// وضع الحاسبة — Calculator Mode
// A calculator-style view over the same data as the detailed view:
// every line typed here becomes a product / discount / group in state.groups.
// Keys:  price × qty =  → product line      |  n  خصم %  → percent discount
//        n  خصم ثابت   → fixed discount/unit |  مجموعة +  → start a new group
//        n  سعر نهائي  → reverse discount    |  ⌫ undo, C clear all, ضريبة toggles VAT
// =====================================================================
(function () {
    'use strict';

    const MODE_KEY = 'sales_calc_view_mode';

    const T = {
        ar: {
            toggle: 'وضع الحاسبة',
            back: 'الوضع المفصّل',
            title: 'حاسبة المبيعات',
            vat: 'ضريبة',
            group: 'مجموعة',
            discounts: 'خصومات',
            totalVat: 'الإجمالي شامل الضريبة',
            totalNoVat: 'الإجمالي',
            typing: 'إدخال',
            saved: 'التوفير',
            hintStart: 'اكتب السعر ثم × الكمية ثم =',
            hintQty: 'اكتب الكمية ثم =',
            hintNext: 'سعر جديد · خصم · مجموعة جديدة',
            item: 'صنف',
            unitPrice: 'سعر الوحدة',
            disc: 'خصم',
            perUnit: 'للوحدة',
            effective: 'الخصم الفعلي',
            subtotal: 'صافي',
            beforeVat: 'قبل الضريبة',
            vatLine: 'ضريبة',
            grand: 'الإجمالي',
            receipt: 'إيصال الحساب',
            empty: 'الشريط فارغ. ابدأ بكتابة سعر المنتج.',
            kVat: 'ضريبة',
            kPct: 'خصم %',
            kFixed: 'خصم ثابت',
            kGroup: 'مجموعة +',
            kAdd: 'أضف',
            kReverse: 'سعر نهائي',
            kCopy: 'نسخ',
            kShare: 'واتساب',
            errPctNeedsNumber: 'اكتب نسبة الخصم أولاً ثم اضغط «خصم %»',
            errFixedNeedsNumber: 'اكتب مبلغ الخصم أولاً ثم اضغط «خصم ثابت»',
            errAddFirst: 'اضغط = لإضافة المنتج أولاً',
            errPctRange: 'نسبة الخصم يجب أن تكون أقل من 100%',
            errNoProducts: 'أضف منتجاً أولاً',
            errReverseNeeds: 'اكتب المبلغ النهائي الذي يريده العميل ثم اضغط «سعر نهائي»',
            errReverseHigh: 'المبلغ أكبر من السعر الأصلي',
            reverseDone: 'تم ضبط الخصم ليصبح الإجمالي',
            copied: 'تم نسخ الإيصال ✅',
            groupAdded: 'بدأت مجموعة جديدة',
            undone: 'تم التراجع عن آخر سطر',
            vatOn: 'الضريبة مفعّلة',
            vatOff: 'الضريبة متوقفة',
            shortcuts: 'لوحة المفاتيح: الأرقام · * للكمية · Enter للإضافة · % للخصم · Delete للمسح · Esc للخروج'
        },
        en: {
            toggle: 'Calculator Mode',
            back: 'Detailed View',
            title: 'Sales Calculator',
            vat: 'VAT',
            group: 'Group',
            discounts: 'Discounts',
            totalVat: 'Total incl. VAT',
            totalNoVat: 'Total',
            typing: 'Input',
            saved: 'Saved',
            hintStart: 'Type price, then × quantity, then =',
            hintQty: 'Type quantity, then =',
            hintNext: 'New price · Discount · New group',
            item: 'Item',
            unitPrice: 'Unit price',
            disc: 'Discount',
            perUnit: 'per unit',
            effective: 'Effective discount',
            subtotal: 'Net',
            beforeVat: 'Before VAT',
            vatLine: 'VAT',
            grand: 'Total',
            receipt: 'Calculation Receipt',
            empty: 'The tape is empty. Start by typing a price.',
            kVat: 'VAT',
            kPct: 'Disc %',
            kFixed: 'Fixed Disc',
            kGroup: 'Group +',
            kAdd: 'Add',
            kReverse: 'Final Price',
            kCopy: 'Copy',
            kShare: 'WhatsApp',
            errPctNeedsNumber: 'Type the discount percent first, then press "Disc %"',
            errFixedNeedsNumber: 'Type the discount amount first, then press "Fixed Disc"',
            errAddFirst: 'Press = to add the product first',
            errPctRange: 'Discount must be below 100%',
            errNoProducts: 'Add a product first',
            errReverseNeeds: 'Type the final amount the client wants, then press "Final Price"',
            errReverseHigh: 'Amount is higher than the original price',
            reverseDone: 'Discount set so the total is',
            copied: 'Receipt copied ✅',
            groupAdded: 'New group started',
            undone: 'Last line undone',
            vatOn: 'VAT on',
            vatOff: 'VAT off',
            shortcuts: 'Keyboard: digits · * quantity · Enter add · % discount · Delete clear · Esc exit'
        }
    };

    // ---------- input state (local to this view) ----------
    let buffer = '';          // digits being typed
    let pendingPrice = null;  // price waiting for a quantity after ×
    let lastAddedKey = null;  // used to animate the newest tape line

    const L = () => (state.language === 'en' ? 'en' : 'ar');
    const t = key => T[L()][key];
    const fmt = n => formatNumber(Number(n) || 0);
    const num = v => {
        const n = parseFloat(toEnglishDigits(String(v === undefined || v === null ? '' : v)).replace(/,/g, ''));
        return isNaN(n) ? 0 : n;
    };
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    // ---------- pure computation, same rules as calculate() ----------
    function compute() {
        let original = 0, net = 0;
        const groups = (state.groups || []).map((g, gi) => {
            const products = (g.products || []).filter(p => num(p.price) > 0);
            const totalQty = products.reduce((s, p) => s + (num(p.quantity) || 0), 0);
            let gOriginal = 0;
            const lines = [];
            products.forEach((p, pi) => {
                const price = num(p.price), qty = num(p.quantity) || 0;
                const total = price * qty;
                gOriginal += total;
                lines.push({ kind: 'product', key: 'p' + p.id, name: (p.name || '').trim() || `${t('item')} ${pi + 1}`, price, qty, total });
            });
            let current = gOriginal;
            let pctCount = 0;
            if (gOriginal > 0) {
                (g.discounts || []).forEach(d => {
                    const start = current;
                    let amount;
                    let label;
                    if (d.type === 'percent') {
                        pctCount++;
                        amount = preciseRound(start * ((Number(d.value) || 0) / 100));
                        label = `${t('disc')} ${formatNumberForVatLabel(Number(d.value) || 0)}%`;
                    } else {
                        amount = preciseRound((Number(d.value) || 0) * totalQty);
                        label = `${t('disc')} ${fmt(d.value)} ${t('perUnit')}` + (totalQty > 1 ? ` × ${totalQty}` : '');
                    }
                    current = Math.max(0, preciseRound(start - amount));
                    lines.push({ kind: 'discount', key: 'd' + d.id, label, amount });
                });
            }
            const effective = gOriginal > 0 ? ((gOriginal - current) / gOriginal) * 100 : 0;
            original += gOriginal;
            net += current;
            return {
                id: g.id,
                name: (g.name || '').trim() || `${t('group')} ${gi + 1}`,
                lines,
                original: gOriginal,
                net: current,
                showEffective: (g.discounts || []).length > 1 && gOriginal > 0,
                effective,
                discountCount: (g.discounts || []).length,
                hasPct: pctCount > 0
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
    function currentGroup() {
        if (!state.groups || state.groups.length === 0) {
            state.groups = [{ id: generateId(), name: getGroupName(0, L()), products: [], discounts: [], activePresetId: '', collapsed: false }];
        }
        return state.groups[state.groups.length - 1];
    }

    function isBlankProduct(p) {
        return !(p.name && String(p.name).trim()) && !(num(p.price) > 0);
    }

    function commit(toastMsg) {
        saveState();
        renderGroups();
        calculate();
        render();
        if (toastMsg) showToast(toastMsg);
    }

    function addProduct(price, qty) {
        const g = currentGroup();
        g.products = (g.products || []).filter(p => !isBlankProduct(p));
        const id = generateId();
        g.products.push({ id, name: '', price, quantity: qty });
        lastAddedKey = 'p' + id;
        commit();
    }

    function addDiscount(type, value) {
        const g = currentGroup();
        const hasProducts = (g.products || []).some(p => num(p.price) > 0);
        if (!hasProducts) return flash(t('errNoProducts'));
        g.discounts = g.discounts || [];
        const id = generateId();
        g.discounts.push({ id, type, value });
        g.activePresetId = '';
        lastAddedKey = 'd' + id;
        commit();
    }

    function newGroup() {
        const g = currentGroup();
        if (!(g.products || []).some(p => num(p.price) > 0)) return flash(t('errNoProducts'));
        const idx = state.groups.length;
        state.groups.push({ id: generateId(), name: getGroupName(idx, L()), products: [], discounts: [], activePresetId: '', collapsed: false });
        commit(t('groupAdded'));
    }

    function undo() {
        if (buffer) { buffer = buffer.slice(0, -1); return render(); }
        if (pendingPrice !== null) { buffer = String(pendingPrice); pendingPrice = null; return render(); }
        const g = currentGroup();
        const products = (g.products || []).filter(p => !isBlankProduct(p));
        if ((g.discounts || []).length > 0) {
            g.discounts.pop();
        } else if (products.length > 0) {
            g.products = products.slice(0, -1);
        } else if (state.groups.length > 1) {
            state.groups.pop();
        } else {
            return;
        }
        commit(t('undone'));
    }

    function toggleVat() {
        state.applyVat = !state.applyVat;
        if (typeof applyVatCheckbox !== 'undefined' && applyVatCheckbox) applyVatCheckbox.checked = state.applyVat;
        commit(state.applyVat ? t('vatOn') : t('vatOff'));
    }

    function reverse() {
        const target = num(buffer);
        const r = compute();
        if (!(target > 0)) return flash(t('errReverseNeeds'));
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

    // ---------- key handling ----------
    function press(k) {
        if (navigator.vibrate) { try { navigator.vibrate(8); } catch (e) { /* ignore */ } }
        if (/^[0-9]$/.test(k) || k === '00') {
            if (buffer.replace('.', '').length >= 12) return;
            if (buffer === '0' && k !== '.') buffer = '';
            buffer += (k === '00' && buffer === '') ? '0' : k;
            return render();
        }
        switch (k) {
            case '.':
                if (!buffer.includes('.')) buffer = (buffer || '0') + '.';
                return render();
            case 'back': return undo();
            case 'clear': {
                buffer = ''; pendingPrice = null;
                const btn = document.getElementById('btnResetCalculation');
                if (btn) btn.click();
                return render();
            }
            case 'times': {
                if (!buffer) return flash(t('hintStart'));
                if (pendingPrice !== null) return flash(t('errAddFirst'));
                pendingPrice = num(buffer); buffer = '';
                return render();
            }
            case 'add': {
                if (pendingPrice !== null) {
                    const qty = buffer ? num(buffer) : 1;
                    const price = pendingPrice;
                    pendingPrice = null; buffer = '';
                    if (price > 0 && qty > 0) addProduct(price, qty); else render();
                    return;
                }
                if (buffer) {
                    const price = num(buffer); buffer = '';
                    if (price > 0) addProduct(price, 1); else render();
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
                return addDiscount('percent', v);
            }
            case 'fixed': {
                if (pendingPrice !== null) return flash(t('errAddFirst'));
                if (!buffer) return flash(t('errFixedNeedsNumber'));
                const v = num(buffer);
                buffer = '';
                if (v > 0) return addDiscount('fixed', v);
                return render();
            }
            case 'group':
                if (pendingPrice !== null || buffer) return flash(t('errAddFirst'));
                return newGroup();
            case 'vat': return toggleVat();
            case 'reverse':
                if (pendingPrice !== null) return flash(t('errAddFirst'));
                return reverse();
            case 'copy': return copyReceipt();
            case 'share': return shareReceipt();
        }
    }

    function flash(msg) {
        const el = document.getElementById('cmHint');
        if (el) {
            el.textContent = msg;
            el.classList.remove('cm-hint-warn');
            void el.offsetWidth;
            el.classList.add('cm-hint-warn');
        }
        const disp = document.getElementById('cmDisplay');
        if (disp) { disp.classList.remove('cm-shake'); void disp.offsetWidth; disp.classList.add('cm-shake'); }
    }

    // ---------- receipt text (copy / WhatsApp) ----------
    function receiptText() {
        const r = compute();
        const cur = getActiveCurrency();
        const out = [`🧾 ${translations[L()].title || ''}`.trim(), '━━━━━━━━━━━━━━'];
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
        out.push('━━━━━━━━━━━━━━', `${t('grand')}: ${fmt(r.final)} ${cur}`);
        return out.join('\n');
    }

    function copyReceipt() {
        const r = compute();
        if (!(r.original > 0)) return flash(t('errNoProducts'));
        const text = receiptText();
        const done = () => showToast(t('copied'));
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
        } else fallbackCopy(text, done);
    }

    function fallbackCopy(text, done) {
        const ta = document.createElement('textarea');
        ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (e) { /* ignore */ }
        ta.remove();
    }

    function shareReceipt() {
        const r = compute();
        if (!(r.original > 0)) return flash(t('errNoProducts'));
        if (typeof triggerUsageStats === 'function') triggerUsageStats();
        window.open('https://api.whatsapp.com/send?text=' + encodeURIComponent(receiptText()), '_blank', 'noopener');
    }

    // ---------- rendering ----------
    function render() {
        const root = document.getElementById('calcModeOverlay');
        if (!root || root.hidden) return;
        const r = compute();
        const cur = getActiveCurrency();
        const g = state.groups[state.groups.length - 1];
        const gr = r.groups[r.groups.length - 1] || { discountCount: 0 };

        // static labels
        root.querySelectorAll('[data-cm]').forEach(el => { el.textContent = t(el.getAttribute('data-cm')); });
        root.setAttribute('dir', L() === 'ar' ? 'rtl' : 'ltr');
        document.getElementById('cmLang').textContent = L() === 'ar' ? 'EN' : 'ع';

        // annunciators
        const vatEl = document.getElementById('cmAnnVat');
        vatEl.textContent = `${t('vat')} ${formatNumberForVatLabel(state.vatRate)}%`;
        vatEl.classList.toggle('on', !!state.applyVat);
        document.getElementById('cmAnnGroup').textContent = `${t('group')} ${state.groups.length}`;
        document.getElementById('cmAnnGroup').classList.toggle('on', state.groups.length > 1);
        const discEl = document.getElementById('cmAnnDisc');
        discEl.textContent = `${t('discounts')} ${gr.discountCount}`;
        discEl.classList.toggle('on', gr.discountCount > 0);
        document.getElementById('cmCurrency').textContent = cur;

        // expression + big number
        const expr = document.getElementById('cmExpr');
        const big = document.getElementById('cmBig');
        const label = document.getElementById('cmBigLabel');
        const sub = document.getElementById('cmSub');
        const hint = document.getElementById('cmHint');
        const typing = buffer !== '' || pendingPrice !== null;
        if (pendingPrice !== null) {
            expr.textContent = `${fmt(pendingPrice)} ×`;
        } else {
            expr.textContent = r.original > 0 ? `${fmt(r.original)} − ${fmt(r.saved)}` : '';
        }
        if (typing) {
            label.textContent = pendingPrice !== null ? (L() === 'ar' ? 'الكمية' : 'Quantity') : t('typing');
            big.textContent = buffer ? formatTyping(buffer) : (pendingPrice !== null ? '1' : '0');
            big.classList.add('typing');
        } else {
            label.textContent = state.applyVat ? t('totalVat') : t('totalNoVat');
            big.textContent = fmt(r.final);
            big.classList.remove('typing');
        }
        sub.innerHTML = r.saved > 0
            ? `${t('saved')} <b>${fmt(r.saved)}</b> · <b>${r.savedPct.toFixed(2)}%</b>`
            : '&nbsp;';
        hint.classList.remove('cm-hint-warn');
        hint.textContent = pendingPrice !== null ? t('hintQty') : (r.original > 0 ? t('hintNext') : t('hintStart'));

        // key states
        document.getElementById('cmKeyVat').classList.toggle('active', !!state.applyVat);

        renderTape(r, cur);
    }

    function formatTyping(b) {
        const [i, d] = b.split('.');
        const int = Number(i || '0').toLocaleString('en-US');
        return d !== undefined ? `${int}.${d}` : int;
    }

    function renderTape(r, cur) {
        const tape = document.getElementById('cmTapeBody');
        const rows = [];
        const multi = r.groups.length > 1;
        let any = false;
        r.groups.forEach((g, gi) => {
            if (multi) rows.push(`<div class="cm-t-group"><span>${esc(g.name)}</span></div>`);
            g.lines.forEach(l => {
                any = true;
                const isNew = l.key === lastAddedKey ? ' cm-new' : '';
                if (l.kind === 'product') {
                    rows.push(`<div class="cm-t-row${isNew}"><div class="cm-t-main"><span class="cm-t-name">${esc(l.name)}</span><span class="cm-t-val">${fmt(l.total)}</span></div><div class="cm-t-meta">${fmt(l.price)} × ${l.qty}</div></div>`);
                } else {
                    rows.push(`<div class="cm-t-row cm-t-disc${isNew}"><div class="cm-t-main"><span class="cm-t-name">${esc(l.label)}</span><span class="cm-t-val">−${fmt(l.amount)}</span></div></div>`);
                }
            });
            if (g.lines.length) {
                if (g.showEffective) rows.push(`<div class="cm-t-eff">${t('effective')} <b>${g.effective.toFixed(2)}%</b></div>`);
                rows.push(`<div class="cm-t-sub"><span>${multi ? esc(g.name) : t('subtotal')}</span><span>${fmt(g.net)}</span></div>`);
            } else if (multi && gi === r.groups.length - 1) {
                rows.push(`<div class="cm-t-placeholder">…</div>`);
            }
        });
        if (pendingPrice !== null || buffer) {
            const line = pendingPrice !== null ? `${fmt(pendingPrice)} × ${buffer ? formatTyping(buffer) : '_'}` : `${formatTyping(buffer)}`;
            rows.push(`<div class="cm-t-pending"><span>${line}</span><span class="cm-caret"></span></div>`);
        }
        if (!any && !(pendingPrice !== null || buffer)) {
            rows.push(`<div class="cm-t-empty">${t('empty')}</div>`);
        }
        if (any) {
            const foot = [];
            if (state.applyVat) {
                foot.push(`<div class="cm-t-foot-row"><span>${t('beforeVat')}</span><span>${fmt(r.net)}</span></div>`);
                foot.push(`<div class="cm-t-foot-row"><span>${t('vatLine')} ${formatNumberForVatLabel(state.vatRate)}%</span><span>${fmt(r.vat)}</span></div>`);
            }
            foot.push(`<div class="cm-t-total"><span>${t('grand')}</span><span>${fmt(r.final)} <small>${esc(cur)}</small></span></div>`);
            rows.push(`<div class="cm-t-foot">${foot.join('')}</div>`);
        }
        tape.innerHTML = rows.join('');
        const scroller = document.getElementById('cmTapeScroll');
        if (scroller) scroller.scrollTop = scroller.scrollHeight;
        lastAddedKey = null;
    }

    // ---------- open / close ----------
    function open(save = true) {
        const root = document.getElementById('calcModeOverlay');
        if (!root) return;
        root.hidden = false;
        document.body.classList.add('calc-mode-open');
        if (save) safeSetLocalStorage(MODE_KEY, 'calc');
        render();
    }

    function close() {
        const root = document.getElementById('calcModeOverlay');
        if (!root) return;
        root.hidden = true;
        document.body.classList.remove('calc-mode-open');
        safeSetLocalStorage(MODE_KEY, 'detailed');
        buffer = ''; pendingPrice = null;
        const toggle = document.getElementById('btnCalcModeToggle');
        if (toggle) toggle.focus({ preventScroll: true });
    }

    function setup() {
        const root = document.getElementById('calcModeOverlay');
        const toggle = document.getElementById('btnCalcModeToggle');
        if (!root || !toggle) return;

        const updateToggleLabel = () => {
            const span = toggle.querySelector('span');
            if (span) span.textContent = t('toggle');
        };
        updateToggleLabel();
        document.querySelectorAll('#btnLangAr, #btnLangEn').forEach(b => b.addEventListener('click', () => setTimeout(() => { updateToggleLabel(); render(); }, 0)));

        toggle.addEventListener('click', () => open());
        document.getElementById('cmBack').addEventListener('click', close);
        document.getElementById('cmLang').addEventListener('click', () => {
            const target = document.getElementById(L() === 'ar' ? 'btnLangEn' : 'btnLangAr');
            if (target) target.click();
        });
        root.querySelectorAll('[data-key]').forEach(btn => {
            btn.addEventListener('click', () => press(btn.getAttribute('data-key')));
        });

        document.addEventListener('keydown', e => {
            if (root.hidden) return;
            const openModal = Array.from(document.querySelectorAll('.modal-overlay')).some(m => m.style.display && m.style.display !== 'none');
            if (openModal) return;
            if (e.ctrlKey || e.metaKey || e.altKey) return;
            const map = { Enter: 'add', '=': 'add', '+': 'add', '*': 'times', x: 'times', X: 'times', '%': 'pct', Backspace: 'back', Delete: 'clear', '.': '.', ',': '.', g: 'group', G: 'group', t: 'vat', T: 'vat' };
            let k = null;
            if (/^[0-9]$/.test(e.key)) k = e.key;
            else if (/^[٠-٩]$/.test(e.key)) k = String('٠١٢٣٤٥٦٧٨٩'.indexOf(e.key));
            else if (e.key === 'Escape') { e.preventDefault(); return close(); }
            else k = map[e.key] || null;
            if (k) {
                e.preventDefault();
                const btn = root.querySelector(`[data-key="${k === '.' ? '.' : k}"]`);
                if (btn) { btn.classList.add('pressed'); setTimeout(() => btn.classList.remove('pressed'), 120); }
                press(k);
            }
        });

        if (safeGetLocalStorage(MODE_KEY) === 'calc') open(false);
    }

    window.addEventListener('DOMContentLoaded', setup);
    window.CalcMode = { open, close, render };
})();
