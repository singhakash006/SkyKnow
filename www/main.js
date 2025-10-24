$(document).ready(function() {
    // Initialize Textillate on the element with class 'tlt'
    $('.text').textillate({
        loop: true,
        sync: true,
        in: {
            effect: "bounceIn",
        },
        out: {
            effect: "bounceOut",
        }
    });
    var siriWave = new SiriWave({
    container: document.getElementById("siri-container"),
    width: 640,
    height: 200,
    style: "ios9",
    autostart: true,
    amplitude: "1.5",
    speed: "0.2",
    });

     $('.siri-message').textillate({
        loop: true,
        sync: true,
        in: {
            effect: "fadeInUp",
             sync: true,
        },
        out: {
            effect: "fadeOutUp",
             sync: true,
        }
    });
    $('#micBtn').click(function() {
        $('#Oval').attr("hidden", true);
        $('#SiriWave').attr("hidden", false);
        eel.playClickSound();
    });
    });