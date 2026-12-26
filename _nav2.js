(async () => {
  history.pushState({}, '', '/');
  dispatchEvent(new PopStateEvent('popstate'));
  await new Promise(r => setTimeout(r, 2500));
  return location.pathname;
})()
