document.querySelectorAll('.glisse').forEach(function(g){var r=g.querySelector('input');function m(){g.style.setProperty('--p',r.value+'%')}r.addEventListener('input',m);m()});
var f=document.getElementById('form');if(f)f.addEventListener('submit',function(e){e.preventDefault();document.getElementById('merci').hidden=false});
