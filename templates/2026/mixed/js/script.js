jQuery(function(){

	/*
	-----------------------------------------------------------------
	共通部分
	-----------------------------------------------------------------
	*/

	//スマホ時にツールバーを除いた画面高さ取得
	// 1.関数の定義
	function setHeight() {
		let vh = window.innerHeight * 0.01;
		document.documentElement.style.setProperty('--vh', `${vh}px`);
	}
	function setHeight2() {
		let vh = window.innerHeight * 0.01;
		document.documentElement.style.setProperty('--vh2', `${vh}px`);
	}
	function setHeight3() {
		let vh = window.innerHeight * 0.01;
		document.documentElement.style.setProperty('--vh3', `${vh}px`);
	}
	// 2.初期化
	setHeight();
	setHeight2();
	setHeight3();

	// 3.ブラウザのサイズが変更された時・画面の向きを変えた時に再計算する
	window.addEventListener('resize', setHeight2);
	window.addEventListener('orientationchange', setHeight3);


	let window_w = jQuery(window).width();
	let window_h = jQuery(window).height();
	let scroll_amount = jQuery(window).scrollTop();

	//以下、viewport調整
	if(window_w<375){
		jQuery('meta[name="viewport"]').attr("content" ,"width=375");
		window_w = jQuery(window).width();
	}


	//アンカーリンク
	let header_h;
	let anchor_data;
	let anchor_pos;
	let hash = location.hash;


	if(hash){
		// hash = hash.replace(/#/g, '');
		header_h = jQuery('header').height();
		anchor_data = hash;
		if(jQuery(anchor_data).length){

		anchor_pos = jQuery(anchor_data).offset().top - header_h - 50;
		jQuery('html, body').animate({
			scrollTop: anchor_pos
		}, 0); 
		}
	}

	jQuery(document).on('click' , 'a[href^="#"]' , function(e) {
		// デフォルトの動作をキャンセル
		e.preventDefault();
		header_h = jQuery('header').height();
		let anchor_data = jQuery(this).attr('href');


		if(jQuery(anchor_data).length){

		anchor_pos = jQuery(anchor_data).offset().top - header_h - 50;
		jQuery('html, body').animate({
			scrollTop: anchor_pos
		}, 500); 
		}
	});


	//js

  //ドロワーメニュー開閉
	let pos;

	function body_fix(){
		pos = jQuery(window).scrollTop();
		jQuery('body').addClass('fixed').css({'top': -pos});
	}

	function body_static(){
		jQuery('body').removeClass('fixed').css({'top': 0});
		jQuery(window).scrollTop(pos);
	}

	function drawer_open(){
		jQuery('.js_drawer_open').addClass('active');
		jQuery('.js_drawer_open_text').text('CLOSE');
		jQuery('.js_drawer_menu').slideDown();
		// body_fix();
	}

	function drawer_close(){
		jQuery('.js_drawer_open').removeClass('active');
		jQuery('.js_drawer_open_text').text('MENU');
		jQuery('.js_drawer_menu').slideUp();
		// body_static();
	}


	jQuery('.js_drawer_open').on('click',function(){
		if(jQuery(this).hasClass('active')){
			drawer_close();
		}else{
			drawer_open();
		}
	});


	

	//swiper
	let interview_swiper = new Swiper('.interview_swiper', {//swiper-containerに他のクラス名を加えることで同じように使える
      // 以下にオプションを設定
		loop: false,
		loopedSlides: 2,
		slidesPerView: "auto",
		// centeredSlides : true,
		// centeredSlidesBounds : true,
		updateOnWindowResize : true,
		imagesLoaded : true,
		speed: 1000,
		// autoplay: {
		// 	delay: 2000,
		// 	disableOnInteraction: false,
		// },
		pagination: {
			el: '.interview_pagination',
			type: 'bullets',
			clickable: true
		}
	});




});//jQuery(function(){