function breakTheText() {
  var h1 = document.querySelector("h1");
  var h1Text = h1.innerText;
  var splittedText = h1Text.split("");
  var halfSplit = Math.floor(splittedText.length / 2);

  var clutter = "";

  splittedText.forEach((e, idx) => {
    if (idx < halfSplit) {
      clutter += `<span class="a">${e}</span>`;
    } else {
      clutter += `<span class="b">${e}</span>`;
    }
  });

  h1.innerHTML = clutter;
}

breakTheText();

gsap.from("h1 .a", {
  y: 80,
  opacity: 0,
  duration: 0.6,
  delay: 0.5,
  stagger: 0.15,
});

gsap.from("h1 .b", {
  y: 80,
  opacity: 0,
  duration: 0.6,
  delay: 0.5,
  stagger: -0.15,
});
