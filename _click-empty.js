(function(){
  var rows = Array.from(document.querySelectorAll('[role="dialog"] [role="option"], [role="dialog"] button, [role="dialog"] [role="button"]'));
  var b = rows.find(function(x){ return (x.textContent||'').replace(/\s+/g,' ').trim().indexOf('空项目') === 0; });
  if (!b) return 'no-empty';
  b.click();
  return 'empty-clicked';
})()
