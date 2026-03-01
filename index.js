// ==UserScript==
// @name Binance Button Watcher
// @namespace binance.button.helper
// @version 1.0
// @description Watch timer and alert/click when threshold reached
// @match https://app.binance.com/*
// @grant none
// ==/UserScript==

(function () {
    'use strict';

    const THRESHOLD = 58; // cảnh báo khi <= số này
    const AUTO_CLICK = false; // đổi true nếu muốn auto click

    function readTimer() {
        const digits = [...document.querySelectorAll('.TimeCounter_digitSet__num__DqaRl')];
        if (digits.length < 4) return null;

        const numbers = digits.map(d => d.textContent.trim());

        const minutes = parseInt(numbers[0] + numbers[1]);
        const seconds = parseInt(numbers[2] + numbers[3]);

        if (isNaN(minutes) || isNaN(seconds)) return null;

        return minutes * 60 + seconds;
    }

    function clickButton() {
        const btn = document.querySelector('button');
        if (btn) btn.click();
    }

    let lastValue = null;

    const observer = new MutationObserver(() => {
        const value = readTimer();
        if (value === null) return;

        if (value !== lastValue) {
            console.log("Timer:", value);
            lastValue = value;

            if (value <= THRESHOLD) {
                console.warn("⚠ Timer low:", value);

                // cảnh báo âm thanh
                new Audio("https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg").play();

                // auto click nếu bật
                if (AUTO_CLICK) clickButton();
            }
        }
    });

    // theo dõi toàn bộ body (nhanh nhưng vẫn nhẹ)
    observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true
    });

    console.log("Binance Button watcher started");
})();
