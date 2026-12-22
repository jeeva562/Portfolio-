const nav = document.querySelector('nav');
const menu = document.querySelector('.menu');
function showMenu(open) {
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open ? 'Close menu' : 'Open menu');
  nav.classList.toggle('open',open);
}
menu.addEventListener('click',()=>showMenu(!nav.classList.contains('open')));
document.addEventListener('click',event=>{
  if(!menu.contains(event.target)) showMenu(false);
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && nav.classList.contains('open')){
    showMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin',event=>{
  if(!event.target.closest('header')) showMenu(false);
});
const details={
  temple:{
    repo:'Temple_Finder',
    description:'A cross-platform app for exploring temples remotely. Instead of looking at a single photo, visitors can turn the view through 360° and see how the temple grounds fit together.',
    role:'Developer in a team of four',
    dates:'July – August 2022',
    focus:'Panoramic viewing in Flutter'
  },
  nfc:{
    repo:'FLUTTER-NFC',
    description:'This Flutter app turns a phone into an NFC reader and writer. A user can store text, a web address or a UPI link on a tag, then scan the tag to read it back.',
    role:'Developer in a team of four',
    dates:'December 2022 – January 2023',
    focus:'Reading and writing NFC data'
  },
  movies:{
    repo:'movie_app_main',
    description:'I built a React app that requests movie data from an external API and displays the results in the browser. I used this project to practise connecting an interface to a changing data source.',
    role:'Solo developer',
    dates:'May – June 2024',
    focus:'API integration and React components'
  }
};
const cards = [...document.querySelectorAll('.project')];
const dialog = document.querySelector('dialog');
const closeButton = dialog.querySelector('.close');
let active;
function loadProject(index){
  active=index;
  const card=cards[index];
  const info=details[card.dataset.project];
  document.querySelector('#view-code').href='https://github.com/jeeva562/'+info.repo;
  document.querySelector('#detail-cover').src=card.querySelector('img').src;
  document.querySelector('#detail-kind').textContent=card.querySelector('.tech').textContent;
  document.querySelector('#detail-title').textContent=card.querySelector('.project-name').textContent;
  document.querySelector('#detail-description').textContent=info.description;
  const facts=document.querySelector('#facts');
  facts.replaceChildren();
  for(const [label,value] of [['My role',info.role],['Timeline',info.dates],['Focus',info.focus]]){
    const row=document.createElement('div');
    const dt=document.createElement('dt');
    const dd=document.createElement('dd');
    dt.textContent=label;
    dd.textContent=value;
    row.append(dt,dd);
    facts.append(row);
  }
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
  closeButton.focus();
}
cards.forEach((card,index)=>card.addEventListener('click',()=>loadProject(index)));
dialog.querySelector('.next').addEventListener('click',()=>loadProject((active+1)%cards.length));
closeButton.addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{
  if(event.target!==dialog)return;
  const rect=dialog.getBoundingClientRect();
  if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();
});
