$(window).on("load", function () {
	// Preload
	$("#preload").fadeOut(500);
 });
 
 jQuery(document).ready(function () {
 
	// Counter
	$('.counter').counterUp({
	   delay: 10,
	   time: 1100,
	});
 
	// Magnific Popup Video
	$('.popup-youtube, .popup-vimeo, .popup-gmaps').magnificPopup({
	   disableOn: 700,
	   type: 'iframe',
	   mainClass: 'mfp-fade',
	   removalDelay: 160,
	   preloader: false,
	   fixedContentPos: false
	});
 
	// About Us Tab
	$('.tab-list ul li a').click(function (e) {
	   e.preventDefault();
	});
	$('.tab-list ul  li').each(function (i) {
	   $(this).attr('data-tab', 'tab' + i);
	});
	$('.tab-content > .item-tab').each(function (i) {
	   $(this).attr('data-tab', 'tab' + i);
	});
	$('.tab-list ul li').on('click', function () {
	   var datatab = $(this).data('tab');
	   $('.tab-list ul li').removeClass('active');
	   $(this).addClass('active');
	   $('.tab-content > .item-tab').hide();
	   $('.tab-content > .item-tab[data-tab=' + datatab + ']').show();
	});
 
	// Accordion  FAQ
	$('.wrapper-accordion .content-accordion:first-of-type').show();
	$('.wrapper-accordion h3:first-of-type').children('.fa-solid').removeClass('fa-chevron-down').addClass('fa-chevron-up');
 
	var titleAccordion = $('.wrapper-accordion h3');
	var contentAccordion = $('.content-accordion');
 
 
	titleAccordion.click(function () {
	   var content = $(this).next(contentAccordion);
	   if (content.is(':visible')) {
		  content.slideUp();
		  $(this).children('.fa-solid').removeClass('fa-chevron-up').addClass('fa-chevron-down');
	   } else {
		  contentAccordion.slideUp();
		  content.slideDown();
		  titleAccordion.children('.fa-solid').removeClass('fa-chevron-up').addClass('fa-chevron-down');
		  $(this).children('.fa-solid').removeClass('fa-chevron-down').addClass('fa-chevron-up');
	   }
 
	});
 
	// OWl Carousel Testimonials
	$('.testimonials-carousel').owlCarousel({
	   loop: true,
	   margin: 10,
	   nav: false,
	   dots: true,
	   responsive: {
		  0: {
			 items: 1
		  },
		  600: {
			 items: 1
		  },
		  1000: {
			 items: 1
		  }
	   }
	});
 
 
	// Scroll Top Button
	$('#scroll-top').click(function () {
	   $('body,html').animate({
		  scrollTop: 0
	   }, 800);
	   return false;
	});
 
	// Scroll Top
	$('#scroll-top').hide();
	$(window).scroll(function () {
	   if ($(this).scrollTop() > 50) {
		  $('#scroll-top').fadeIn();
	   } else {
		  $('#scroll-top').fadeOut();
	   }
	});
 
	// Scroll Menu
	$(".menu li").on("click", "a", function (event) {
	   event.preventDefault();
	   var id = $(this).attr('href'),
		  top = $(id).offset().top;
	   $('body,html').animate({
		  scrollTop: top
	   }, 1500);
	});
 
	$("#logo, .wrapper-header-content .btn").on("click", function (event) {
	   event.preventDefault();
	   var id = $(this).attr('href'),
		  top = $(id).offset().top;
	   $('body,html').animate({
		  scrollTop: top
	   }, 1500);
	});
 
	// Scroll Fixed Menu
	$(window).scroll(function () {
	   var headerTop = $('.header-top').height();
	   if ($(this).scrollTop() >= headerTop) {
		  $('.header-bottom').addClass('fixedmenu');
	   } else {
		  $('.header-bottom').removeClass('fixedmenu');
	   }
	});
 
	// Mobile Menu
	$("#openmenu").click(function (event) {
	   event.preventDefault();
	   $("#nav").animate({
		  'left': 0
	   }, 500);
	});
	$("#closemenu").click(function (event) {
	   event.preventDefault();
	   $("#nav").animate({
		  'left': '-320px'
	   }, 500);
	});
 
	// Scroll Mobile Menu
	$(".menu li a[href*=#]").on("click", function () {
	   $("#nav").animate({
		  'left': '-320px'
	   }, 500);
	});
 
	// Ajax  Form
	$('#send').click(function (event) {
	   event.preventDefault();
 
	   var name = $('input[name="name"]').val();
	   var lastname = $('input[name="lastname"]').val();
	   var phone = $('input[name="phone"]').val();
	   var email = $('input[name="email"]').val();
	   var message = $('textarea[name="message"]').val();
 
	   if (name == '' || lastname == '' || phone == '' || email == '' || message == '') {
		  $('.res-form').fadeIn().html('<span class="error">All fields must be filled.</span>');
		  $('input, textarea').focus(function () {
			 $('.res-form').fadeOut();
		  });
	   } else {
		  $.ajax({
			 url: '../contact.php',
			 type: 'POST',
			 data: {
				name: name,
				lastname: lastname,
				phone: phone,
				email: email,
				message: message
			 },
			 dataType: 'html',
			 success: function (data) {
				if (data == 'Send') {
				   $('.res-form').fadeIn().html('<span class="send">Thanks. We will contact you shortly.</span>');
				   $('input[name="name"]').val('');
				   $('input[name="lastname"]').val('');
				   $('input[name="phone"]').val('');
				   $('input[name="email"]').val('');
				   $('textarea[name="message"]').val('');
				}
 
			 }
		  }); // ajax
	   }
	});
 
 }); // ready