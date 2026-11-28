const collections=window.WARD_COLLECTIONS;
const grid=document.getElementById('collectionGrid');
const dialog=document.getElementById('galleryDialog');
const q=id=>document.getElementById(id);

collections.forEach((item,i)=>{
  const card=document.createElement('button');
  card.className='collection-card card-'+i;
  card.setAttribute('aria-label','View '+item.name+' collection');
  card.innerHTML=`<div class="image-wrap"><img src="${item.cover}" alt="${item.original?'Photograph by Ward Wang':'Demonstration image'} for ${item.name}" loading="${i?'lazy':'eager'}" /><span class="image-overlay">VIEW STORY</span></div><div class="card-meta"><div><span class="micro">${item.category}</span><h3>${item.name}<span class="italic">.</span></h3><p>${item.subtitle}</p></div><span class="card-year">${item.year}</span></div>`;
  card.addEventListener('click',()=>openGallery(i));
  grid.appendChild(card);
});

function openGallery(index){
  const c=collections[index];
  q('galleryKicker').textContent=c.category+'  /  '+c.year;
  q('galleryTitle').textContent=c.name;
  q('galleryDesc').textContent=c.description;
  q('galleryCounter').textContent=String(c.photos.length).padStart(2,'0')+' PHOTOGRAPHS';
  q('galleryDisclaimer').textContent=c.original?'ALL IMAGES IN THIS COLLECTION © WARD WANG':'DEMONSTRATION IMAGERY — NOT PHOTOGRAPHS BY WARD WANG';
  const gallery=q('verticalGallery');gallery.replaceChildren();
  c.photos.forEach((photo,i)=>{
    const figure=document.createElement('figure');figure.className='story-photo';
    const img=document.createElement('img');
    img.src=photo.src;
    img.alt=photo.title+(c.original?' — photograph by Ward Wang':' — demonstration image');
    img.loading=i<2?'eager':'lazy';
    const caption=document.createElement('figcaption');
    const title=document.createElement('span');title.textContent=photo.title;
    const meta=document.createElement('span');meta.textContent=photo.meta;
    caption.append(title,meta);
    figure.append(img,caption);gallery.appendChild(figure);
  });
  dialog.showModal();dialog.scrollTop=0;document.body.classList.add('modal-open');
  history.replaceState(null,'','#'+c.id);
}

function closeGallery(){dialog.close();document.body.classList.remove('modal-open');history.replaceState(null,'','#work')}
q('closeGallery').addEventListener('click',closeGallery);
q('closeGalleryX').addEventListener('click',closeGallery);
q('closeGalleryBottom').addEventListener('click',closeGallery);
dialog.addEventListener('click',e=>{if(e.target===dialog)closeGallery()});
dialog.addEventListener('close',()=>document.body.classList.remove('modal-open'));
q('menuContact').addEventListener('click',()=>{document.getElementById('about').scrollIntoView({behavior:'smooth'})});
q('year').textContent=new Date().getFullYear();
