// =====================================================================
// أدوات المشاركة — Share tools
// - Build PDFs directly (no print dialog): from canvases, or from a page element via html2canvas.
// - Upload a PDF to the calculator server and open WhatsApp (Web on computers, the app on phones)
//   straight away with a message that carries the PDF link. Links last 30 days.
// =====================================================================
(function () {
    'use strict';

    const isAr = () => !(window.state && state.language === 'en');
    const T = {
        preparing: () => isAr() ? 'جاري تجهيز ملف PDF وفتح واتساب…' : 'Preparing the PDF and opening WhatsApp…',
        failed: () => isAr() ? 'تعذّر رفع الملف، فتم حفظه على جهازك. أرفقه في واتساب يدوياً.' : 'Could not upload the file, so it was saved to your device. Attach it in WhatsApp yourself.',
        downloaded: () => isAr() ? 'تم حفظ ملف PDF ✅' : 'PDF saved ✅',
        linkNote: () => isAr() ? 'رابط الملف (صالح 30 يوماً):' : 'File link (valid for 30 days):',
        fileReady: () => isAr() ? 'ملف PDF جاهز' : 'PDF ready',
        tapToShare: () => isAr() ? 'اضغط للمشاركة في واتساب' : 'Tap to share to WhatsApp',
        building: () => isAr() ? 'جاري تجهيز ملف PDF…' : 'Preparing the PDF…',
        imgCopied: () => isAr() ? 'تم نسخ الصورة ✅' : 'Image copied ✅',
        imgHowTo: () => isAr() ? 'في واتساب ويب افتح محادثة العميل، ثم اضغط <span dir="ltr" style="unicode-bidi:isolate"><kbd>Ctrl</kbd> + <kbd>V</kbd></span> لإرفاق الصورة، ثم إرسال.' : 'In WhatsApp Web open the customer chat, press <span dir="ltr" style="unicode-bidi:isolate"><kbd>Ctrl</kbd> + <kbd>V</kbd></span> to attach the image, then send.',
        imgSavedHowTo: () => isAr() ? 'تم حفظ الصورة على جهازك. في واتساب ويب اسحبها إلى محادثة العميل ثم إرسال.' : 'The image was saved. In WhatsApp Web drag it into the customer chat, then send.',
        ok: () => isAr() ? 'حسناً' : 'OK'
    };

    // ---------- PDF from one or more canvases (A4 width, pages follow the content) ----------
    function canvasesToPdf(canvases) {
        const enc = s => new TextEncoder().encode(s);
        const parts = [];
        let len = 0;
        const offsets = [];
        const push = b => { parts.push(b); len += b.length; };
        const obj = (n, chunks) => { offsets[n] = len; push(enc(`${n} 0 obj\n`)); chunks.forEach(push); push(enc('\nendobj\n')); };
        push(enc('%PDF-1.4\n%ÿÿ\n'));
        const pw = 595.28;
        const n = canvases.length;
        // objects: 1 catalog, 2 pages, then per page: page, image, content
        const kids = canvases.map((c, i) => `${3 + i * 3} 0 R`).join(' ');
        obj(1, [enc('<< /Type /Catalog /Pages 2 0 R >>')]);
        obj(2, [enc(`<< /Type /Pages /Kids [${kids}] /Count ${n} >>`)]);
        canvases.forEach((c, i) => {
            const pageN = 3 + i * 3, imgN = pageN + 1, contN = pageN + 2;
            const ph = +(pw * c.height / c.width).toFixed(2);
            const bin = atob(c.toDataURL('image/jpeg', 0.9).split(',')[1]);
            const img = new Uint8Array(bin.length);
            for (let k = 0; k < bin.length; k++) img[k] = bin.charCodeAt(k);
            const content = `q ${pw} 0 0 ${ph} 0 0 cm /Im${i} Do Q`;
            obj(pageN, [enc(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Im${i} ${imgN} 0 R >> >> /Contents ${contN} 0 R >>`)]);
            obj(imgN, [enc(`<< /Type /XObject /Subtype /Image /Width ${c.width} /Height ${c.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.length} >>\nstream\n`), img, enc('\nendstream')]);
            obj(contN, [enc(`<< /Length ${content.length} >>\nstream\n${content}\nendstream`)]);
        });
        const total = 3 + n * 3;
        const xref = len;
        let x = `xref\n0 ${total}\n0000000000 65535 f \n`;
        for (let k = 1; k < total; k++) x += String(offsets[k]).padStart(10, '0') + ' 00000 n \n';
        push(enc(x + `trailer\n<< /Size ${total} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`));
        return new Blob(parts, { type: 'application/pdf' });
    }

    // split a tall canvas into A4-proportioned pages
    function splitToPages(canvas) {
        const pageH = Math.round(canvas.width * 841.89 / 595.28);
        if (canvas.height <= pageH * 1.05) return [canvas];
        const src = canvas.getContext('2d');
        // cut where a whole row is one colour (the gap between two blocks), looking up to 30% of a page above
        // the natural cut, so a table, a total box or a group card is not sliced in half (2026-12-24)
        const findCut = (limit) => {
            const look = Math.min(Math.round(pageH * 0.3), limit - 1);
            if (look < 10) return limit;
            let data;
            try { data = src.getImageData(0, limit - look, canvas.width, look).data; } catch (e) { return limit; }
            const w = canvas.width, step = 3;
            for (let r = look - 1; r >= 0; r--) {
                const o = r * w * 4;
                const r0 = data[o], g0 = data[o + 1], b0 = data[o + 2];
                let same = true;
                for (let x = step; x < w; x += step) {
                    const i = o + x * 4;
                    if (Math.abs(data[i] - r0) > 6 || Math.abs(data[i + 1] - g0) > 6 || Math.abs(data[i + 2] - b0) > 6) { same = false; break; }
                }
                if (same) return limit - look + r + 1;
            }
            return limit;
        };
        const pages = [];
        let y = 0;
        while (y < canvas.height) {
            let h = Math.min(pageH, canvas.height - y);
            if (y + h < canvas.height) h = findCut(y + h) - y;
            if (h < pageH * 0.5) h = Math.min(pageH, canvas.height - y);
            const p = document.createElement('canvas');
            p.width = canvas.width; p.height = h;
            const ctx = p.getContext('2d');
            ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, p.width, h);
            ctx.drawImage(canvas, 0, y, canvas.width, h, 0, 0, canvas.width, h);
            pages.push(p);
            y += h;
        }
        return pages;
    }

    // ---------- page element -> canvas (html2canvas, loaded only when needed) ----------
    let h2cPromise = null;
    function loadHtml2canvas() {
        if (window.html2canvas) return Promise.resolve(window.html2canvas);
        if (!h2cPromise) {
            h2cPromise = new Promise((resolve, reject) => {
                const s = document.createElement('script');
                s.src = 'vendor/html2canvas.min.js';
                s.onload = () => resolve(window.html2canvas);
                s.onerror = () => { h2cPromise = null; reject(new Error('html2canvas_load_failed')); };
                document.head.appendChild(s);
            });
        }
        return h2cPromise;
    }

    async function elementToCanvas(el) {
        const h2c = await loadHtml2canvas();
        try { await document.fonts.ready; } catch (e) { /* ignore */ }
        const marker = 'pdf-src-' + Date.now();
        el.setAttribute('data-pdf-src', marker);
        try {
            return await h2c(el, {
                scale: 2,
                backgroundColor: '#ffffff',
                useCORS: true,
                logging: false,
                windowWidth: 900,
                onclone: doc => {
                    doc.body.classList.add('html2pdf-active');
                    const c = doc.querySelector(`[data-pdf-src="${marker}"]`);
                    if (!c) return;
                    c.style.maxHeight = 'none';
                    c.style.overflow = 'visible';
                    c.style.width = '820px';
                    let p = c.parentElement;
                    while (p && p !== doc.body) { p.style.transform = 'none'; p.style.animation = 'none'; p.style.maxHeight = 'none'; p.style.overflow = 'visible'; p = p.parentElement; }
                }
            });
        } finally {
            el.removeAttribute('data-pdf-src');
        }
    }

    async function elementToPdf(el) {
        return canvasesToPdf(splitToPages(await elementToCanvas(el)));
    }

    // ---------- files, phone numbers, WhatsApp ----------
    function download(blob, name) {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = name;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    }

    function normalizePhone(v) {
        let p = String(v || '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g, '');
        if (p.startsWith('00')) p = p.slice(2);
        if (p.startsWith('05') && p.length === 10) p = '966' + p.slice(1);
        else if (p.startsWith('5') && p.length === 9) p = '966' + p;
        return p;
    }

    const isMobile = () => /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '');

    function whatsappUrl(phone, text) {
        const q = (phone ? `phone=${phone}&` : '') + `text=${encodeURIComponent(text)}`;
        return (isMobile() ? 'https://api.whatsapp.com/send?' : 'https://web.whatsapp.com/send?') + q;
    }

    function blobToBase64(blob) {
        return new Promise((resolve, reject) => {
            const r = new FileReader();
            r.onload = () => resolve(String(r.result).split(',')[1]);
            r.onerror = reject;
            r.readAsDataURL(blob);
        });
    }

    async function uploadPdf(blob, name) {
        const data = await blobToBase64(blob);
        const res = await apiRequest('/api/share', { method: 'POST', body: { data, name } });
        if (!res || !res.url) throw new Error('no_url');
        return res.url;
    }

    // Call this directly inside a click handler: the WhatsApp tab is opened at once (so browsers
    // do not block it) and pointed at WhatsApp when the PDF link is ready.
    // opts: { makePdf: async () => Blob, name, phone, message }
    function sendPdfToWhatsApp(opts) {
        let win = null;
        try { win = window.open('', '_blank'); } catch (e) { win = null; }
        if (win) {
            try {
                win.document.write(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:Tahoma,sans-serif;display:grid;place-items:center;height:90vh;margin:0;background:#0b141a;color:#e9edef" dir="${isAr() ? 'rtl' : 'ltr'}"><div style="text-align:center"><div style="font-size:42px">📄➜🟢</div><p style="font-size:18px">${T.preparing()}</p></div></body>`);
            } catch (e) { /* ignore */ }
        }
        if (typeof showToast === 'function') showToast(T.preparing());
        (async () => {
            let blob = null;
            try {
                blob = await opts.makePdf();
                const url = opts.upload ? await opts.upload(blob) : await uploadPdf(blob, opts.name);
                const text = `${opts.message}\n\n📄 ${T.linkNote()}\n${url}`;
                const target = whatsappUrl(normalizePhone(opts.phone), text);
                if (typeof triggerUsageStats === 'function') triggerUsageStats();
                if (win && !win.closed) win.location.href = target;
                else window.location.href = target;
            } catch (e) {
                console.error('sendPdfToWhatsApp', e);
                if (win && !win.closed) win.close();
                if (blob) download(blob, opts.name);
                if (typeof showToast === 'function') showToast(T.failed());
            }
        })();
    }

    // Phones: send the PDF file itself through the system share sheet (pick WhatsApp there).
    // If the browser needs a fresh tap after the file is built, a "tap to share" button appears.
    // Where files cannot be shared (most computers), the file is saved instead.
    async function sharePdfFile(opts) {
        if (typeof showToast === 'function') showToast(T.building());
        let blob;
        try { blob = await opts.makePdf(); }
        catch (e) { console.error(e); if (typeof showToast === 'function') showToast(isAr() ? 'تعذّر إنشاء ملف PDF' : 'Could not create the PDF'); return; }
        const file = new File([blob], opts.name, { type: 'application/pdf' });
        const canFiles = !!(navigator.canShare && navigator.canShare({ files: [file] }));
        if (!canFiles) { download(blob, opts.name); if (typeof showToast === 'function') showToast(T.downloaded()); return; }
        const doShare = async () => {
            await navigator.share({ files: [file], title: opts.name, text: opts.message || '' });
            if (typeof triggerUsageStats === 'function') triggerUsageStats();
        };
        try { await doShare(); }
        catch (e) {
            if (e && e.name === 'AbortError') return;
            if (e && e.name === 'NotAllowedError') return showShareButton(doShare);
            console.error(e); download(blob, opts.name);
        }
    }

    function showShareButton(doShare) {
        let box = document.getElementById('stShareReady');
        if (box) box.remove();
        box = document.createElement('div');
        box.id = 'stShareReady';
        box.className = 'st-share-ready';
        box.innerHTML = `<div class="st-share-card"><div class="st-share-icon">📄</div><b>${T.fileReady()}</b><button type="button" class="st-share-go"><span>🟢</span> ${T.tapToShare()}</button><button type="button" class="st-share-x" aria-label="close">×</button></div>`;
        document.body.appendChild(box);
        box.querySelector('.st-share-go').addEventListener('click', async () => {
            box.remove();
            try { await doShare(); } catch (e) { /* user cancelled */ }
        });
        box.querySelector('.st-share-x').addEventListener('click', () => box.remove());
    }

    // Computers: copy the image to the clipboard and open WhatsApp Web; the user pastes it (Ctrl+V) in the chat.
    // If copying images is not supported, the image is saved and the user drags it in.
    async function shareImageDesktop(blob, name) {
        let copied = false;
        try {
            if (navigator.clipboard && window.ClipboardItem) {
                await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
                copied = true;
            }
        } catch (e) { copied = false; }
        if (!copied) download(blob, name);
        if (typeof triggerUsageStats === 'function') triggerUsageStats();
        try { window.open('https://web.whatsapp.com/', 'dahmashy_whatsapp_web'); } catch (e) { /* ignore */ }
        showNotice(copied ? T.imgCopied() : '📥', copied ? T.imgHowTo() : T.imgSavedHowTo());
    }

    function showNotice(title, html) {
        let box = document.getElementById('stNotice');
        if (box) box.remove();
        box = document.createElement('div');
        box.id = 'stNotice';
        box.className = 'st-notice';
        box.setAttribute('dir', isAr() ? 'rtl' : 'ltr');
        box.innerHTML = `<div class="st-notice-card"><div class="st-notice-icon">🟢</div><div class="st-notice-text"><b>${title}</b><p>${html}</p></div><button type="button" class="st-notice-ok">${T.ok()}</button></div>`;
        document.body.appendChild(box);
        const close = () => box.remove();
        box.querySelector('.st-notice-ok').addEventListener('click', close);
        setTimeout(close, 15000);
    }

    async function downloadPdf(makePdf, name) {
        const blob = await makePdf();
        download(blob, name);
        if (typeof showToast === 'function') showToast(T.downloaded());
        return blob;
    }

    const stamp = () => new Date().toISOString().slice(0, 16).replace(/[-T:]/g, '');

    window.ShareTools = { blobToBase64, sharePdfFile, shareImageDesktop, isMobile, canvasesToPdf, splitToPages, elementToCanvas, elementToPdf, download, downloadPdf, normalizePhone, whatsappUrl, uploadPdf, sendPdfToWhatsApp, stamp };
})();
