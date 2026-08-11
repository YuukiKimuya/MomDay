// ---- background clouds ----
  const cloudSVG = `<svg viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg"><ellipse cx="30" cy="38" rx="26" ry="16" fill="#ffffff"/><ellipse cx="60" cy="30" rx="24" ry="20" fill="#ffffff"/><ellipse cx="80" cy="40" rx="18" ry="14" fill="#ffffff"/></svg>`;
  const skyDeco = document.getElementById('skyDeco');
  [['c1'],['c2'],['c3'],['c4']].forEach(([cls])=>{
    const d = document.createElement('div');
    d.className = 'cloud ' + cls;
    d.innerHTML = cloudSVG;
    skyDeco.appendChild(d);
  });
  const sparklePositions = [[10,15],[85,25],[15,80],[90,70],[50,8],[70,90]];
  sparklePositions.forEach((pos,i)=>{
    const s = document.createElement('div');
    s.className='sparkle';
    s.style.left = pos[0]+'%'; s.style.top = pos[1]+'%';
    s.style.animationDelay = (i*0.5)+'s';
    s.innerHTML = `<svg width="14" height="14" viewBox="0 0 24 24" fill="#EFC873"><path d="M12 2l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/></svg>`;
    skyDeco.appendChild(s);
  });

  // ---- envelope open ----
  function openEnvelope(){
    const env = document.getElementById('envelope');
    if(env.classList.contains('opening')) return;
    env.classList.add('opening');
    setTimeout(()=>{
      document.getElementById('cover').classList.add('hidden');
      document.getElementById('book').classList.add('visible');
      document.getElementById('saveBtn').classList.add('show');
    }, 750);
  }

  // ---- photo upload (only for empty frames; becomes permanent once chosen) ----
  function triggerUpload(id){
    document.getElementById('file-'+id).click();
  }
  function loadPhoto(e,id){
    const file = e.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = function(ev){
      const img = document.getElementById('img-'+id);
      img.src = ev.target.result;
      img.style.display = 'block';
      const place = document.getElementById('place-'+id);
      if(place) place.style.display = 'none';
      const frame = document.getElementById('frame-'+id);
      frame.classList.add('filled');
      frame.classList.remove('upload');
      frame.onclick = null; // lock it in — no further changes, no delete option
    };
    reader.readAsDataURL(file);
  }

  // ---- page navigation ----
  const pages = Array.from(document.querySelectorAll('.page'));
  const dotsWrap = document.getElementById('dots');
  let current = 0;
  pages.forEach((_,i)=>{
    const dot = document.createElement('div');
    dot.className = 'dot' + (i===0 ? ' active' : '');
    dotsWrap.appendChild(dot);
  });
  const dots = Array.from(dotsWrap.children);

  function render(){
    pages.forEach((p,i)=>{
      p.classList.remove('active','prev');
      if(i === current) p.classList.add('active');
      else if(i < current) p.classList.add('prev');
    });
    dots.forEach((d,i)=> d.classList.toggle('active', i===current));
    document.getElementById('prevBtn').classList.toggle('disabled', current===0);
    document.getElementById('nextBtn').classList.toggle('disabled', current===pages.length-1);
  }
  function go(dir){
    const next = current + dir;
    if(next < 0 || next >= pages.length) return;
    current = next;
    render();
  }
  render();

  // swipe support
  let touchX = null;
  document.getElementById('book').addEventListener('touchstart', e=> touchX = e.touches[0].clientX);
  document.getElementById('book').addEventListener('touchend', e=>{
    if(touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if(dx > 40) go(-1);
    else if(dx < -40) go(1);
    touchX = null;
  });

  // ---- save / export finished card with photos baked in ----
  function downloadCard(){
    const clone = document.documentElement.cloneNode(true);
    const btn = clone.querySelector('#saveBtn');
    if(btn) btn.remove();
    const htmlContent = '<!DOCTYPE html>\n' + clone.outerHTML;
    const blob = new Blob([htmlContent], {type:'text/html'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'การ์ดวันแม่.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
