/* ── MOBILE HAMBURGER MENU ── */
(function(){
  var menu=document.getElementById('hamburger-menu');
  var navLinks=document.querySelector('.nav-links');
  if(menu && navLinks){
    menu.addEventListener('click',function(){
      menu.classList.toggle('active');
      navLinks.classList.toggle('mobile-open');
    });
    navLinks.querySelectorAll('a').forEach(function(link){
      link.addEventListener('click',function(){
        menu.classList.remove('active');
        navLinks.classList.remove('mobile-open');
      });
    });
  }
})();

/* ── HP BADGE PARTICLES ── */
(function(){
  var c=document.getElementById('hpParticles');
  if(!c)return;
  var cols=['99,179,237','79,209,197','167,139,250'];
  for(var i=0;i<10;i++){
    var p=document.createElement('div');
    p.className='hp-particle';
    var sz=Math.random()*2+1;
    var col=cols[Math.floor(Math.random()*cols.length)];
    p.style.cssText='width:'+sz+'px;height:'+sz+'px;left:'+(Math.random()*60+10)+'px;top:'+(Math.random()*60+10)+'px;background:rgba('+col+','+(Math.random()*.5+.3)+');box-shadow:0 0 '+(sz*3)+'px rgba('+col+',.8);--d:'+(Math.random()*2+1.5)+'s;--dl:'+(Math.random()*3)+'s;';
    c.appendChild(p);
  }
})();

/* ── NEURAL CANVAS ── */
(function(){
  var c=document.getElementById('nc'),ctx=c.getContext('2d'),W,H,N=[],S=[],mx=-9999,my=-9999;
  function resize(){W=c.width=window.innerWidth;H=c.height=window.innerHeight;}
  resize();window.addEventListener('resize',resize);
  window.addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;});
  function rand(a,b){return a+Math.random()*(b-a);}
  for(var i=0;i<90;i++) N.push({x:rand(0,W),y:rand(0,H),vx:rand(-.3,.3),vy:rand(-.3,.3),r:rand(1.5,3),p:rand(0,6.28),ps:rand(.01,.024),col:Math.random()>.5?'99,179,237':'79,209,197'});
  function frame(){
    ctx.clearRect(0,0,W,H);
    N.forEach(function(n){
      n.x+=n.vx;n.y+=n.vy;
      if(n.x<-40)n.x=W+40;if(n.x>W+40)n.x=-40;
      if(n.y<-40)n.y=H+40;if(n.y>H+40)n.y=-40;
      n.p+=n.ps;
      var dx=n.x-mx,dy=n.y-my,d=Math.sqrt(dx*dx+dy*dy);
      if(d<100){var f=(100-d)/100*.5;n.vx+=dx/d*f*.07;n.vy+=dy/d*f*.07;}
      n.vx*=.995;n.vy*=.995;
    });
    for(var i=0;i<N.length;i++) for(var j=i+1;j<N.length;j++){
      var a=N[i],b=N[j],dx=a.x-b.x,dy=a.y-b.y,d=Math.sqrt(dx*dx+dy*dy);
      if(d<160){
        ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);
        ctx.strokeStyle='rgba(99,179,237,'+(1-d/160)*.22+')';ctx.lineWidth=.7;ctx.stroke();
        if(Math.random()<.004) S.push({ax:a.x,ay:a.y,bx:b.x,by:b.y,t:0,sp:rand(.006,.016),col:Math.random()>.5?'99,179,237':'79,209,197'});
      }
    }
    for(var s=S.length-1;s>=0;s--){
      var sg=S[s];sg.t+=sg.sp;
      if(sg.t>=1){S.splice(s,1);continue;}
      var px=sg.ax+(sg.bx-sg.ax)*sg.t,py=sg.ay+(sg.by-sg.ay)*sg.t;
      var g=ctx.createRadialGradient(px,py,0,px,py,5);
      g.addColorStop(0,'rgba('+sg.col+',.9)');g.addColorStop(1,'rgba('+sg.col+',0)');
      ctx.beginPath();ctx.arc(px,py,5,0,6.28);ctx.fillStyle=g;ctx.fill();
    }
    N.forEach(function(n){
      var gw=.55+.45*Math.sin(n.p);
      var g=ctx.createRadialGradient(n.x,n.y,0,n.x,n.y,n.r*3.5);
      g.addColorStop(0,'rgba('+n.col+','+gw*.88+')');g.addColorStop(1,'rgba('+n.col+',0)');
      ctx.beginPath();ctx.arc(n.x,n.y,n.r*3.5,0,6.28);ctx.fillStyle=g;ctx.fill();
      ctx.beginPath();ctx.arc(n.x,n.y,n.r,0,6.28);
      ctx.fillStyle='rgba('+n.col+','+gw+')';ctx.fill();
    });
    requestAnimationFrame(frame);
  }
  frame();
})();

