$(document).ready(function() {
    // Mobile menu toggle
    $('.hamburger').click(function() {
        $('.nav-menu').toggleClass('active');
        $(this).toggleClass('active');
    });

    // Smooth scroll for anchor links
    $('a[href^="#"]').on('click', function(event) {
        var target = $(this.getAttribute('href'));
        if (target.length) {
            event.preventDefault();
            $('html, body').stop().animate({
                scrollTop: target.offset().top - 80
            }, 1000);
        }
    });

    // Add animation on scroll
    $(window).scroll(function() {
        $('.card, .resume-section-block, .info-section').each(function() {
            var elementTop = $(this).offset().top;
            var elementBottom = elementTop + $(this).outerHeight();
            var viewportTop = $(window).scrollTop();
            var viewportBottom = viewportTop + $(window).height();

            if (elementBottom > viewportTop && elementTop < viewportBottom) {
                $(this).addClass('fade-in');
            }
        });
    });

    // Skill tags hover effect
    $('.skill-tag').hover(
        function() {
            $(this).css('transform', 'scale(1.1)');
        },
        function() {
            $(this).css('transform', 'scale(1)');
        }
    );

    // Form validation (if you add forms later)
    $('form').submit(function(e) {
        var isValid = true;
        $(this).find('input[required], textarea[required]').each(function() {
            if ($(this).val() === '') {
                isValid = false;
                $(this).addClass('error');
            } else {
                $(this).removeClass('error');
            }
        });

        if (!isValid) {
            e.preventDefault();
            alert('Please fill in all required fields.');
        }
    });

    // Print functionality enhancement
    $('.btn-print').click(function() {
        window.print();
    });

    // Active navigation highlighting
    var currentPage = window.location.pathname.split('/').pop();
    $('.nav-menu a').each(function() {
        if ($(this).attr('href') === currentPage || 
            (currentPage === '' && $(this).attr('href') === 'index.html')) {
            $(this).addClass('active');
        }
    });

    // Typing effect for hero text (optional enhancement)
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.textContent = '';
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }

    // Animate numbers (if you have statistics)
    function animateNumbers() {
        $('.number').each(function() {
            var $this = $(this);
            var countTo = $this.attr('data-count');
            
            $({ countNum: $this.text() }).animate({
                countNum: countTo
            }, {
                duration: 2000,
                easing: 'linear',
                step: function() {
                    $this.text(Math.floor(this.countNum));
                },
                complete: function() {
                    $this.text(this.countNum);
                }
            });
        });
    }

    // Trigger number animation when in viewport
    $(window).scroll(function() {
        $('.number').each(function() {
            var elementTop = $(this).offset().top;
            var viewportBottom = $(window).scrollTop() + $(window).height();
            
            if (elementTop < viewportBottom && !$(this).hasClass('animated')) {
                $(this).addClass('animated');
                animateNumbers();
            }
        });
    });

    // Close mobile menu when clicking outside
    $(document).click(function(event) {
        if (!$(event.target).closest('.navbar').length) {
            $('.nav-menu').removeClass('active');
            $('.hamburger').removeClass('active');
        }
    });

    console.log('Portfolio website loaded successfully!');
});

