(function(){
  var btns = Array.from(document.querySelectorAll('[role="dialog"] button, [role="dialog"] [role="button"]'));
  var back = btns.find(function(x){ return (x.textContent||'').replace(/\s+/g,' ').trim().indexOf('后退') === 0; });
  if (back) back.click();
  return 'ok';
})()
