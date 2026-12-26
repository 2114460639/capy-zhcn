(function(){
  var a = document.querySelector('a[href="/settings/appearance"]');
  if (!a) return 'no link';
  a.click();
  return 'clicked';
})()
