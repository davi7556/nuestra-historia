/*======================================================
            NUESTRA HISTORIA
        JAVASCRIPT PARTE 1 DE 3
======================================================*/


//==============================================
// ELEMENTOS
//==============================================

const book = document.querySelector(".book");

const pages = document.querySelectorAll(".page");

const openButton = document.getElementById("openBook");

const nextButton = document.getElementById("next");

const prevButton = document.getElementById("prev");


//==============================================
// VARIABLES
//==============================================

let currentPage = 0;

let opened = false;

let animationRunning = false;


//==============================================
// CONFIGURAR Z-INDEX
//==============================================

function organizePages(){

    pages.forEach((page,index)=>{

        page.style.zIndex = pages.length - index;

    });

}

organizePages();


//==============================================
// ABRIR LIBRO
//==============================================

function openBook(){

    if(opened) return;

    opened = true;

    book.classList.add("abierto");

    openButton.style.display="none";

}

openButton.addEventListener("click",openBook);


//==============================================
// PASAR A LA SIGUIENTE PAGINA
//==============================================

function nextPage(){

    if(animationRunning) return;

    if(!opened) return;

    if(currentPage>=pages.length) return;

    animationRunning=true;

    pages[currentPage].classList.add("pasada");

    pages[currentPage].classList.remove("activa");

    currentPage++;

    if(currentPage<pages.length){

        pages[currentPage].classList.add("activa");

    }

    setTimeout(()=>{

        animationRunning=false;

        updateButtons();

    },1200);

}


//==============================================
// REGRESAR PAGINA
//==============================================

function previousPage(){

    if(animationRunning) return;

    if(!opened) return;

    if(currentPage<=0) return;

    animationRunning=true;

    currentPage--;

    pages[currentPage].classList.remove("pasada");

    pages[currentPage].classList.add("activa");

    setTimeout(()=>{

        animationRunning=false;

        updateButtons();

    },1200);

}


//==============================================
// BOTONES
//==============================================

nextButton.addEventListener("click",nextPage);

prevButton.addEventListener("click",previousPage);


//==============================================
// HABILITAR / DESHABILITAR BOTONES
//==============================================

function updateButtons(){

    if(currentPage<=0){

        prevButton.disabled=true;

        prevButton.style.opacity=".5";

    }else{

        prevButton.disabled=false;

        prevButton.style.opacity="1";

    }

    if(currentPage>=pages.length){

        nextButton.disabled=true;

        nextButton.style.opacity=".5";

    }else{

        nextButton.disabled=false;

        nextButton.style.opacity="1";

    }

}

updateButtons();


//==============================================
// TECLADO
//==============================================

document.addEventListener("keydown",(e)=>{

    if(e.key==="ArrowRight"){

        nextPage();

    }

    if(e.key==="ArrowLeft"){

        previousPage();

    }

});


//==============================================
// RUEDA DEL MOUSE
//==============================================

let wheelLock=false;

window.addEventListener("wheel",(event)=>{

    if(wheelLock) return;

    wheelLock=true;

    setTimeout(()=>{

        wheelLock=false;

    },500);

    if(event.deltaY>0){

        nextPage();

    }else{

        previousPage();

    }

});


//==============================================
// ACTIVAR PRIMERA PAGINA
//==============================================

if(pages.length>0){

    pages[0].classList.add("activa");

}
/*======================================================
            NUESTRA HISTORIA
        JAVASCRIPT PARTE 2 DE 3
======================================================*/


//==============================================
// EFECTO 3D CON EL MOUSE
//==============================================

const scene = document.querySelector(".scene");

