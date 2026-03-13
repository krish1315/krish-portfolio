// smooth scroll

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener('click', function (e) {

e.preventDefault();

document.querySelector(this.getAttribute('href')).scrollIntoView({
behavior: 'smooth'
});

});

});


// reveal animation

const cards = document.querySelectorAll(".project-card");

window.addEventListener("scroll", () => {

cards.forEach(card => {

const cardTop = card.getBoundingClientRect().top;

if(cardTop < window.innerHeight - 100){

card.style.opacity = "1";
card.style.transform = "translateY(0)";

}

});

});

function showDetails(project){

if(project === "basketball"){
alert("Basketball Detection Model\n\nUses computer vision to detect basketball objects in real time using object detection algorithms.");
}

if(project === "traffic"){
alert("AI Traffic Prediction System\n\nUses computer vision and AI to monitor vehicles and predict congestion levels.");
}

if(project === "accident"){
alert("AI Road Accident Alert System\n\nDetects accidents using AI and immediately sends alerts to authorities.");
}

if(project === "car"){
alert("Bluetooth Controlled Car\n\nIoT based robotic car controlled through Bluetooth from mobile device.");
}

if(project === "irrigation"){
alert("Smart Irrigation System\n\nAutomates irrigation based on soil moisture sensor data.");
}

if(project === "ayurveda"){
alert("Real or Fake Ayurveda Detection Device\n\nUses sensor array to analyze chemical signatures of medicines.");
}

if(project === "medivault"){
alert("MediVault\n\nSecure medical vault storing patient records and redistributing surplus medical supplies.");
}

}

window.addEventListener("scroll", () => {

const scroll = window.scrollY

document.querySelectorAll(".char").forEach((el,i)=>{

el.style.transform = `translateY(${scroll * (0.05 + i*0.01)}px)`

})

})

if(project === "dailyflow"){
alert("DailyFlow – Organization Management System\n\nBuilt during the Odoo Hackathon. Includes Admin, HR and User login. Users can request leave, HR/Admin can approve leave and track attendance. Admin manages employee records and payroll history.");
}