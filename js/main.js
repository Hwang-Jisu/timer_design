$(function(){
  let timer = setInterval(function() {
    // 변수에 시간 데이터 지정
    let now = new Date();
    let hr = now.getHours();
    let min = now.getMinutes();
    let sec = now.getSeconds();

    // 시간이 한자리 숫자일 때 앞에 0 붙이기
    if (hr >= 10) {
      hNum = hr;
    } else {
      hNum = "0"+hr;
    }

    if (min >= 10) {
      minNum = min;
    } else {
      minNum = "0"+min;
    }

    if (sec >= 10) {
      secNum = sec;
    } else {
      secNum = "0"+sec;
    }


    // p 태그 안 시간 출력
    $("figure p span").eq(0).text(hNum);
    $("figure p span").eq(1).text(minNum);
    $("figure p span").eq(2).text(secNum);
  }, 1000);
  
  // 현재 시간에 맞는 디자인 테마 자동으로 연결

  let now = new Date();
  let hr = now.getHours();

  if(hr >= 5 && hr < 11) {
    // 오전
    $('#wrap').removeClass();
    $('#wrap').addClass('morning');
    $("nav li").removeClass();
    $("nav li").eq(0).addClass('on');
  } else if (hr >= 11 && hr < 16) {
    // 오후
    $('#wrap').removeClass();
    $('#wrap').addClass('afternoon');
    $("nav li").removeClass();
    $("nav li").eq(1).addClass('on');
  } else if (hr >= 16 && hr < 20) {
    // 저녁
    $('#wrap').removeClass();
    $('#wrap').addClass('evening');
    $("nav li").removeClass();
    $("nav li").eq(2).addClass('on');
  } else if (hr >= 20 || hr < 5) {
    // 밤
    $('#wrap').removeClass();
    $('#wrap').addClass('night');
    $("nav li").removeClass();
    $("nav li").eq(3).addClass('on');
  }

  // 테마 변경 메뉴로 디자인 테마 강제 변경
  $("nav li").click(function(){
    let className = $(this).children("a").text();
    $("nav li").removeClass();
    $(this).addClass('on');
    $("#wrap").removeClass();
    $("#wrap").addClass(className);
  });
});