/* ── SCROLL REVEAL ── */
function reveal(){
  document.querySelectorAll('.rv,.rvl,.rvr').forEach(function(el){
    if(el.getBoundingClientRect().top<window.innerHeight-60) el.classList.add('on');
  });
}
window.addEventListener('scroll',reveal,{passive:true});reveal();

/* ── NAV SHADOW + ACTIVE LINK ── */
window.addEventListener('scroll',function(){
  document.querySelector('nav').style.boxShadow=scrollY>15?'0 4px 28px rgba(0,0,0,.28)':'';
},{passive:true});
var secs=document.querySelectorAll('[id]'),lks=document.querySelectorAll('.nav-links a');
window.addEventListener('scroll',function(){
  var cur='';
  secs.forEach(function(s){if(scrollY>=s.offsetTop-150)cur=s.id;});
  lks.forEach(function(a){a.style.color=a.getAttribute('href')==='#'+cur?'var(--wh)':'';});
},{passive:true});

/* ── 3D TILT ── */
document.querySelectorAll('.p-card,.a-card,.sk-card,.c-card,.ach-card').forEach(function(el){
  el.addEventListener('mousemove',function(e){
    var r=el.getBoundingClientRect(),x=((e.clientX-r.left)/r.width-.5)*7,y=((e.clientY-r.top)/r.height-.5)*7;
    el.style.transform='translateY(-5px) rotateX('+(-y)+'deg) rotateY('+x+'deg)';
    el.style.transition='border-color .3s,box-shadow .3s';
  });
  el.addEventListener('mouseleave',function(){
    el.style.transform='';el.style.transition='all .38s cubic-bezier(.34,1.56,.64,1)';
  });
});

/* ── CONTACT FORM ── */
function sendMsg(){
  var n=document.getElementById('fn').value.trim(),e=document.getElementById('fe').value.trim(),s=document.getElementById('fs').value.trim(),m=document.getElementById('fm').value.trim();
  var msg=document.getElementById('fmsg'),btn=document.getElementById('sb'),bt=document.getElementById('bt');
  msg.className='form-msg';
  if(!n||!e||!m){msg.className='form-msg er';msg.textContent='Please fill in your name, email and message.';return;}
  if(!/\S+@\S+\.\S+/.test(e)){msg.className='form-msg er';msg.textContent='Please enter a valid email address.';return;}
  btn.classList.add('loading');bt.textContent='Sending...';
  setTimeout(function(){
    window.location.href='mailto:hp237072@gmail.com?subject='+encodeURIComponent(s||'Portfolio Contact: '+n)+'&body='+encodeURIComponent('Name: '+n+'\nEmail: '+e+'\n\nMessage:\n'+m);
    btn.classList.remove('loading');bt.textContent='✉ Send Message';
    msg.className='form-msg ok';msg.textContent='✓ Email client opened — message composed and ready to send!';
    ['fn','fe','fs','fm'].forEach(function(id){document.getElementById(id).value='';});
  },750);
}
document.querySelectorAll('.form-input').forEach(function(el){
  el.addEventListener('keydown',function(e){if(e.key==='Enter')sendMsg();});
});