// !Aylar
const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// ! Html den Js e elemanları çekme işlemi

const addBox = document.querySelector(".add-box");
const popup = document.querySelector(".popup");
const popupBox = document.querySelector(".popup-box");
const closeBtn = document.querySelector("header i");
const form = document.querySelector("form");
const wrapper = document.querySelector(".wrapper");
const popupTitle = document.querySelector("#popup-title");
const popupButton = document.querySelector("#fields-btn");

// ! Global Scope a Sahip Değişkenler

let notes = JSON.parse(localStorage.getItem("notes")) || [];
let isUpdate = false;
// Güncelleme modunda mı
let updateId = null;
// Güncelleme Elemanın İdsi
// !Sayfa Yüklendiğinde Render Olan Fonksiyonlar
document.addEventListener("DOMContentLoaded", () => {
  renderNotes(notes);
});
function showMenu(item) {
  const parentElement = item.parentElement;
  parentElement.classList.add("show");
  document.addEventListener("click", (e) => {
    if (e.target.tagName !== "I" || e.target != item) {
      parentElement.classList.remove("show");
    }
  });
}
// !Silme işlemi
function deleteNote(item) {
  const response = confirm("Bu notu silmek istediğinize emin misiniz");

  if (response) {
    const noteItem = item.closest(".note");
    const noteId = Number(noteItem.dataset.id);
    notes = notes.filter((note) => note.id != noteId);
    localStorage.setItem("notes", JSON.stringify(notes));
    renderNotes(notes);
  }
}

function editNote(item) {
  const note = item.closest(".note");
  const noteId = parseInt(note.dataset.id);
  const foundedNote = notes.find((note) => note.id == noteId);
  popup.classList.add("show");
  popupBox.classList.add("show");

  document.body.style.overflow = "hidden";
  document.querySelector("#title").value = foundedNote.title;
  document.querySelector("#description").value = foundedNote.description;
  isUpdate = true;
  updateId = noteId;

  popupTitle.textContent = "Update Note";
  popupButton.textContent = "Update";
}

// !Wrapper Elemanına Eklenen Olay
wrapper.addEventListener("click", (e) => {
  if (e.target.classList.contains("bx-dots-horizontal")) {
    showMenu(e.target);
  } else if (e.target.closest(".delete-icon")) {
    const deleteBtn = e.target.closest(".delete-icon");
    deleteNote(deleteBtn);
  } else if (e.target.closest(".edit-icon")) {
    editNote(e.target);
  }
});

addBox.addEventListener("click", () => {
  popup.classList.add("show");
  popupBox.classList.add("show");

  document.body.style.overflow = "hidden";
});

closeBtn.addEventListener("click", () => {
  popup.classList.remove("show");
  popupBox.classList.remove("show");
  document.body.style.overflow = "auto";
  form.reset();
  popupTitle.textContent = "New Note";
  popupButton.textContent = "Add Note";
  isUpdate = false;
  updateId = null;
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const titleInput = document.querySelector("#title");
  const descriptionInput = document.querySelector("#description");

  const title = titleInput.value;
  const description = descriptionInput.value;

  if (!title || !description) {
    alert("Title ve Description Kısımları Boş Bırakılamaz");
    return;
  }
  const date = new Date();

  const day = date.getDate();
  const month = date.getMonth();
  const updateMonth = months[month];
  const year = date.getFullYear();

  if (isUpdate) {
    const updateIndex = notes.findIndex((note) => note.id == updateId);
    notes[updateIndex] = {
      title,
      description,
      date: `${updateMonth} ${day},${year} `,
      id: updateId,
    };
    popupTitle.textContent = "New Note";
    popupButton.textContent = "Add";
    isUpdate = false;
    updateId = null;
  } else {
    const id = date.getTime();
    let noteItem = {
      title,
      description,
      date: `${updateMonth} ${day},${year} `,
      id,
    };
    notes.push(noteItem);
  }

  //   Localstorage e Kayıt Yap
  localStorage.setItem("notes", JSON.stringify(notes));

  //   !Form Resetle

  form.reset();
  popup.classList.remove("show");
  popupBox.classList.remove("show");
  document.body.style.overflow = "auto";
  renderNotes(notes);
});
// Notları arayüze render etme

function renderNotes(notes) {
  document.querySelectorAll(".note").forEach((noteItem) => noteItem.remove());
  notes.forEach((note) => {
    let noteHtml = `<div class="note" data-id=${note.id}>
        
        <div class="details">
          <h2>${note.title}</h2>
          <p>${note.description}</p>
        </div>
        
        <div class="bottom">
          
          <p>${note.date}</p>
          
          <div class="settings">
           
            <i class="bx bx-dots-horizontal"></i>
         
            <ul class="menu">
              <li class="edit-icon">
                <i class="bx bx-edit">Edit</i>
              </li>
              <li class="delete-icon">
                <i class="bx bx-trash">Delete</i>
              </li>
            </ul>
          </div>
        </div>
      </div>`;

    addBox.insertAdjacentHTML("afterend", noteHtml);
  });
}
renderNotes(notes);
