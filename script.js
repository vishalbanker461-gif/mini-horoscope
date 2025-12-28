let planetGameActive = false;

function showSlide(slideId){
    document.querySelectorAll('.slide').forEach(s=>s.classList.remove('active'));
    document.getElementById(slideId).classList.add('active');
    planetGameActive = (slideId === "planetGame");
}

showSlide('astroLuck');

let darkMode = true;
const modeBtn = document.getElementById("modeBtn");
const sunMoon = document.getElementById("sunMoon");

if(modeBtn){
    modeBtn.addEventListener("click", ()=>{
        darkMode = !darkMode;
        if(darkMode){
            document.body.style.background = "radial-gradient(circle at bottom, #020024, #000)";
            sunMoon.style.background = "radial-gradient(circle,#ffe259,#ffa751)";
            sunMoon.style.boxShadow = "0 0 40px #ffae00";
        } else {
            document.body.style.background = "radial-gradient(circle at bottom, #f0f2f5, #a1c4fd)";
            sunMoon.style.background = "radial-gradient(circle,#f0f0f0,#b0b0ff)";
            sunMoon.style.boxShadow = "0 0 40px #a0a0ff";
        }
    });
}

const zodiacData = {
    "♈ Aries": "Bold and confident","♉ Taurus": "Patient and reliable","♊ Gemini": "Curious and adaptable",
    "♋ Cancer": "Emotional and nurturing","♌ Leo": "Proud and charismatic","♍ Virgo": "Analytical and detail-oriented",
    "♎ Libra": "Balanced and diplomatic","♏ Scorpio": "Passionate and resourceful","♐ Sagittarius": "Adventurous and optimistic",
    "♑ Capricorn": "Disciplined and responsible","♒ Aquarius": "Innovative and independent","♓ Pisces": "Creative and empathetic"
};

function getZodiac(day, month){
    if ((month==3 && day>=21)||(month==4 && day<=19)) return "♈ Aries";
    if ((month==4 && day>=20)||(month==5 && day<=20)) return "♉ Taurus";
    if ((month==5 && day>=21)||(month==6 && day<=20)) return "♊ Gemini";
    if ((month==6 && day>=21)||(month==7 && day<=22)) return "♋ Cancer";
    if ((month==7 && day>=23)||(month==8 && day<=22)) return "♌ Leo";
    if ((month==8 && day>=23)||(month==9 && day<=22)) return "♍ Virgo";
    if ((month==9 && day>=23)||(month==10 && day<=22)) return "♎ Libra";
    if ((month==10 && day>=23)||(month==11 && day<=21)) return "♏ Scorpio";
    if ((month==11 && day>=22)||(month==12 && day<=21)) return "♐ Sagittarius";
    if ((month==12 && day>=22)||(month==1 && day<=19)) return "♑ Capricorn";
    if ((month==1 && day>=20)||(month==2 && day<=18)) return "♒ Aquarius";
    return "♓ Pisces";
}

const timeFortunes = {
    morning: ["Calm and reflective today","Perfect for planning","Focus on mindfulness"],
    afternoon: ["Active and productive","Energy high","Take bold steps"],
    night: ["Relax and meditate","Reflect on the day","Dream big tonight"]
};

const starTips = ["Trust your intuition today ✨","A small surprise is coming 🌟","Focus on your goals 🚀","Talk to a loved one ❤️","Learn something new 📚"];

function showHoroscope(){
    const dob = document.getElementById("dob").value;
    if(!dob){ alert("Select your Date of Birth"); return; }
    const d = new Date(dob);
    const sign = getZodiac(d.getDate(), d.getMonth()+1);
    document.getElementById("zodiacCard").innerHTML = `${sign} - ${zodiacData[sign]}`;
    const luck = Math.floor(Math.random()*51)+50;
    document.getElementById("luckBar").style.width = luck + "%";
    document.getElementById("luckPercent").innerText = luck + "%";
    const hour = new Date().getHours();
    let fortuneArray = hour<12 ? timeFortunes.morning : (hour<18 ? timeFortunes.afternoon : timeFortunes.night);
    document.getElementById("result").innerHTML = fortuneArray[Math.floor(Math.random()*fortuneArray.length)];
}

document.getElementById("askStarsBtn")?.addEventListener("click", ()=>{
    const tip = starTips[Math.floor(Math.random()*starTips.length)];
    document.getElementById("result").innerHTML = tip;
});

