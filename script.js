// التأكد من أن الصفحة تم تحميلها بالكامل قبل تنفيذ أكواد jQuery
$(document).ready(function() {

    // 1. تأثير الإخفاء والإظهار الفوري (Toggle)
    $("#toggle-btn").click(function() {
        $("#display-box").toggle(300); // يختفي ويظهر خلال 300 ملي ثانية
    });

    // 2. تأثير التلاشي بالشفافية (Fade)
    $("#fade-btn").click(function() {
        $("#display-box").fadeToggle(500); // تلاشي ناعم وإعادة ظهور
    });

    // 3. تأثير الانزلاق الرأسي (Slide)
    $("#slide-btn").click(function() {
        $("#display-box").slideToggle(500); // إخفاء بالانزلاق لأعلى وإظهار لأسفل
    });

    // 4. السلايد الأخير: إضافة وتعديل الكلاسات والـ CSS والنصوص ديناميكياً
    $("#class-btn").click(function() {
        // إضافة أو حذف الكلاس المنسق بالـ CSS بسطر واحد واختصار مذهل
        $("#display-box").toggleClass("special-style");
        
        // استخدام دالة .text() لتغيير المحتوى النصي ديناميكياً بناءً على تفعيل الكلاس
        if($("#display-box").hasClass("special-style")) {
            $("#display-box").text("Styled & Modified!");
        } else {
            $("#display-box").text("jQuery Target Box");
        }
    });

});