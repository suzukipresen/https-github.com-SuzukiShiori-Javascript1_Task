$(document).ready(function() {
	let hours = 0, minutes = 0, seconds = 0, milli = 0;
	let timerId = null;

	// スタートボタン
	$("#start").click(function() {
		$(this).prop("disabled", true); // 二重押し防止
		$("#stop, #reset").prop("disabled", false);//押せるように変更

		timerId = setInterval(function() {
			milli++;
			if (milli === 10) {
				milli = 0;
				seconds++;
			}
			if (seconds === 60) {
				seconds = 0; minutes++;
			}
			if (minutes === 60) {
				minutes = 0; hours++;
			}

			// 画面を更新
			$("#hours").text(hours);
			$("#minutes").text(minutes);
			$("#seconds").text(seconds);
			$("#milli").text(milli);
		}, 100); // 0.1秒ごとに実行
	});

	// ストップボタン
	$("#stop").click(function() {
		clearInterval(timerId);
		$("#start").prop("disabled", false);
		$(this).prop("disabled", true);
	});

	// リセットボタン
	$("#reset").click(function() {
		clearInterval(timerId);
		hours = 0; minutes = 0; seconds = 0; milli = 0;
		$("#hours, #minutes, #seconds, #milli").text(0);
		$("#start").prop("disabled", false);
		$("#stop, #reset").prop("disabled", true);
	});
});