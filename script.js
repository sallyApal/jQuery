$(document).ready(function() {

    $("#toggle-btn").click(function() {
        $("#display-box").toggle(300); 
    });

    $("#fade-btn").click(function() {
        $("#display-box").fadeToggle(500);
    });

    $("#slide-btn").click(function() {
        $("#display-box").slideToggle(500);
    });

    $("#class-btn").click(function() {
        $("#display-box").toggleClass("special-style");
        
        if($("#display-box").hasClass("special-style")) {
            $("#display-box").text("Styled & Modified!");
        } else {
            $("#display-box").text("jQuery Target Box");
        }
    });

});