const wheelCanvas = document.getElementById("wheelCanvas");
if(wheelCanvas){
    const wheelCtx = wheelCanvas.getContext("2d");
    const wheelSegments = ["♈ Aries","♉ Taurus","♊ Gemini","♋ Cancer","♌ Leo","♍ Virgo","♎ Libra","♏ Scorpio","♐ Sagittarius","♑ Capricorn","♒ Aquarius","♓ Pisces"];
    const colors = ["#FF5C5C","#FFB55C","#FFF55C","#5CFF5C","#5CFFB5","#5CFFFF","#5C5CFF","#B55CFF","#FF5CFF","#FF5CB5","#FF5C8C","#FF8C5C"];
    let wheelAngle = 0;

    function drawWheel(){
        const ctx = wheelCtx;
        const center = wheelCanvas.width/2;
        const radius = wheelCanvas.width/2 -10;
        const segAngle = 2*Math.PI / wheelSegments.length;
        ctx.clearRect(0,0,wheelCanvas.width,wheelCanvas.height);
        wheelSegments.forEach((seg,i)=>{
            ctx.beginPath();
            ctx.moveTo(center,center);
            ctx.arc(center,center,radius,i*segAngle,i*segAngle+segAngle);
            ctx.fillStyle = colors[i];
            ctx.fill();
            ctx.strokeStyle="#000"; ctx.stroke();
            ctx.save();
            ctx.translate(center,center);
            ctx.rotate(i*segAngle + segAngle/2 + wheelAngle);
            ctx.fillStyle="#000"; ctx.font="14px Arial"; ctx.textAlign="right";
            ctx.fillText(wheelSegments[i], radius-10,5);
            ctx.restore();
        });
    }
    drawWheel();

    document.getElementById("spinBtn").addEventListener("click", ()=>{
        let spin = Math.random()*Math.PI*4 + Math.PI*4;
        let duration = 3000;
        let start = null;
        const animate = timestamp=>{
            if(!start) start=timestamp;
            const progress = timestamp-start;
            const angle = easeOut(progress,duration,0,spin);
            wheelAngle+=angle;
            drawWheel();
            if(progress<duration) requestAnimationFrame(animate);
            else{
                const seg = Math.floor(((wheelAngle%(2*Math.PI)) / (2*Math.PI))*wheelSegments.length);
                document.getElementById("wheelResult").innerText = "Result: " + wheelSegments[(wheelSegments.length-seg)%wheelSegments.length];
            }
        }
        requestAnimationFrame(animate);
    });

    function easeOut(t,d,b,c){ return c*(1 - Math.pow(1-t/d,3)); }
}

const planetCanvas = document.getElementById("planetCanvas");
if(planetCanvas){
    const ctx = planetCanvas.getContext("2d");
    const player = {x:300,y:350,w:30,h:30,speed:6};
    const planets = [];
    let score=0;

    function spawnPlanet(){ planets.push({x:Math.random()*570,y:-30,r:15+Math.random()*15,speed:2+Math.random()*2}); }
    setInterval(()=>{ if(planetGameActive) spawnPlanet(); },1000);

    function gameLoop(){
        if(planetGameActive){
            ctx.clearRect(0,0,600,400);
            ctx.fillStyle="cyan"; ctx.fillRect(player.x,player.y,player.w,player.h);
            planets.forEach(p=>{
                p.y+=p.speed;
                ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,2*Math.PI); ctx.fillStyle="orange"; ctx.fill();
            });
            planets.forEach(p=>{
                if(player.x<p.x+p.r && player.x+player.w>p.x-p.r && player.y<p.y+p.r && player.y+player.h>p.y-p.r){
                    alert("Game Over! Score: "+score);
                    planets.length=0; score=0;
                }
            });
            for(let i=planets.length-1;i>=0;i--) if(planets[i].y>400){ planets.splice(i,1); score++; }
            document.getElementById("scoreDisplay").innerText="Score: "+score;
        }
        requestAnimationFrame(gameLoop);
    }
    gameLoop();

    document.addEventListener("keydown", e=>{
        if(player && planetGameActive){
            if(e.key==="ArrowLeft" && player.x>0) player.x-=player.speed;
            if(e.key==="ArrowRight" && player.x+player.w<600) player.x+=player.speed;
            if(e.key==="ArrowUp" && player.y>0) player.y-=player.speed;
            if(e.key==="ArrowDown" && player.y+player.h<400) player.y+=player.speed;
        }
    });
}
