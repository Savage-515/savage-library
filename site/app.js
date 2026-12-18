document.querySelectorAll('.codeblock').forEach(function(box){
  var btn=document.createElement('button');
  btn.className='copy'; btn.type='button'; btn.textContent='نسخ';
  btn.addEventListener('click',async function(){
    var t=box.getAttribute('data-raw')||'';
    try{ await navigator.clipboard.writeText(t); }
    catch(e){
      var ta=document.createElement('textarea'); ta.value=t; ta.style.position='fixed'; ta.style.opacity='0';
      document.body.appendChild(ta); ta.select();
      try{document.execCommand('copy')}catch(_){}
      document.body.removeChild(ta);
    }
    btn.textContent='اتنسخ ✓'; btn.classList.add('done');
    setTimeout(function(){btn.textContent='نسخ';btn.classList.remove('done')},1600);
  });
  box.appendChild(btn);
});
