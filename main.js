
function checkPassword(){
  const pass = document.getElementById("password").value;
  if(pass === "27/2/2003"){ // غيري الباسورد
   
    document.getElementById("song").play();
    window.scrollTo({top:window.innerHeight,behavior:"smooth"});
    calculateLoveTime();
  }
}

/* ===== العداد ===== */

const loveDate = new Date("4-12-2020"); // غيري التاريخ

function calculateLoveTime(){
  const now = new Date();

  let years = now.getFullYear() - loveDate.getFullYear();
  let months = now.getMonth() - loveDate.getMonth();
  let days = now.getDate() - loveDate.getDate();

  if(days < 0){
    months--;
    days += 30;
  }

  if(months < 0){
    years--;
    months += 12;
  }

  animateNumber("years",years);
  animateNumber("months",months);
  animateNumber("days",days);
}

function animateNumber(id,target){
  let current = 0;
  const el = document.getElementById(id);
  const interval = setInterval(()=>{
    current++;
    el.textContent = current;
    if(current >= target){
      clearInterval(interval);
    }
  },50);
}

/* ===== فتح الفويس ===== */

function openVoice(){
  const pass = document.getElementById("voicePass").value;
  if(pass === "27/2/2026"){ // غيري باسورد الفويس
    document.getElementById("song").pause();
    document.getElementById("voice").play();
  }
}
