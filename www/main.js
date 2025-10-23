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
    });