$(document).ready(function() {
    
    $('.profile-pic').on('click', function() {
        
        let counterSpan = $(this).siblings('.label').find('.count');
        let currentCount = parseInt(counterSpan.text());
        currentCount++;

        // Rule #3: Reset at 6
        if (currentCount === 6) {
            currentCount = 1;
            $(this).css('cursor', 'crosshair');
        } 
        // Rule #2: Wait at 5
        else if (currentCount === 5) {
            $(this).css('cursor', 'wait');
        } 
        // Default
        else {
            $(this).css('cursor', 'crosshair');
        }

        counterSpan.text(currentCount);
    });
});