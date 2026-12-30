// Public, first-party page views only. Never send the query, title, or full referrer.
(() => {
  const {hostname,pathname,protocol}=location;
  if(document.currentScript?.dataset.host!==hostname || protocol!=='https:' || window.top!==window ||
      navigator.doNotTrack==='1'|| navigator.globalPrivacyControl || navigator.webdriver ||
      window.presslyAnalytics===false || document.prerendering ||
      /^\/(?:view|r|_pressly|\.well-known|oauth|pressly)(?:\/|$)/i.test(pathname))return;
  try{
    if(localStorage.getItem('umami.disabled')||localStorage.getItem('pressly.optout'))return;
  }catch{return;}
  let source='-';
  try{
    const ref=new URL(document.referrer);
    if(ref.hostname.startsWith('pressly-preview-'))return;
    if(/^https?:$/.test(ref.protocol)&&ref.hostname!==hostname)source=ref.hostname;
  }catch{}
  fetch('/_pressly/view',{method:'POST',mode:'same-origin',credentials:'omit',keepalive:true,
    referrerPolicy:'no-referrer',headers:{'X-Page':pathname,'X-Source':source}}).catch(()=>{});
})();
