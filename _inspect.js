(async function(){
  var r = await fetch('/zh-localize.js?v=20261227', { cache: 'no-store' });
  return { status: r.status, len: (await r.text()).length };
})()
