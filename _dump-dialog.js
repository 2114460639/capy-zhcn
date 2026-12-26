(function(){
  var d = document.querySelector('[role="dialog"]');
  if (!d) return { dialog: false };
  var inputs = Array.from(d.querySelectorAll('input,textarea')).map(function(el){ return el.placeholder || ''; }).filter(Boolean);
  return { dialog: true, text: d.innerText, placeholders: inputs };
})()
