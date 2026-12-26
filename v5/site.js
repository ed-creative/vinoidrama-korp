/* Фото слева следует за открытой программой; ссылка вида #act-3 открывает нужную строку */
(function(){
  var acts=[].slice.call(document.querySelectorAll('.acts .row'));
  var pics=document.querySelectorAll('.acts__ph img');
  var ready=false;

  document.querySelectorAll('.row').forEach(function(row){
    row.addEventListener('toggle',function(){
      if(!row.open) return;
      var i=acts.indexOf(row);
      if(i>-1) pics.forEach(function(p,j){p.classList.toggle('on',i===j)});
      /* соседняя строка сверху закрылась: возвращаем заголовок в поле зрения */
      if(ready&&row.getBoundingClientRect().top<0) row.scrollIntoView({block:'start'});
    });
  });

  function fromHash(){
    var id=location.hash.slice(1), row=id&&document.getElementById(id);
    if(row&&row.classList.contains('row')){ row.open=true; row.scrollIntoView({block:'start'}); }
  }
  window.addEventListener('hashchange',fromHash); fromHash();
  setTimeout(function(){ready=true},400);
})();
