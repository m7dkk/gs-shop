// استدعاء زر القائمة المنسدلة من ملف HTML وتخزينه في متغير
const menuBtn = document.getElementById('menu-btn');

// استدعاء عنصر قائمة التنقل (nav) وتخزينه في متغير
const mainNav = document.getElementById('main-nav');

// إضافة مستمع حدث (Event Listener) عند النقر على زر القائمة
menuBtn.addEventListener('click', function () {
    // تبديل إضافة أو إزالة كلاس 'active' لإظهار أو إخفاء القائمة في شاشات الجوال
    mainNav.classList.toggle('active');
});

// استدعاء نموذج التواصل (Form) من ملف HTML
const contactForm = document.getElementById('contact-form');

// استدعاء عنصر الفقرة الخاص بعرض رسائل الخطأ أو النجاح للمستخدم
const feedback = document.getElementById('form-feedback');

// إضافة مستمع حدث عند محاولة إرسال النموذج (Submit)
contactForm.addEventListener('submit', function (event) {
    // منع الصفحة من إعادة التحميل التلقائي عند الضغط على زر الإرسال
    event.preventDefault();

    // جلب قيمة حقل الاسم وإزالة المسافات الزائدة من البداية والنهاية
    const name = document.getElementById('name').value.trim();

    // جلب قيمة حقل البريد الإلكتروني وإزالة المسافات الزائدة
    const email = document.getElementById('email').value.trim();

    // جلب قيمة حقل الموضوع وإزالة المسافات الزائدة
    const subject = document.getElementById('subject').value.trim();

    // جلب قيمة حقل الرسالة وإزالة المسافات الزائدة
    const message = document.getElementById('message').value.trim();

    // التحقق مما إذا كان أحد الحقول الأربعة فارغاً
    if (name === '' || email === '' || subject === '' || message === '') {
        // كتابة نص رسالة الخطأ للمستخدم في حال وجود حقل فارغ
        feedback.textContent = 'يرجى ملء جميع الحقول المطلوبة قبل الإرسال.';
        // إعطاء النص كلاس الخطأ (اللون الأحمر)
        feedback.className = 'feedback-msg error';
        // إيقاف تنفيذ باقي الكود لعدم إرسال النموذج
        return;
    }

    // التحقق من أن البريد الإلكتروني يحتوي على رمز @ ونقطة بشكل صحيح
    if (!email.includes('@') || !email.includes('.')) {
        // عرض رسالة خطأ توضح أن البريد الإلكتروني غير صالح
        feedback.textContent = 'يرجى إدخال عنوان بريد إلكتروني صحيح.';
        // إعطاء النص كلاس الخطأ (اللون الأحمر)
        feedback.className = 'feedback-msg error';
        // إيقاف تنفيذ الكود
        return;
    }

    // في حال نجاح جميع شروط التحقق، يتم عرض رسالة شكر وتأكيد للمستخدم
    feedback.textContent = 'شكراً لك يا ' + name + '، تم استلام رسالتك بنجاح وسنتواصل معك قريباً.';

    // إعطاء النص كلاس النجاح (اللون الأخضر)
    feedback.className = 'feedback-msg success';

    // تفريغ جميع حقول النموذج بعد نجاح عملية الإرسال
    contactForm.reset();
});