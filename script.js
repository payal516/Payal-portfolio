// ─── NAVBAR SCROLL EFFECT ───
const header = document.getElementById('header')
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled')
    } else {
        header.classList.remove('scrolled')
    }
})

// ─── MOBILE MENU ───
const menuToggle = document.getElementById('menuToggle')
const navbar = document.querySelector('.navbar')

menuToggle.addEventListener('click', () => {
    navbar.classList.toggle('open')
})

document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('open')
    })
})

// ─── ACTIVE NAVBAR LINK ON SCROLL ───
const sections = document.querySelectorAll('section')
const navLinks = document.querySelectorAll('.navbar a')

window.addEventListener('scroll', () => {
    let current = ''
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id')
        }
    })
    navLinks.forEach(link => {
        link.classList.remove('active')
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active')
        }
    })
})

// ─── SCROLL REVEAL ANIMATION ───
const revealElements = document.querySelectorAll('.reveal')

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible')
            }, index * 100)
        }
    })
}, { threshold: 0.1 })

revealElements.forEach(el => revealObserver.observe(el))

// ─── TYPING EFFECT ───
const roles = ['Full Stack Developer', 'MERN Stack Developer', 'React Developer', 'Problem Solver']
let roleIndex = 0
let charIndex = 0
let isDeleting = false
const roleEl = document.getElementById('roleText')

function typeEffect() {
    const currentRole = roles[roleIndex]

    if (isDeleting) {
        roleEl.textContent = currentRole.substring(0, charIndex - 1)
        charIndex--
    } else {
        roleEl.textContent = currentRole.substring(0, charIndex + 1)
        charIndex++
    }

    if (!isDeleting && charIndex === currentRole.length) {
        setTimeout(() => { isDeleting = true }, 2000)
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false
        roleIndex = (roleIndex + 1) % roles.length
    }

    const speed = isDeleting ? 60 : 100
    setTimeout(typeEffect, speed)
}

setTimeout(typeEffect, 1500)

// ─── SMOOTH SCROLL FOR BUTTONS ───
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault()
        const target = document.querySelector(this.getAttribute('href'))
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' })
        }
    })
})