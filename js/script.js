"use strict";

const bg = document.querySelector(".bg");
const loadText = document.querySelector(".loadText");

let load = 0;
let intervalID = setInterval(animateBlurEffect, 50);

function animateBlurEffect() {
	load++;

	loadText.textContent = `${load}%`;

	if (load > 99) clearInterval(intervalID);

	loadText.style.opacity = transformValue(load, 0, 100, 1, 0);
	bg.style.filter = `blur(${transformValue(load, 0, 100, 50, 0)}px)`;
}

animateBlurEffect();

function transformValue(num, inMin, inMax, outMin, outMax) {
	return ((num - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
}
