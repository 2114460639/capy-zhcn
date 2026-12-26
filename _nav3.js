(async () => {
  const a = document.querySelector('a[href^="/t/"]');
  if (a) a.click();
  await new Promise(r => setTimeout(r, 3000));
  return location.pathname;
})()
