const openButton = document.getElementById('open-sidebar')
const nav = document.getElementById('nav')

function openSidebar(){
  nav.classList.add('show')
  openButton.setAttribute('aria-expanded', 'true')
  nav.removeAttribute('inert')
}

function closeSidebar(){
  nav.classList.remove('show')
  openButton.setAttribute('aria-expanded', 'false')
  nav.setAttribute('inert', '')
}