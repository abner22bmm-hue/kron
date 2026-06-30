import './style.css'
import * as THREE from 'three'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// --- GSAP TEXT & SECTION ANIMATIONS ---

// Hero text reveal
gsap.to('.reveal-text', {
  y: 0,
  opacity: 1,
  duration: 1,
  stagger: 0.2,
  ease: 'power3.out',
  delay: 0.2
})

// Services Cards Reveal
gsap.to('.reveal-card', {
  scrollTrigger: {
    trigger: '.services',
    start: 'top 70%',
  },
  y: 0,
  opacity: 1,
  duration: 0.8,
  stagger: 0.2,
  ease: 'power3.out'
})

// FAQ Items Reveal
const faqItems = document.querySelectorAll('.faq-item')
faqItems.forEach((item) => {
  gsap.to(item, {
    scrollTrigger: {
      trigger: item,
      start: 'top 85%',
    },
    y: 0,
    opacity: 1,
    duration: 0.8,
    ease: 'power3.out'
  })
})

// Experience Section Scroll Texts
const expTexts = document.querySelectorAll('.scroll-trigger-text')
expTexts.forEach((text, i) => {
  ScrollTrigger.create({
    trigger: text,
    start: 'top center',
    end: 'bottom center',
    toggleClass: 'active',
    // markers: true // for debugging
  })
})

// --- THREE.JS BACKGROUND/3D EXPERIENCE ---

const canvas = document.querySelector('#webgl-canvas')

const scene = new THREE.Scene()
// Transparent background to let CSS colors show through in non-3D sections
// But we can add a slight fog for depth
scene.fog = new THREE.FogExp2(0x001F3F, 0.05)

const sizes = {
  width: window.innerWidth,
  height: window.innerHeight
}

const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.z = 5
camera.position.y = 0
scene.add(camera)

const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
  alpha: true,
  antialias: true
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

// Objects: Abstract particles/nodes representing 'neural network' or 'agents'
const particlesGeometry = new THREE.BufferGeometry()
const particlesCount = 700
const posArray = new Float32Array(particlesCount * 3)

for(let i = 0; i < particlesCount * 3; i++) {
  // Spread particles wide
  posArray[i] = (Math.random() - 0.5) * 20
}

particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3))

// Material
const material = new THREE.PointsMaterial({
  size: 0.05,
  color: 0xffffff,
  transparent: true,
  opacity: 0.8,
  blending: THREE.AdditiveBlending
})

// Mesh
const particlesMesh = new THREE.Points(particlesGeometry, material)
scene.add(particlesMesh)

// Geometric shape representing the 'Core AI'
const geometry = new THREE.IcosahedronGeometry(1.5, 0)
const coreMaterial = new THREE.MeshBasicMaterial({
  color: 0xffffff,
  wireframe: true,
  transparent: true,
  opacity: 0.3
})
const coreMesh = new THREE.Mesh(geometry, coreMaterial)
// Hide initially, show in experience section
coreMesh.position.z = -10
coreMesh.position.x = 2
scene.add(coreMesh)


// --- 3D SCROLL ANIMATION ---
// Tie camera/objects to scroll position specifically in the experience section
let scrollY = window.scrollY

window.addEventListener('scroll', () => {
  scrollY = window.scrollY
})

// Animate Core Mesh during the experience section
gsap.to(coreMesh.position, {
  scrollTrigger: {
    trigger: '.experience',
    start: 'top bottom',
    end: 'bottom top',
    scrub: 1
  },
  z: 2,
  x: 0,
  y: 0,
  rotationX: Math.PI * 2,
  rotationY: Math.PI * 2
})

gsap.to(coreMaterial, {
  scrollTrigger: {
    trigger: '.experience',
    start: 'top center',
    end: 'bottom top',
    scrub: true
  },
  opacity: 1
})

// Camera movement based on general scroll
gsap.to(camera.position, {
  scrollTrigger: {
    trigger: 'body',
    start: 'top top',
    end: 'bottom bottom',
    scrub: true
  },
  y: -2,
  z: 8
})


// Resize handler
window.addEventListener('resize', () => {
  sizes.width = window.innerWidth
  sizes.height = window.innerHeight

  camera.aspect = sizes.width / sizes.height
  camera.updateProjectionMatrix()

  renderer.setSize(sizes.width, sizes.height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

// Animation Loop
const clock = new THREE.Clock()

const tick = () => {
  const elapsedTime = clock.getElapsedTime()

  // Slowly rotate particles
  particlesMesh.rotation.y = elapsedTime * 0.05
  particlesMesh.rotation.x = elapsedTime * 0.02

  // Slowly rotate core
  coreMesh.rotation.x += 0.002
  coreMesh.rotation.y += 0.003

  // Slight float effect on camera based on mouse (optional, for premium feel)

  renderer.render(scene, camera)
  window.requestAnimationFrame(tick)
}

tick()
