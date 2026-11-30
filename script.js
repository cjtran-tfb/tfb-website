// Lead form goes to FormSubmit (free). The first submission sends an activation email to this address; click it once.
var FORM_ENDPOINT='https://formsubmit.co/ajax/tfb@thefitnessbrand.com';
(function(){
  var b=document.querySelector('.burger'),n=document.querySelector('.nav');
  if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});
  var p=document.getElementById('pop');
  if(p){
    var seen=false;try{seen=localStorage.getItem('tfb150')==='1'}catch(e){}
    var close=function(){p.classList.remove('show');try{localStorage.setItem('tfb150','1')}catch(e){}};
    if(!seen)setTimeout(function(){p.classList.add('show')},4000);
    p.addEventListener('click',function(e){if(e.target===p||e.target.closest('.x')||e.target.closest('[data-close]'))close()});
    document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
  }
  document.querySelectorAll('form[data-lead]').forEach(function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();
      var btn=f.querySelector('button[type=submit]'),ok=f.querySelector('.ok');
      var d={};new FormData(f).forEach(function(v,k){d[k]=v});
      d._subject='New TFB lead: '+(d.name||'')+' ('+(d.interest||'')+')';d._template='table';
      btn.disabled=true;btn.textContent='Sending…';
      fetch(FORM_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(d)})
        .then(function(r){if(!r.ok)throw 0;ok.style.display='block';f.reset();btn.textContent='Sent ✓'})
        .catch(function(){ok.style.display='block';ok.style.background='#3d1212';ok.style.borderColor='#e01b24';
          ok.innerHTML='Sorry, that did not send. Please message us on <a href="https://zalo.me/84815852505">Zalo</a> or call <a href="tel:+84815852505">+84 815 852 505</a>.';
          btn.disabled=false;btn.textContent='Send / Gửi'});
    });
  });
})();
