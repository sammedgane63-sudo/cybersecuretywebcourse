
// LOADER

window.onload = () => {
setTimeout(()=>{
document.getElementById("loader").style.display="none";
},3000)
}


// TYPED TEXT

new Typed("#typed",{

strings:[
"Ethical Hacking",
"Penetration Testing",
"Bug Bounty",
"Red Team Operations",
"Cyber Defense"
],

typeSpeed:60,
backSpeed:40,
loop:true

})


// SKILL BARS

const bars = document.querySelectorAll(".progress")

function animateBars(){

bars.forEach(bar=>{
bar.style.width = bar.dataset.width
})

}

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

animateBars()

}

})


// THREE JS BACKGROUND

const scene = new THREE.Scene()

const camera = new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
1000
)

const renderer = new THREE.WebGLRenderer({
canvas:document.getElementById("bg"),
alpha:true
})

renderer.setSize(window.innerWidth,window.innerHeight)

camera.position.z=5

// PARTICLES

const particlesGeometry = new THREE.BufferGeometry()
const particlesCount = 2000

const posArray = new Float32Array(particlesCount*3)

for(let i=0;i<particlesCount*3;i++){
posArray[i]=(Math.random()-0.5)*10
}

particlesGeometry.setAttribute(
"position",
new THREE.BufferAttribute(posArray,3)
)

const particlesMaterial = new THREE.PointsMaterial({
size:0.02,
color:0x00ff9f
})

const particlesMesh = new THREE.Points(
particlesGeometry,
particlesMaterial
)

scene.add(particlesMesh)

// ANIMATION LOOP

function animate(){

requestAnimationFrame(animate)

particlesMesh.rotation.y +=0.0005

renderer.render(scene,camera)

}

animate()


// GSAP FADE

gsap.from(".hero h1",{
opacity:0,
y:50,
duration:1.5
})

gsap.from(".hero p",{
opacity:0,
y:30,
delay:0.5
})
