const menuToggle=document.getElementById('menuToggle');const nav=document.getElementById('nav');menuToggle.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));document.getElementById('year').textContent=new Date().getFullYear();
// Replace this number with your official WhatsApp business number, digits only, including Qatar country code.
const WHATSAPP_NUMBER='97430544802';
document.getElementById('whatsapp').href=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello GulfJobs, I would like to enquire about your manpower services.')}`;
document.getElementById('inquiryForm').addEventListener('submit',function(e){e.preventDefault();const data=new FormData(this);const message=`Hello GulfJobs, my inquiry details:\\nName: ${data.get('name')}\\nService: ${data.get('type')}\\nPhone: ${data.get('phone')}\\nMessage: ${data.get('message')||'Please contact me.'}`;window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,'_blank');});
// Contact details, email, and WhatsApp number are sample brand details; confirm them before publishing.
