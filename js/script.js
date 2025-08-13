$(document).ready(function(){
  $('.owl-carousel').owlCarousel({
  loop: true,
  margin: 20,
  nav: true,
  dots: false,
  autoplay: true,
  autoplayTimeout: 3000,
  responsive: {
    0: { items: 1 },
    600: { items: 2 },
    1000: { items: 4 }
  }
});
 AOS.init();

});




  const scrollContainer = document.getElementById('testimonialScroll');
  const dots = document.querySelectorAll('.dot');
  const cardHeight = 310;

  let autoSlideInterval;

  function setActiveDot(index) {
    dots.forEach((dot) => dot.classList.remove('active'));
    dots[index].classList.add('active');
  }

  function updateDots() {
    const index = Math.round(scrollContainer.scrollTop / cardHeight);
    setActiveDot(index);
  }

  function scrollToIndex(index) {
    scrollContainer.scrollTo({ top: index * cardHeight, behavior: 'smooth' });
    setActiveDot(index);
  }

  
  function scrollNext() {
    let currentIndex = Math.round(scrollContainer.scrollTop / cardHeight);
    currentIndex++;
    if (currentIndex >= dots.length) currentIndex = 0;
    scrollToIndex(currentIndex);
  }


  function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    autoSlideInterval = setInterval(scrollNext, 4000);
  }

  
  document.getElementById('scrollUp').addEventListener('click', () => {
    let currentIndex = Math.round(scrollContainer.scrollTop / cardHeight);
    currentIndex--;
    if (currentIndex < 0) currentIndex = dots.length - 1;
    scrollToIndex(currentIndex);
    resetAutoSlide();
  });

  document.getElementById('scrollDown').addEventListener('click', () => {
    scrollNext();
    resetAutoSlide();
  });

  
  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const index = parseInt(dot.dataset.index);
      scrollToIndex(index);
      resetAutoSlide();
    });
  });

  
  autoSlideInterval = setInterval(scrollNext, 4000);
  $(document).ready(function(){

  function animateProgressBar() {
    $('.progress-bar').each(function(){
      var $bar = $(this);
      var target = $bar.data('progress');
      var $text = $bar.closest('.progress-container').find('.progress-text');

      // Check if in viewport
      var barTop = $bar.offset().top;
      var windowBottom = $(window).scrollTop() + $(window).height();

      if (windowBottom > barTop && !$bar.hasClass('animated')) {
        $bar.addClass('animated'); // prevent re-animation

        // Animate bar
        $bar.animate({ width: target + '%' }, 1000);

        // Animate percentage text
        $({countNum: 0}).animate({countNum: target}, {
          duration: 1000,
          easing: 'linear',
          step: function() {
            $text.text(Math.floor(this.countNum) + '% completed');
          },
          complete: function() {
            $text.text(this.countNum + '% completed');
          }
        });
      }
    });
  }

  
  $(window).on('scroll', animateProgressBar);
  animateProgressBar();

});
 $(document).ready(function () {
    $('#loginModal form').on('submit', function (e) {
      e.preventDefault();
      var email = $('#loginEmail').val().trim();
      var password = $('#loginPassword').val().trim();
      var isValid = true;

      
      $('#loginEmail, #loginPassword').removeClass('is-invalid');

      // Validate email
      if (email === '' || !validateEmail(email)) {
        $('#loginEmail').addClass('is-invalid');
        isValid = false;
      }

      
      if (password === '') {
        $('#loginPassword').addClass('is-invalid');
        isValid = false;
      }

      if (isValid) {
        alert('Login successful!');
        var modal = bootstrap.Modal.getInstance(document.getElementById('loginModal'));
        modal.hide();
        this.reset();
      }
    });

    function validateEmail(email) {
      var re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return re.test(email.toLowerCase());
    }
  });
   document.querySelectorAll('.dropdown-item').forEach(item => {
    item.addEventListener('click', function (e) {
      e.preventDefault(); // Prevent link navigation
      document.getElementById('languageDropdown').textContent = this.textContent; // Change button text
    });
  });