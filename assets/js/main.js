
$(function(){
  const cfg = window.AKRUTHI_CONFIG;
  const path = location.pathname.split('/').pop() || 'index.html';
  const current = path === 'index.html' ? 'home' : path.replace('.html','');
  $('[data-company]').text(cfg.companyName);
  $('[data-tagline]').text(cfg.tagline);
  $('[data-phone]').each(function(){ $(this).text(cfg.phone).attr('href','tel:'+cfg.phone.replace(/\s/g,'')); });
  $('[data-email]').each(function(){ $(this).text(cfg.email).attr('href','mailto:'+cfg.email); });
  $('[data-address]').text(cfg.address);
  $('[data-hours]').text(cfg.businessHours);
  $('[data-instagram]').attr('href',cfg.instagram);
  $('[data-facebook]').attr('href',cfg.facebook);
  $('[data-maps]').attr('href',cfg.googleMaps);
  $('a[data-page="'+current+'"]').addClass('active');
  const wa = 'https://wa.me/'+cfg.whatsapp+'?text='+encodeURIComponent('Hello AkruthiDesigns, I would like to discuss an interior design/architecture project.');
  $('[data-whatsapp]').attr('href',wa);
  $(window).on('scroll',function(){ $('.navbar').toggleClass('scrolled',$(this).scrollTop()>20); });
  const observer = new IntersectionObserver(entries => entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.08});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
  $('[data-year]').text(new Date().getFullYear());
  $('#contactForm').on('submit',function(e){
    e.preventDefault();
    const name=$('#name').val(), email=$('#email').val(), phone=$('#phone').val(), type=$('#projectType').val(), msg=$('#message').val();
    const text=`Hello AkruthiDesigns,%0A%0AName: ${name}%0AEmail: ${email}%0APhone: ${phone}%0AProject Type: ${type}%0AMessage: ${msg}`;
    window.open('https://wa.me/'+cfg.whatsapp+'?text='+text,'_blank');
  });
});
