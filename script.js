$(document).ready(function(){

    // jQuery 
    $("#changeBtn").click(function(){

        // DOM Traversal
        $(this).parent().find(".info").text("Text changed using jQuery selectors and DOM traversal.").css("color","blue");

    });

    // AJAX (uses a local placeholder `user.json` with a fallback)
    $("#loadBtn").click(function(){

        $.ajax({

            url: "user.json",
            method: "GET",
            dataType: "json",

            success: function(data){

                $("#result").html(
                    "<h3>User Data</h3>" +
                    "<p><b>Name:</b> " + data.name + "</p>" +
                    "<p><b>Email:</b> " + data.email + "</p>" +
                    "<p><b>City:</b> " + (data.address && data.address.city ? data.address.city : "") + "</p>"
                );

            },

        });

    });

});