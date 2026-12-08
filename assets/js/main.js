function toggleMenu(){
  const nav=document.querySelector('.links');
  const button=document.querySelector('.menu');
  if(!nav||!button)return;
  const opened=nav.classList.toggle('open');
  button.setAttribute('aria-expanded',String(opened));
}

document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
