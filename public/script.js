const API = "http://localhost:3000";


// ---------------- REGISTER ----------------

function register(){

const username = document.getElementById("username").value;
const password = document.getElementById("password").value;

if(!username || !password){
alert("Please fill all fields");
return;
}

fetch(API + "/register", {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify({username,password})
})
.then(res => res.text())
.then(data => {

alert(data);
window.location = "login.html";

})
.catch(err => {
console.error(err);
alert("Registration failed");
});

}



// ---------------- LOGIN ----------------

function login(){

const username = document.getElementById("username").value;
const password = document.getElementById("password").value;

if(!username || !password){
alert("Enter username and password");
return;
}

fetch(API + "/login", {

method: "POST",

headers:{
"Content-Type":"application/json"
},

body: JSON.stringify({username,password})

})
.then(res => res.json().catch(()=>null))
.then(data => {

if(!data || !data.token){

alert("Login failed. Wrong username or password.");
return;

}

localStorage.setItem("token", data.token);

window.location = "dashboard.html";

})
.catch(err => {

console.error(err);
alert("Server error");

});

}



// ---------------- SAVE NOTE ----------------

function saveNote(){

const text = document.getElementById("noteText").value;

if(!text){
alert("Write something first");
return;
}

fetch(API + "/notes", {

method:"POST",

headers:{
"Content-Type":"application/json"
},

body: JSON.stringify({
note: text,
userId: 1
})

})
.then(res => res.text())
.then(() => {

document.getElementById("noteText").value = "";

loadNotes();

});

}



// ---------------- LOAD NOTES ----------------

function loadNotes(){

fetch(API + "/notes/1")

.then(res => res.json())

.then(data => {

const container = document.getElementById("notesContainer");

container.innerHTML = "";

data.reverse().forEach(n => {

const card = document.createElement("div");

card.className = "note-card";

card.innerHTML = `
<button class="delete-btn" onclick="deleteNote(${n.id})">X</button>
<p class="note-text">${n.note}</p>
`;

container.appendChild(card);

});

});

}



// ---------------- DELETE NOTE ----------------

function deleteNote(id){

fetch(API + "/notes/" + id, {

method: "DELETE"

})
.then(() => loadNotes());

}



// ---------------- AUTO LOAD ----------------

if(document.getElementById("notesContainer")){
loadNotes();
}