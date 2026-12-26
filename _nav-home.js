(async () => {
  const a = document.querySelector('a[href="/"]');
  if (a) a.click(); else location.href = 'capy://app/';
  await new Promise(r => setTimeout(r, 3500));
  return location.pathname;
})()
