let works = [];

// Récupération des projets

fetch("http://localhost:5678/api/works")
  .then((response) => response.json())
  .then((worksAPI) => {
    works = worksAPI;

    displayWorks(works);
    displayModalWorks();
  });

// Affichage des projets dans la première modal 

function displayModalWorks() {
  const galleryPhotoModal = document.querySelector(".gallery-photo-modal");
  const template = document.getElementById("trash-template");

  galleryPhotoModal.innerHTML = "";

  works.forEach((work) => {
    const figure = document.createElement("figure");
    const img = document.createElement("img");
    img.src = work.imageUrl;
    img.alt = work.title;

    const nouvelleIcone = template.content
      .querySelector(".trash-can-box")
      .cloneNode(true);

    nouvelleIcone.addEventListener("click", () => {
      const token = localStorage.getItem("token");

      fetch(`http://localhost:5678/api/works/${work.id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
        .then((response) => {
          if (!response.ok) {
            throw new Error("La suppression a échoué");
          }

          works = works.filter((workItem) => workItem.id !== work.id);

          figure.remove();

          displayWorks(works);
          displayModalWorks();
        })
        .catch((error) => {
          console.error(error);
        });
    });

    figure.appendChild(nouvelleIcone);
    figure.appendChild(img);
    galleryPhotoModal.appendChild(figure);
  });
}

// Filtres

fetch("http://localhost:5678/api/categories")
  .then((response) => response.json())
  .then((categories) => {
    const filters = document.getElementById("filters");
    const selectCategory = document.getElementById("category");
    const buttonAll = document.createElement("button");

    buttonAll.innerText = "Tous";

    filters.appendChild(buttonAll);

    buttonAll.addEventListener("click", () => {
      resetButtons();

      buttonAll.style.background = "#1D6154";
      buttonAll.style.color = "white";

      displayWorks(works);
    });

    categories.forEach((category) => {
      const option = document.createElement("option");
      const buttonFilter = document.createElement("button");
      buttonFilter.innerText = category.name;

      option.value = category.id;
      option.textContent = category.name;
      selectCategory.appendChild(option);

      buttonFilter.dataset.category = category.id;

      filters.appendChild(buttonFilter);

      filterOnButton(category, buttonFilter);
    });
  });

function displayWorks(worksToDisplay) {
  const gallery = document.querySelector(".gallery");
  gallery.innerHTML = "";

  worksToDisplay.forEach((work) => {
    const figure = document.createElement("figure");

    const img = document.createElement("img");
    img.src = work.imageUrl;

    const figcaption = document.createElement("figcaption");
    figcaption.innerText = work.title;

    figure.appendChild(img);
    figure.appendChild(figcaption);
    gallery.appendChild(figure);
  });
}

function filterOnButton(category, buttonFilter) {
  buttonFilter.addEventListener("click", () => {
    const worksFiltered = works.filter((work) => {
      return work.categoryId == category.id;
    });

    resetButtons();

    buttonFilter.style.background = "#1D6154";
    buttonFilter.style.color = "white";

    displayWorks(worksFiltered);
  });
}

function resetButtons() {
  document.querySelectorAll("#filters button").forEach((btn) => {
    btn.style.background = "white";
    btn.style.color = "#1D6154";
  });
}

// Login

const token = localStorage.getItem("token");
if (token != null) {

  const bannerEdition = document.getElementById("banner");
  const menuLogout = document.getElementById("logout");
  const menuLogin = document.getElementById("login");
  const modifierProjets = document.getElementById("modification");
  const afficherFiltres = document.getElementById("filters");

  bannerEdition.style.display = "flex";
  menuLogout.style.display = "block";
  menuLogin.style.display = "none";
  modifierProjets.style.display = "flex";
  afficherFiltres.style.display = "none";

}

// Affichage des modals

const modificationButton = document.getElementById("modification-button");
const galleryModal = document.getElementById("gallery-modal");
const closeButton = galleryModal.querySelector(".closed-button");

function openModal() {
  galleryModal.style.display = "flex";
}

function closeModal(e) {
  if (e) e.preventDefault();
  galleryModal.style.display = "none";
}

modificationButton.addEventListener("click", openModal);
closeButton.addEventListener("click", closeModal);

galleryModal.addEventListener("click", (e) => {
  if (e.target === galleryModal) {
    closeModal();
  }
});

const addPhotoButton = document.getElementById("add-photo");
const form = document.getElementById("form");
const formClosedButton = document.getElementById("form-closed-button");
const formGoBackButton = document.getElementById("form-go-back-button");

function openForm() {
  form.style.display = "flex";
}

function closeGalleryModal() {
  galleryModal.style.display = "none";
}

function closeForm(e) {
  if (e) e.preventDefault();
  form.style.display = "none";
}

addPhotoButton.addEventListener("click", function () {
  closeGalleryModal();
  openForm();
});

formGoBackButton.addEventListener("click", function () {
  closeForm();
  openModal();
});

formClosedButton.addEventListener("click", closeForm);

form.addEventListener("click", (e) => {
  if (e.target === form) {
    closeForm();
  }
});

// Ajout projet

const formAddPhotoButton = document.getElementById("form-add-photo");
const photoInput = document.getElementById("form-photo-input");
const preview = document.getElementById("form-preview");

formAddPhotoButton.addEventListener("click", () => {
  photoInput.click();
});

photoInput.addEventListener("change", () => {

  const selectedFile = photoInput.files[0];
  if (!selectedFile) {
    return;
  }

  const maxSize = 4 * 1024 * 1024;

  if (!selectedFile.type.startsWith("image/")) {
    errorMessage.innerText = "Veuillez sélectionner une image.";
    photoInput.value = "";
    return;
  }

  if (selectedFile.size > maxSize) {
    errorMessage.innerText = "L'image ne doit pas dépasser 4 Mo.";
    photoInput.value = "";
    preview.src = "";
    preview.classList.remove("show");
    return;
  }

  errorMessage.innerText = "";

  preview.src = URL.createObjectURL(selectedFile);
  preview.classList.add("show");

  document.getElementById("form-icon").style.display = "none";
  formAddPhotoButton.style.display = "none";

  checkForm();
});


const formInformations = document.querySelector("#form-informations");
const file = document.querySelector("#form-photo-input");
const title = document.querySelector("#title");
const category = document.querySelector("#category");
const errorMessage = document.querySelector("#error");
const formValidateButton = document.querySelector("#form-validate-button");
const formAddWork = document.querySelector("#form");


function checkForm() {
  if (
    file.files.length > 0 &&
    title.value.trim() !== "" &&
    category.value !== ""
  ) {
    formValidateButton.style.background = "#1D6154";
  } else {
    formValidateButton.style.background = "";
  }
}

file.addEventListener("change", checkForm);
title.addEventListener("input", checkForm);
category.addEventListener("change", checkForm);


formInformations.addEventListener("submit", (event) => {
  event.preventDefault();

  const selectedFile = file.files[0];

  if (
    file.files.length === 0 ||
    title.value.trim() === "" ||
    category.value === ""
  ) {
    errorMessage.innerText = "Veuillez remplir tous les champs.";
    return;
  }

  if (!selectedFile.type.startsWith("image/")) { 
    errorMessage.innerText = "Veuillez sélectionner une image."; 
    return; 
  }  
  
  const maxSize = 4 * 1024 * 1024; 
  if (selectedFile.size > maxSize) { 
    errorMessage.innerText = "L'image ne doit pas dépasser 4 Mo."; 
    return; 
  }

  errorMessage.innerText = "";

  const formData = new FormData();

  formData.append("image", file.files[0]);
  formData.append("title", title.value);
  formData.append("category", category.value);

  const token = localStorage.getItem("token");

  fetch("http://localhost:5678/api/works", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Erreur lors de l'envoi du projet");
      }

      return response.json();
    })
    .then((data) => {

      works.push(data);

      displayWorks(works);
      displayModalWorks();

      formInformations.reset();

      preview.src = "";
      preview.classList.remove("show");

      document.getElementById("form-icon").style.display = "block";
      formAddPhotoButton.style.display = "block";

      formValidateButton.style.background = "";

      formAddWork.style.display = "none";
    })

    .catch((error) => {
      console.error(error);
    });
})