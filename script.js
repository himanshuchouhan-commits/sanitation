function openAuth() {
  window.location.href = "auth.html";
}

function scrollToComplaint(){
  window.location.href = "#complaint";
}
function scrollToComplaint(){
  window.location.href = "#complaint";
}

function previewImage(event){

  let image =
  document.getElementById("previewImage");

  image.src =
  URL.createObjectURL(event.target.files[0]);

  image.style.display = "block";
}

function getCurrentLocation(){

  if(navigator.geolocation){

    navigator.geolocation.getCurrentPosition(

      async function(position){

        let lat = position.coords.latitude;
        let lon = position.coords.longitude;

        try{

          let response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
          );

          let data = await response.json();

          document.getElementById("locationSearch").value =
          data.display_name;

          document.getElementById("mapFrame").src =
          `https://maps.google.com/maps?q=${lat},${lon}&z=15&output=embed`;

        }catch(error){

          alert("Location fetch failed");
        }
      },

      function(){

        alert("Unable to get current location");
      }
    );

  }else{

    alert("Geolocation not supported");
  }
}

const locationInput =
document.getElementById("locationSearch");

const suggestions =
document.getElementById("suggestions");

let debounceTimer;

locationInput.addEventListener("input", function(){

  clearTimeout(debounceTimer);

  debounceTimer =
  setTimeout(searchLocation, 500);
});

