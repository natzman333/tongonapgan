
// MENU TOGGLE
function toggleMenu(){
  const menu = document.getElementById("menu");
  menu.style.display = menu.style.display === "flex" ? "none" : "flex";
}

// SECTION SWITCHING
function showSection(id){
  const sections = document.querySelectorAll(".container");
  sections.forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");

  document.getElementById("menu").style.display = "none";
}

/* ================= LOGIN SYSTEM ================= */

const ADMIN_ID = "33322";
const ADMIN_PASSWORD = "hek0049611";

function login(){
  let id = document.getElementById("loginId").value;
  let pass = document.getElementById("loginPass").value;

  if(id === ADMIN_ID && pass === ADMIN_PASSWORD){
    alert("Login Successful ✔ Welcome Admin");
    closeLogin();
  } else {
    alert("Invalid ID or Password ❌");
  }
}

function openLogin(){
  document.getElementById("loginBox").style.display = "block";
}

function closeLogin(){
  document.getElementById("loginBox").style.display = "none";
}

/* ================= JOIN SYSTEM ================= */

function join(){
  let name = document.getElementById("jname").value;
  let number = document.getElementById("jnumber").value;
  let province = document.getElementById("province").value;
  let district = document.getElementById("district").value;

  if(!number.startsWith("333")){
    alert("Member number must start with 333 ❌");
    return;
  }

  alert(
    "Member Registered ✔\n" +
    "Name: " + name + "\n" +
    "Member No: " + number + "\n" +
    "Province: " + province + "\n" +
    "District: " + district
  );

  closeJoin();
}

function openJoin(){
  document.getElementById("joinBox").style.display = "block";
}

function closeJoin(){
  document.getElementById("joinBox").style.display = "none";
}

/* ================= IMAGE UPLOAD ================= */

function previewImage(event){
  const file = event.target.files[0];
  const reader = new FileReader();

  reader.onload = function(){
    const img = document.createElement("img");
    img.src = reader.result;
    img.style.width = "150px";
    img.style.margin = "10px";
    img.style.borderRadius = "10px";

    document.getElementById("gallery").appendChild(img);
  };

  reader.readAsDataURL(file);
}