document.getElementById('year').textContent = new Date().getFullYear()

const menu = document.querySelector('.menu')
const header = document.querySelector('header')

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open))
}

menu.hidden = false
menu.addEventListener('click', () => {
  setMenu(menu.getAttribute('aria-expanded') !== 'true')
})

document.addEventListener('click', event => {
  if (event.target !== menu) setMenu(false)
})

header.addEventListener('focusout', event => {
  if (!header.contains(event.relatedTarget)) setMenu(false)
})

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false)
    menu.focus()
  }
})
