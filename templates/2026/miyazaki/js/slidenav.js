/* sp用　*/
$(".openbtn1").click(function () {//ボタンがクリックされたら
  $(this).toggleClass('active');//ボタン自身に activeクラスを付与し
    $("#g-nav").toggleClass('panelactive');//ナビゲーションにpanelactiveクラスを付与
});

$("#g-nav a").click(function () {//ナビゲーションのリンクがクリックされたら
    $(".openbtn1").removeClass('active');//ボタンの activeクラスを除去し
    $("#g-nav").removeClass('panelactive');//ナビゲーションのpanelactiveクラスも除去
});


/* pc用　*/
$(".openbtn1").click(function () {//ボタンがクリックされたら
  $(this).toggleClass('active2');//ボタン自身に activeクラスを付与し
    $("#g-nav2").toggleClass('panelactive2');//ナビゲーションにpanelactiveクラスを付与
});

$("#g-nav2 a").click(function () {//ナビゲーションのリンクがクリックされたら
    $(".openbtn1").removeClass('active2');//ボタンの activeクラスを除去し
    $("#g-nav2").removeClass('panelactive2');//ナビゲーションのpanelactiveクラスも除去
});