scene.addEventListener("mousemove",(e)=>{

    if(!opened) return;

    const rect = scene.getBoundingClientRect();

    const x = (e.clientX - rect.left) / rect.width;

    const y = (e.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 12;

    const rotateX = (0.5 - y) * 6;

    book.style.transform =
        `rotateX(${rotateX}deg) rotateY(${rotateY - 12}deg)`;

});

scene.addEventListener("mouseleave",()=>{

    if(!opened) return;

    book.style.transform="rotateY(-12deg)";

});


//==============================================
// CREAR PETALOS
//==============================================

function createPetal(){

    const petal = document.createElement("div");

    petal.className="petal";

    petal.innerHTML="🌸";

    petal.style.position="fixed";

    petal.style.left=Math.random()*100+"vw";

    petal.style.top="-60px";

    petal.style.fontSize=(18+Math.random()*18)+"px";

    petal.style.pointerEvents="none";

    petal.style.zIndex="-1";

    petal.style.opacity=.7;

    const duration=8+Math.random()*8;

    petal.animate(

        [

            {

                transform:"translate(0,0) rotate(0deg)"

            },

            {

                transform:`translate(${Math.random()*250-125}px,110vh)
                rotate(${720+Math.random()*720}deg)`

            }

        ],

        {

            duration:duration*1000,

            easing:"linear"

        }

    );

    document.body.appendChild(petal);

    setTimeout(()=>{

        petal.remove();

    },duration*1000);

}

setInterval(createPetal,900);


//==============================================
// DESTELLOS MAGICOS
//==============================================

function sparkle(){

    const star=document.createElement("div");

    star.innerHTML="✦";

    star.style.position="fixed";

    star.style.left=Math.random()*100+"vw";

    star.style.top=Math.random()*100+"vh";

    star.style.color="white";

    star.style.fontSize=(10+Math.random()*18)+"px";

    star.style.pointerEvents="none";

    star.style.opacity=0;

    star.style.zIndex="-1";

    document.body.appendChild(star);

    star.animate(

        [

            {

                opacity:0,

                transform:"scale(.2)"

            },

            {

                opacity:1,

                transform:"scale(1.6)"

            },

            {

                opacity:0,

                transform:"scale(.2)"

            }

        ],

        {

            duration:2500

        }

    );

    setTimeout(()=>{

        star.remove();

    },2500);

}

setInterval(sparkle,400);


//==============================================
// EFECTO DE LUZ EN LAS PAGINAS
//==============================================

pages.forEach((page)=>{

    page.addEventListener("mousemove",(e)=>{

        const rect=page.getBoundingClientRect();

        const x=e.clientX-rect.left;

        const y=e.clientY-rect.top;

        page.style.background=

        `radial-gradient(circle at ${x}px ${y}px,
        rgba(255,255,255,.65),
        rgba(255,250,245,1) 45%)`;

    });

    page.addEventListener("mouseleave",()=>{

        page.style.background="";

    });

});


//==============================================
// ANIMACION DE ENTRADA
//==============================================

window.addEventListener("load",()=>{

    book.animate(

        [

            {

                transform:"translateY(80px) scale(.85)",

                opacity:0

            },

            {

                transform:"translateY(0px) scale(1)",

                opacity:1

            }

        ],

        {

            duration:1800,

            easing:"ease"

        }

    );

});


//==============================================
// BOTONES CON EFECTO
//==============================================

document.querySelectorAll("button").forEach((button)=>{

    button.addEventListener("mouseenter",()=>{

        button.animate(

            [

                {

                    transform:"translateY(0px)"

                },

                {

                    transform:"translateY(-5px)"

                }

            ],

            {

                duration:250,

                fill:"forwards"

            }

        );

    });

    button.addEventListener("mouseleave",()=>{

        button.animate(

            [

                {

                    transform:"translateY(-5px)"

                },

                {

                    transform:"translateY(0px)"

                }

            ],

            {

                duration:250,

                fill:"forwards"

            }

        );

    });

});


//==============================================
// EFECTO SUAVE AL PASAR PAGINA
//==============================================

pages.forEach((page)=>{

    page.addEventListener("transitionstart",()=>{

        page.style.boxShadow=

        "0 20px 50px rgba(0,0,0,.35)";

    });

    page.addEventListener("transitionend",()=>{

        page.style.boxShadow="";

    });

});