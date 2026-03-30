// event elements
// 1 event submit btn
const submitBtn = document.getElementById("submit");
// 2 event inputs
const nameInput = document.getElementById("name");
const phoneNumber = document.getElementById("phone-number");
// submitBTN toggle
nameInput.addEventListener("input", () => {
  submitBtnToggle();
  const foundName = document.getElementById("foundName");
  for (let i = 0; i < clintes.length; i++) {
    if (clintes[i].clinteName.trim().includes(nameInput.value)) {
      foundName.classList.remove("d-none");
    } else {
      foundName.classList.add("d-none");
    }
  }
  // dontLoopNameAndPhoneNumber();
});
phoneNumber.addEventListener("input", () => {
  submitBtnToggle();
  const foundNumber = document.getElementById("foundNumber");
  for (let i = 0; i < clintes.length; i++) {
    if (clintes[i].clintePhoneNumber.trim().includes(phoneNumber.value)) {
      foundNumber.classList.remove("d-none");
    } else {
      foundNumber.classList.add("d-none");
    }
  }
});

function submitBtnToggle() {
  if (nameInput.value !== "" && phoneNumber.value !== "") {
    submitBtn.style.cssText = "background-color:green";
    submitBtn.removeAttribute("disabled");
  } else {
    submitBtn.style.cssText = "background-color:rgb(105, 105, 105) ;";
    submitBtn.setAttribute("disabled", "true");
  }
}
// get Index
let index;
// have clintes
let clintes;
// andle data from localstorage
if (localStorage.dataClintes != null) {
  clintes = JSON.parse(localStorage.dataClintes);
} else {
  clintes = [];
}

// submit btn work
submitBtn.addEventListener("click", () => {
  if (submitBtn.innerText == "حفظ") {
    newClinte();
    savData();
    showClintes();
  } else {
    submitBtn.innerText = "حفظ";
    updateClinteData(index);
  }
  submitBtnToggle();

  //   console.log(clintes);
});
showClintes();

// creat new clinte
function newClinte() {
  if (checkValidationNumber()) {
    const newClinte = {
      clinteName: nameInput.value,
      clintePhoneNumber: phoneNumber.value,
    };
    clintes.push(newClinte);
  } else {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "من فضلك قم بادخال رقم صحيح",
    });
    // console.log(checkValidationNumber());
  }
}
// show clintes
function showClintes() {
  let tbody = document.getElementById("tbody");
  nameInput.value = "";
  phoneNumber.value = "";
  tbody.innerHTML = "";
  for (let i = 0; i < clintes.length; i++) {
    const tr = `
            <tr>
                <td>${i + 1}</td>
                <td>${clintes[i].clinteName}</td>
                <td>${clintes[i].clintePhoneNumber}</td>
                <td class="buttons-box">
                    <button type="button" class="btn delet-btn btn-danger " onclick="deletAlert(${i})">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                    <button type="button" class="btn update-btn btn-primary" onclick=" editClinteData(${i})">
                        <i class="fa-solid fa-pen"></i>
                    </button>
                </td>
            </tr> 
        `;
    tbody.innerHTML += tr;
  }
}
// save data at localStorage
function savData() {
  localStorage.setItem("dataClintes", JSON.stringify(clintes));
}
// delet clinte
function deletClinte(i) {
  clintes.splice(i, 1);
  savData();
  showClintes();
}
function deletAlert(i) {
  Swal.fire({
    title: "  هل أنت متأكد من الحذف ؟",
    text: "لا يمكنك التراجع عن هذا !",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "نعم قم بالحذف!",
  }).then((result) => {
    if (result.isConfirmed) {
      deletClinte(i);
      Swal.fire({
        title: "! تم الحذف بنجاح ",
        // text: ".",
        icon: "success",
      });
    }
  });
}
// edit clint data
function editClinteData(i) {
  const Boxbuttons = document.querySelectorAll(".buttons-box");
  Boxbuttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.innerHTML = `<div style="color:green;font-size:1.5em ; font-weight:600">
        جاري التعديل  
        <span>
            <div class="spinner center">
                    <div class="spinner-blade"></div>
                    <div class="spinner-blade"></div>
                    <div class="spinner-blade"></div>
                    <div class="spinner-blade"></div>
                    <div class="spinner-blade"></div>
                    <div class="spinner-blade"></div>
                    <div class="spinner-blade"></div>
                    <div class="spinner-blade"></div>
                    <div class="spinner-blade"></div>
                    <div class="spinner-blade"></div>
                    <div class="spinner-blade"></div>
                    <div class="spinner-blade"></div>
            </div>
        </span>
    </div>`;
    });
  });
  //
  nameInput.value = clintes[i].clinteName;
  phoneNumber.value = clintes[i].clintePhoneNumber;
  submitBtnToggle();
  index = i;
  submitBtn.innerText = "تعديل";
  //   console.log(i);
}
function updateClinteData(i) {
  if (checkValidationNumber()) {
    clintes[i].clinteName = nameInput.value;
    clintes[i].clintePhoneNumber = phoneNumber.value;
    savData();
    showClintes();
  } else {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "من فضلك قم بادخال رقم صحيح",
    });
  }
  //   console.log(i);
}
// search
const search = document.getElementById("search");
search.addEventListener("input", () => searchData());
function searchData() {
  let tbody = document.getElementById("tbody");
  tbody.innerHTML = "";
  for (let i = 0; i < clintes.length; i++) {
    if (clintes[i].clinteName.includes(search.value)) {
      const tr = `
            <tr>
                <td>${i + 1}</td>
                <td>${clintes[i].clinteName}</td>
                <td>${clintes[i].clintePhoneNumber}</td>
                <td>
                    <button type="button" class="btn delet-btn btn-danger " onclick="deletClinte(${i})">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                    <button type="button" class="btn update-btn btn-primary" onclick=" editClinteData(${i})">
                        <i class="fa-solid fa-pen"></i>
                    </button>
                </td>
            </tr> 
        `;
      tbody.innerHTML += tr;
      //   console.log(clintes[i].clinteName);
    }
  }
}
// check validation inputPhoneNumber

function checkValidationNumber() {
  const valedatAlert = document.getElementById("valedat-Alert");
  let regex = /^01[0125][0-9]{8}$/;
  if (regex.test(phoneNumber.value)) {
    valedatAlert.classList.add("d-none");
    return true;
  } else {
    valedatAlert.classList.remove("d-none");
    return false;
  }
}
// console.log(search)
