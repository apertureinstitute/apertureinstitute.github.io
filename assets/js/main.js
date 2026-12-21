function toggleMenu(){
  const nav=document.querySelector('.links');
  const button=document.querySelector('.menu');
  if(!nav||!button)return;
  const opened=nav.classList.toggle('open');
  button.setAttribute('aria-expanded',String(opened));
}

document.addEventListener('keydown',event=>{
  if(event.key!=='Escape')return;
  const nav=document.querySelector('.links');
  const button=document.querySelector('.menu');
  if(nav?.classList.contains('open')){
    nav.classList.remove('open');
    button?.setAttribute('aria-expanded','false');
    button?.focus();
  }
});

document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());

// Preselect the program when an inquiry starts from a program page.
const programField=document.querySelector('#program');
if(programField){
  const requestedProgram=new URLSearchParams(window.location.search).get('program');
  if(requestedProgram && Array.from(programField.options).some(option=>option.value===requestedProgram || option.textContent.trim()===requestedProgram)){
    programField.value=requestedProgram;
  }
}

const inquiryForm=document.querySelector('#inquiry-form');
if(inquiryForm){
  const message=inquiryForm.querySelector('.form-message');
  const submit=inquiryForm.querySelector('button[type="submit"]');
  inquiryForm.addEventListener('submit',async event=>{
    event.preventDefault();
    if(!inquiryForm.reportValidity())return;
    const originalText=submit.textContent;
    submit.disabled=true;
    submit.textContent='Sending…';
    message.textContent='Sending your inquiry…';
    message.dataset.state='pending';
    try{
      const response=await fetch(inquiryForm.action,{
        method:'POST',
        body:new FormData(inquiryForm),
        headers:{'Accept':'application/json'}
      });
      if(!response.ok)throw new Error('Submission was not accepted. Please try again.');
      message.textContent='Thank you. Your inquiry has been sent successfully. We will be in touch.';
      message.dataset.state='success';
      inquiryForm.reset();
    }catch(error){
      message.textContent='We could not confirm your submission. Please try again or email apertureins26@gmail.com.';
      message.dataset.state='error';
    }finally{
      submit.disabled=false;
      submit.textContent=originalText;
    }
  });
}
