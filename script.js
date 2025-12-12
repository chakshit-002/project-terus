function homePageAnimation(){
    // value set kr rhe hai uski 
gsap.set('.mslides',{
    scale: 5,
})

// video element ko clip krna hai mtlb kaatna hai 
    // on clippywebsite

var tl = gsap.timeline({
    scrollTrigger:{
        trigger:'.home',
        start:"top top",
        scrub:1.2,
        // pin:true,
        // yahan changes krne pdege pin ki jgah diikkat arhi thi na 
        end:"bottom bottom",
        // markers:true,
    },
})

// same flag pass krege jisshe dono ek ke baad na hokr saath saath ho 
tl.to('.vdodiv',{
    '--clip': '0%',
    ease: Power2,
    
   
},'saathZoomOut')

tl.to('.mslides',{
    scale:1,
    ease:Power2,
},'saathZoomOut')

tl.to('.lftMove',{
    xPercent: -30,
    stagger: 0.02,
    ease:Power4,
},'saathMove')

tl.to('.rhtMove',{
    xPercent: -20,
    stagger: 0.02,
    ease:Power4,
},'saathMove')            
}

homePageAnimation();


function realPageAnimation(){
    gsap.to('.slide',{
        scrollTrigger:{
            trigger: ".real",
            start: "top top",
            end: "bottom bottom",
            // markers: true,
            scrub:1,
        },
        xPercent: -200,
        ease: Power4,
    })
}

realPageAnimation();

function teamAnimation(){
    document.querySelectorAll('.listelem').forEach(function(el){
        el.addEventListener('mousemove',function(dets){
    
            // mereko jese cursor move kru toh image move kre cursor ke saath saath  vo banana hai toh uske liye utils.mapRange use krege
            // 0 se window.innerWidth -> ke bich mei chle toh -200 se 200 tk ki value dena 
            // aur phir mouse ke value ke saath saath chla denge
            // then jo value aaegi usko animate krwa denge x axis pr 
            
            gsap.to(this.querySelector('.picture'),{
                opacity:1,
                ease:Power4,
                duration:.5,
                x: gsap.utils.mapRange(0,window.innerWidth,-200,200,dets.clientX),
            })
        })
    
        el.addEventListener('mouseleave',function(dets){
            gsap.to(this.querySelector('.picture'),{
                opacity:0,
                duration:0.5,
                ease: Power4,
            })
        })
    })
}

teamAnimation();

function paraAnimation(){
    var clutter = "";
document.querySelector('.textpara').textContent.split('').forEach(function(e){
    if(e==' '){
        clutter = clutter + `<span>&nbsp;</span>`
    }
    // nbsp -> non breaking space
    clutter = clutter + `<span>${e}</span>`
})

document.querySelector('.textpara').innerHTML = clutter;

gsap.set('.textpara span',{opacity: .1})
gsap.to('.textpara span',{
    opacity:1,
    stagger: 0.04,
    ease: Power4,
    scrollTrigger:{
        trigger: '.para',
        start: 'top 60%',
        end: 'bottom 90%',
        scrub: 1,
        // markers:true,
    }
})
}

paraAnimation();


function capsulesAnimation(){
    gsap.to('.capsule:nth-child(2)',{
        scrollTrigger:{
            trigger:'.capsules',
            start:"top 70%",
            end: 'bottom bottom',
            scrub:1,
            // markers:true,
        },
        y:0,
        ease:Power4,
    })
}

capsulesAnimation();


function bodyColorChange(){
    document.querySelectorAll('.section').forEach(function(e){
        ScrollTrigger.create({
            trigger:e,
            start: 'top 50%',
            end: 'bottom 50%',
            // markers : true,
            onEnter: function(){
                document.body.setAttribute('theme',e.dataset.color);
                // dataset uss e -> section mei 
            },
            onEnterBack:function(){
                document.body.setAttribute('theme',e.dataset.color);
            }
        })
    })
}

bodyColorChange();