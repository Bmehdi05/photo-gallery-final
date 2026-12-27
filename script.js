function upDate(previewPic) {
  const image = document.getElementById("image");
  image.innerHTML = previewPic.alt;
  image.style.backgroundImage = "url('" + previewPic.src + "')";
}

function undo() {
  const image = document.getElementById("image");
  image.innerHTML = "Hover over an image below to display here.";
  image.style.backgroundImage = "url('')";
}

function addTabFocus() {
  console.log("page loaded");
  const pics = document.querySelectorAll(".preview");
  for (let i = 0; i < pics.length; i++) {
    pics[i].setAttribute("tabindex", "0");
  }
}
