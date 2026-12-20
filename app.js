(function () {
  "use strict";

  var photos = [
    { src: "photos/photo-12.jpg", alt: "Front view of the cream Titano piano accordion with keyboard, bellows, bass buttons, and shoulder straps.", caption: "Front view: keyboard, TITANO grille, bellows, bass buttons, and straps." },
    { src: "photos/photo-08.jpg", alt: "Top view of the Titano accordion showing bass buttons, bellows, registers, and piano keyboard.", caption: "Bass buttons, bellows, register switches, and keyboard in one view." },
    { src: "photos/photo-05.jpg", alt: "Titano accordion resting in the open hard case with blue velvet lining.", caption: "The accordion in its open case, on the blue velvet lining." },
    { src: "photos/photo-07.jpg", alt: "Close view of the TITANO name, decorative grille, glitter keys, and plastic wrap on the strap.", caption: "TITANO name, decorative grille, and gold-flecked keys." },
    { src: "photos/photo-09.jpg", alt: "Angled view of the piano keyboard, register switches, and TITANO grille.", caption: "Piano keyboard, register switches, and grille." },
    { src: "photos/photo-13.jpg", alt: "Close view of the piano keys, grille, and TITANO lettering.", caption: "Keyboard and grille, with the Titano name visible." },
    { src: "photos/photo-20.jpg", alt: "Bass side of the accordion showing rows of bass buttons, bellows, straps, and the TITANO name.", caption: "Bass side: button rows, bellows, straps, and TITANO." },
    { src: "photos/photo-11.jpg", alt: "Close view of bass buttons and a cracked, peeling shoulder strap.", caption: "Bass buttons, and cracking on the light strap covering." },
    { src: "photos/photo-10.jpg", alt: "Back of the pearl accordion showing bellows, straps, and plastic wrap.", caption: "Back of the instrument, bellows, straps, and plastic wrap." },
    { src: "photos/photo-18.jpg", alt: "Angled view of the tan bellows with a darker diamond pattern and shoulder straps.", caption: "Bellows with the darker diamond pattern." },
    { src: "photos/photo-15.jpg", alt: "Side view of the accordion on its case, showing bellows, TITANO name, straps, and plastic wrap.", caption: "Side view on the case, with straps and plastic wrap visible." },
    { src: "photos/photo-06.jpg", alt: "Side of the pearl body showing bellows, strap hardware, cracked strap covering, and plastic wrap.", caption: "Side hardware, cracked strap covering, and plastic wrap." },
    { src: "photos/photo-01.jpg", alt: "Closed hard case with brown crocodile-pattern covering, handle, latches, and visible scuffs.", caption: "Closed case: crocodile-pattern covering, handle, and latches." },
    { src: "photos/photo-04.jpg", alt: "Closed hard case seen from above, with tan edge trim and surface scuffs.", caption: "Closed case from above, including tan edge trim." },
    { src: "photos/photo-03.jpg", alt: "Close view of the case latch, handle, and scuffed crocodile-pattern covering.", caption: "Case latch and handle, with scuffs on the covering." }
  ];

  var index = 0;
  var stage = document.getElementById("stage-image");
  var caption = document.getElementById("stage-caption");
  var counter = document.getElementById("photo-counter");
  var thumbs = document.getElementById("thumbs");
  var carousel = document.getElementById("carousel");
  var touchStartX = null;

  function renderThumbs() {
    photos.forEach(function (photo, i) {
      var button = document.createElement("button");
      button.type = "button";
      button.setAttribute("role", "tab");
      button.setAttribute("aria-label", "Show photo " + (i + 1) + ": " + photo.caption);
      button.setAttribute("aria-selected", i === index ? "true" : "false");
      var img = document.createElement("img");
      img.src = photo.src;
      img.alt = "";
      button.appendChild(img);
      button.addEventListener("click", function () { show(i); });
      thumbs.appendChild(button);
    });
  }

  function show(next) {
    index = (next + photos.length) % photos.length;
    var photo = photos[index];
    stage.classList.add("is-fading");
    window.setTimeout(function () {
      stage.src = photo.src;
      stage.alt = photo.alt;
      caption.textContent = photo.caption;
      counter.textContent = (index + 1) + " / " + photos.length;
      Array.prototype.forEach.call(thumbs.children, function (button, i) {
        button.setAttribute("aria-selected", i === index ? "true" : "false");
      });
      var active = thumbs.children[index];
      if (active && active.scrollIntoView) {
        active.scrollIntoView({ inline: "nearest", block: "nearest", behavior: "smooth" });
      }
      stage.classList.remove("is-fading");
    }, 120);
  }

  document.getElementById("prev-photo").addEventListener("click", function () { show(index - 1); });
  document.getElementById("next-photo").addEventListener("click", function () { show(index + 1); });

  document.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") show(index - 1);
    if (event.key === "ArrowRight") show(index + 1);
  });

  carousel.addEventListener("touchstart", function (event) {
    touchStartX = event.changedTouches[0].clientX;
  }, { passive: true });

  carousel.addEventListener("touchend", function (event) {
    if (touchStartX == null) return;
    var delta = event.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(delta) < 40) return;
    if (delta < 0) show(index + 1);
    else show(index - 1);
  }, { passive: true });

  renderThumbs();
})();
