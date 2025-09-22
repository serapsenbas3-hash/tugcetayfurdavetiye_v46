// Countdown to wedding date
(function(){
  const target = new Date('2025-10-04T19:00:00');
  const cdEl = document.getElementById('countdown');
  function update(){
    const now = new Date();
    const diff = target - now;
    if(diff<=0){ cdEl.textContent = 'Gelin ve Damatla buluşma zamanı!'; return; }
    const days = Math.floor(diff/86400000);
    const hrs = Math.floor((diff%86400000)/3600000);
    const mins = Math.floor((diff%3600000)/60000);
    cdEl.textContent = `${days}g ${hrs}s ${mins}dk`;
  }
  if(cdEl) { update(); setInterval(update,60000); }

  // Form handling: POST via fetch to FormSubmit and display local thank you file without redirect
  const form = document.getElementById('katilimForm');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Gönderiliyor...';
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { 'Accept': 'application/json' } })
      .then(resp => {
        if(resp.ok){
          // replace form area with tesekkurler.html content (fetch from local file)
          fetch('tesekkurler.html').then(r=>r.text()).then(html=>{
            // create a temporary container and extract body content to show to user in place
            const wrapper = document.createElement('div');
            wrapper.innerHTML = html;
            const bodyContent = wrapper.querySelector('body').innerHTML;
            // Show thank you inside the form container
            form.style.display = 'none';
            const container = document.getElementById('tesekkurMesaji');
            container.innerHTML = bodyContent;
            container.style.display = 'block';
          });
        } else {
          alert('Bir hata oluştu, lütfen yeniden deneyin.');
        }
      })
      .catch(err=>{ alert('Gönderim sırasında bir hata oluştu.'); console.error(err); })
      .finally(()=>{ submitBtn.disabled = false; submitBtn.textContent = 'Gönder'; });
    });
  }
})();
