// popupchiki
const popupOverlay = document.querySelector(".popup-overlay")
const btnPopupShow = document.getElementById('show-popup')
const btnPopupHide = document.getElementById('popup-close')

function togglePopup() {
    popupOverlay.classList.toggle('popup--hide')
}

btnPopupShow.addEventListener("click", togglePopup)
btnPopupHide.addEventListener("click", togglePopupHide)

function togglePopupHide() {
    popupOverlay.classList.add('popup--hide')
}

// accordionchiki
const accordionHeaders = document.querySelectorAll('.accordion-header')

accordionHeaders.forEach((header) => {
    header.addEventListener('click', () => {
        accordionHeaders.forEach((head) => {
            if (head !== header) {
                head.classList.remove('active')
                head.nextElementSibling.style.maxHeight = null
            }
        })

        header.classList.toggle('active')
        const content = header.nextElementSibling
        if (header.classList.contains('active')) {
            content.style.maxHeight = content.scrollHeight + 'px'
        } else {
            content.style.maxHeight = null
        }
    })
})

//vkladochki
const tabBtns = document.querySelectorAll('.tab-btn')

tabBtns.forEach((tabBtn) => {
    tabBtn.addEventListener('click', () => {
        tabBtns.forEach((tB) => tB.classList.remove('active'))
        document.querySelectorAll('.tab-content')
            .forEach((content) => content.classList.remove('active'))
        tabBtn.classList.add('active')
        document.getElementById(tabBtn.dataset.tab).classList.add('active')
    })
});

//tooltipchiki
const tooltipchiki = document.querySelectorAll('.tooltip-text')
const tooltip = document.querySelectorAll('.tooltip')

function HideTooltip() {
    tooltipchiki.forEach((el) => el
        .classList.remove('tooltip-show'))
}
function toggleTooltipShow(e) {
    e.target.closest(".tooltip")
        .querySelector('.tooltip-text')
        .classList.add('tooltip-show')
}

tooltip.forEach((el) => el
    .addEventListener('mouseout', HideTooltip))

tooltip.forEach((el) => el
    .addEventListener('mouseover', toggleTooltipShow))

//sliderochki
const slider = document.querySelector('.slider')
const slides = document.querySelectorAll('.slide')
const BtnPrevious = document.querySelector('.slider-arrow-left')
const BtnNext = document.querySelector('.slider-arrow-right')
const dots = document.querySelectorAll('.slider-dot')
let currentSlide = 0
let slideInterval

function showSlide(n) {
    clearInterval(slideInterval)
    
    if (n < 0) {
        currentSlide = slides.length - 1
    } else if (n >= slides.length) {
        currentSlide = 0
    } else {
        currentSlide = n
    }
    
    slider.style.transform = `translateX(-${currentSlide * 100}%)`
    
    slides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentSlide)
    })

    AutoSlide()

    dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === currentSlide)
    })
}

function AutoSlide() {
    slideInterval = setInterval(() => {
        let nextSlide = (currentSlide + 1) % slides.length;
        showSlide(nextSlide)
    }, 3000);
}

window.addEventListener('load', () => {
    showSlide(0)
});

BtnPrevious.addEventListener('click', () => {
    showSlide(currentSlide - 1)
})
BtnNext.addEventListener('click', () => {
    showSlide(currentSlide + 1)
})

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showSlide(index)
    })
})

//хочу бутстрап