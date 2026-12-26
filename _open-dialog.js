(function(){
  var btns = Array.from(document.querySelectorAll('button,[role="button"]'));
  var b = btns.find(function(x){ return (x.textContent||'').trim() === '添加项目'; });
  if (!b) return 'no-button:' + btns.map(function(x){return (x.textContent||'').trim().slice(0,20);}).join('|');
  b.click();
  return 'clicked';
})()
