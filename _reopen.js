(function(){
  for (var i = 0; i < 3; i++) document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  var btns = Array.from(document.querySelectorAll('button,[role="button"]'));
  var b = btns.find(function(x){ return (x.textContent||'').trim() === '添加项目'; });
  if (b) { b.click(); return 'clicked-add'; }
  return 'no-add-button';
})()
