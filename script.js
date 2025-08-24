var popupoverlay = document.querySelector(".popup-overlay");
var popupbox = document.querySelector(".popup-box");

var addpopup = document.getElementById("add-popup"); 
var cancelpopup = document.getElementById("cancel-popup");

var container = document.querySelector(".container");
var addbook = document.getElementById("add-book");
var booktitle = document.getElementById("book-title-input");
var bookauthor = document.getElementById("book-author-input");
var booklink = document.getElementById("book-link-input")
var bookshortdes = document.getElementById("book-description-input");

if (addpopup) {
  addpopup.addEventListener("click", function () {
    popupoverlay.style.display = "block";
    popupbox.style.display = "block";
  });
}

cancelpopup.addEventListener("click", function () {
  popupoverlay.style.display = "none";
  popupbox.style.display = "none";
});

addbook.addEventListener("click", function () {
  if (!booktitle.value.trim() || !bookauthor.value.trim() || !booklink.value.trim()) {
    alert("Please enter both Title and Author!");
    return;
  }

  var div = document.createElement("div");
  div.setAttribute("class", "book-container");

  div.innerHTML = `
  <h2>${booktitle.value}</h2>
  <h5>${bookauthor.value}</h5>
  <p>${bookshortdes.value}</p>
  <a href="${booklink.value}" target="_blank">Read Book</a>
  <button onclick="deletebook(event)">Delete</button>`;


  container.append(div);

  booktitle.value = "";
  bookauthor.value = "";
  booklink.value = "";
  bookshortdes.value = "";

  popupoverlay.style.display = "none";
  popupbox.style.display = "none";
});

function deletebook(event) {
  event.target.parentElement.remove();
}