async function searchLocation(){

  let query =
  locationInput.value.trim();

  if(query.length < 2){

    suggestions.innerHTML = "";
    return;
  }

  try{

    let response = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5`
    );

    let data = await response.json();

    suggestions.innerHTML = "";

    data.forEach(place => {

      let div =
      document.createElement("div");

      div.className = "suggestion-item";

      div.innerHTML = place.display_name;

      div.onclick = function(){

        selectLocation(place);
      };

      suggestions.appendChild(div);
    });

  }catch(error){

    console.log(error);
  }
}

function selectLocation(place){

  locationInput.value =
  place.display_name;

  suggestions.innerHTML = "";

  let lat = place.lat;
  let lon = place.lon;

  document.getElementById("mapFrame").src =
  `https://maps.google.com/maps?q=${lat},${lon}&z=15&output=embed`;
}

document.addEventListener("click", function(e){

  if(!document.querySelector(".form-group").contains(e.target)){

    suggestions.innerHTML = "";
  }
});

  async function submitComplaint(){

  let name =
  document.getElementById(
    "name"
  ).value;

  let email =
  document.getElementById(
    "email"
  ).value;

  let complaintType =
  document.getElementById(
    "complaintType"
  ).value;

  let complaintDetails =
  document.getElementById(
    "complaintDetails"
  ).value;

  let location =
  document.getElementById(
    "locationSearch"
  ).value;

  let image =
  document.getElementById(
    "imageUpload"
  ).files[0];

  if(
    name === "" ||
    email === "" ||
    location === "" ||
    !image
  ){

    alert(
      "Please fill all fields"
    );

    return;
  }

  const formData =
  new FormData();

  formData.append(
    "name",
    name
  );

  formData.append(
    "email",
    email
  );

  formData.append(
    "complaintType",
    complaintType
  );

  formData.append(
    "complaintDetails",
    complaintDetails
  );

  formData.append(
    "location",
    location
  );

  formData.append(
    "image",
    image
  );

  try{

    const response =
    await fetch(
      "http://localhost:5000/submit-complaint",

      {
        method: "POST",
        body: formData
      }
    );

    const data =
    await response.json();

    if(data.success){

      alert(
        "Complaint Submitted Successfully"
      );

    }else{

      alert(
        "Submission Failed"
      );
    }

  }catch(error){

    console.log(error);

    alert(
      "Server Error"
    );
  }
}
async function signup(){

  const name =
  prompt("Enter Name");

  const email =
  prompt("Enter Email");

  const password =
  prompt("Enter Password");

  const response =
  await fetch(
    "http://127.0.0.1:5000/signup",

    {
      method: "POST",

      headers: {
        "Content-Type":
        "application/json"
      },

      body: JSON.stringify({
        name,
        email,
        password
      })
    }
  );

  const data =
  await response.json();

  alert(data.message);
}
async function login(){

  const email =
  prompt("Enter Email");

  const password =
  prompt("Enter Password");

  const response =
  await fetch(
    "http://127.0.0.1:5000/login",

    {
      method: "POST",

      headers: {
        "Content-Type":
        "application/json"
      },

      body: JSON.stringify({
        email,
        password
      })
    }
  );

  const data =
  await response.json();

  if(data.success){

    alert(
      "Welcome " +
      data.user.name
    );

  }else{

    alert(data.message);
  }
}
window.onload = function(){

  const loggedUser =
  localStorage.getItem("loggedUser");

  if(loggedUser){

    const user =
    JSON.parse(loggedUser);

    document.getElementById(
      "profileBox"
    ).style.display = "block";

    document.getElementById(
      "profileCircle"
    ).innerText =
    user.name.charAt(0).toUpperCase();

    document.getElementById(
      "profileName"
    ).innerText =
    user.name;
  }
};

document.addEventListener(
  "click",

  function(e){

    const profileCircle =
    document.getElementById(
      "profileCircle"
    );

    const dropdown =
    document.getElementById(
      "profileDropdown"
    );

    if(
      profileCircle &&
      profileCircle.contains(e.target)
    ){

      dropdown.style.display =
      dropdown.style.display === "block"
      ? "none"
      : "block";

    }else if(dropdown){

      dropdown.style.display = "none";
    }
  }
);
window.onload = function(){

  const loggedUser =
  localStorage.getItem("loggedUser");

  if(loggedUser){

    const user =
    JSON.parse(loggedUser);

    document.getElementById(
      "profileBox"
    ).style.display = "block";

    document.getElementById(
      "profileCircle"
    ).innerText =
    user.name.charAt(0).toUpperCase();

    document.getElementById(
      "profileName"
    ).innerText =
    user.name;

    document.getElementById(
      "loginBtn"
    ).style.display = "none";

    document.getElementById(
      "signupBtn"
    ).style.display = "none";
  }
};
function logoutUser(){

  localStorage.removeItem(
    "loggedUser"
  );

  window.location.reload();
}
async function autoSubmitDustbinComplaint(){

  const dustbinId =
  document.getElementById(
    "dustbinId"
  ).value;

  const location =
  document.getElementById(
    "locationSearch"
  ).value;

  if(!dustbinId){

    alert(
      "No Dustbin QR Found"
    );

    return;
  }

  if(location === ""){

    alert(
      "Location not detected"
    );

    return;
  }

  try{

    const response =
    await fetch(
      "http://localhost:5000/qr-complaint",

      {
        method:"POST",

        headers:{
          "Content-Type":"application/json"
        },

        body:JSON.stringify({

          dustbinId,

          location,

          complaintType:
          "Garbage Overflow",

          complaintDetails:
          "Dustbin is full and needs cleaning immediately."
        })
      }
    );

    const data =
    await response.json();

    if(data.success){

      alert(
        "Complaint Submitted Automatically"
      );

    }else{

      alert(
        "Submission Failed"
      );
    }

  }catch(error){

    console.log(error);

    alert(
      "Server Error"
    );
  }
}
/* =========================
   QR AUTO DETECT SYSTEM
========================= */

window.addEventListener("load", () => {

  // Read URL parameters
  const params =
  new URLSearchParams(
    window.location.search
  );

  // Get dustbin ID
  const dustbinId =
  params.get("dustbinId");

  console.log(
    "Detected Dustbin:",
    dustbinId
  );

  // If QR contains dustbin ID
  if(dustbinId){

    // Auto fill input box
    document.getElementById(
      "dustbinId"
    ).value = dustbinId;

    // Auto detect location
    getCurrentLocation();

    // Optional popup
    alert(
      "Dustbin Detected: " +
      dustbinId
    );
  }
});