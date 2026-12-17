(function(){
  "use strict";
  const GA_MEASUREMENT_ID = "";
  const CONSENT_KEY = "qwen-guide-consent";
  const THEME_KEY = "qwen-guide-theme";
  const $ = (s,r=document)=>r.querySelector(s);
  const $$ = (s,r=document)=>[...r.querySelectorAll(s)];
  const isEnglish = document.documentElement.lang === "en" || location.pathname.includes("/en/");
  const labels = isEnglish ? {copy:"Copy",done:"Copied",fail:"Could not copy"} : {copy:"Копировать",done:"Скопировано",fail:"Не удалось"};

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
  window.gtag("consent","default",{analytics_storage:"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});

  function readConsent(){try{return localStorage.getItem(CONSENT_KEY)}catch{return null}}
  function setConsent(value){
    try{localStorage.setItem(CONSENT_KEY,value)}catch{}
    applyConsent(value);
    const banner=$("[data-consent]"); if(banner) banner.hidden=true;
  }
  function applyConsent(value){
    const granted=value==="granted";
    window.gtag("consent","update",{analytics_storage:granted?"granted":"denied",ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied"});
    if(granted && GA_MEASUREMENT_ID && !$("[data-ga-loaded]")){
      const tag=document.createElement("script");tag.async=true;tag.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(GA_MEASUREMENT_ID);tag.dataset.gaLoaded="true";document.head.appendChild(tag);
      window.gtag("js",new Date());window.gtag("config",GA_MEASUREMENT_ID,{anonymize_ip:true});
    }
  }
  function track(name,params={}){
    try{if(GA_MEASUREMENT_ID && readConsent()==="granted") window.gtag("event",name,params)}catch{}
  }

  document.addEventListener("DOMContentLoaded",()=>{
    const initialConsent=readConsent();
    const banner=$("[data-consent]");
    if(!initialConsent && banner) banner.hidden=false;
    if(initialConsent) applyConsent(initialConsent);

    $$(".consent-accept").forEach(b=>b.addEventListener("click",()=>setConsent("granted")));
    $$(".consent-necessary").forEach(b=>b.addEventListener("click",()=>setConsent("denied")));
    const dialog=$("[data-consent-dialog]"),toggle=$("[data-analytics-toggle]");
    const openSettings=()=>{
      if(!dialog)return;
      if(toggle)toggle.checked=readConsent()==="granted";
      if(typeof dialog.showModal==="function")dialog.showModal();
      else dialog.setAttribute("open","");
    };
    $$(".consent-settings,[data-cookie-open]").forEach(b=>b.addEventListener("click",openSettings));
    const save=$("[data-save-consent]");
    if(save)save.addEventListener("click",()=>{
      setConsent(toggle&&toggle.checked?"granted":"denied");
      if(dialog&&typeof dialog.close==="function")dialog.close();
      else dialog.removeAttribute("open");
    });

    const themeButton=$(".theme-toggle");
    if(themeButton)themeButton.addEventListener("click",()=>{
      const next=document.documentElement.dataset.theme==="light"?"dark":"light";
      document.documentElement.dataset.theme=next;
      try{localStorage.setItem(THEME_KEY,next)}catch{}
    });

    const menuButton=$(".mobile-menu"),mobileNav=$(".mobile-nav");
    if(menuButton&&mobileNav){
      menuButton.addEventListener("click",()=>{
        const open=mobileNav.classList.toggle("is-open");
        menuButton.setAttribute("aria-expanded",String(open));
        menuButton.setAttribute("aria-label",open?(isEnglish?"Close menu":"Закрыть меню"):(isEnglish?"Open menu":"Открыть меню"));
      });
      $$("a",mobileNav).forEach(a=>a.addEventListener("click",()=>{
        mobileNav.classList.remove("is-open");menuButton.setAttribute("aria-expanded","false");
      }));
    }

    $$("[data-copy]").forEach(button=>button.addEventListener("click",async()=>{
      const code=$("code",button.closest(".code-window"));if(!code)return;
      const label=$("span",button),text=code.innerText;let copied=false;
      try{
        if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text);copied=true}
        else{
          const helper=document.createElement("textarea");helper.value=text;helper.style.position="fixed";helper.style.opacity="0";document.body.appendChild(helper);helper.select();copied=document.execCommand("copy");helper.remove();
        }
      }catch{}
      if(label)label.textContent=copied?labels.done:labels.fail;
      button.classList.toggle("is-copied",copied);
      button.setAttribute("aria-label",copied?labels.done:labels.fail);
      track("code_copy",{code_id:button.closest(".code-window")?.id||"code"});
      window.setTimeout(()=>{if(label)label.textContent=labels.copy;button.classList.remove("is-copied");button.setAttribute("aria-label",labels.copy)},1700);
    }));

    if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&"IntersectionObserver"in window){
      const items=$$("main section,.timeline-row,.scenario,.doc-section,.faq-item");
      items.forEach((item,index)=>{item.classList.add("reveal");item.style.setProperty("--i",String(Math.min(index%6,5)))});
      const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
        if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target)}
      }),{rootMargin:"0px 0px -8% 0px",threshold:.04});
      items.forEach(item=>observer.observe(item));
    }

    const resultRoot=$("[data-search-results]");
    if(resultRoot){
      const data=isEnglish?[
        ["Kaggle account and GPU access","Account verification, phone confirmation, GPU T4 x2","guide.html#account"],
        ["Face verification","Face check, passport, Kaggle account","guide.html#verification"],
        ["Choose GPU T4 x2","Accelerator, T4, notebook settings","guide.html#accelerator"],
        ["Download Qwen 27B","Hugging Face GGUF model, llama.cpp","guide.html#model"],
        ["Test the API","OpenAI SDK, BASE URL, API KEY","connect.html#api"],
        ["Telegram bot","BotFather, bot token, Python bot.py","connect.html#telegram"],
        ["DeepSeek Harness","Custom model API provider","connect.html#dsh"],
        ["Security","Secrets, tokens, permissions","security.html#keys"],
        ["Frequently asked questions","Session limits and temporary tunnel","faq.html"]
      ]:[
        ["Аккаунт Kaggle и доступ к GPU","Проверка аккаунта, подтверждение телефона, GPU T4 x2","guide.html#account"],
        ["Проверка по лицу","Проверка лица, паспорт, аккаунт Kaggle","guide.html#verification"],
        ["Выбор GPU T4 x2","Accelerator, T4, настройки ноутбука","guide.html#accelerator"],
        ["Скачать Qwen 27B","Модель GGUF на Hugging Face, llama.cpp","guide.html#model"],
        ["Проверка API","OpenAI SDK, BASE URL, API KEY","connect.html#api"],
        ["Telegram-бот","BotFather, токен бота, Python bot.py","connect.html#telegram"],
        ["DeepSeek Harness","Пользовательский Custom model API","connect.html#dsh"],
        ["Безопасность","Секреты, токены, права доступа","security.html#keys"],
        ["Частые вопросы","Лимиты сессии и временный туннель","faq.html"]
      ];
      const input=$("#q"),count=$("[data-search-count]"),params=new URLSearchParams(location.search),term=params.get("q")||"";
      if(input)input.value=term;
      const render=value=>{
        const q=value.trim().toLocaleLowerCase(),matches=data.filter(row=>!q||row.join(" ").toLocaleLowerCase().includes(q));
        if(count)count.textContent=isEnglish?matches.length+" result(s)":"Найдено: "+matches.length;
        resultRoot.innerHTML=matches.map(row=>'<a class="search-result" href="'+row[2]+'"><strong>'+row[0]+'</strong><span>'+row[1]+'</span></a>').join("")||(isEnglish?"<p>No results. Try a different query.</p>":"<p>Ничего не найдено. Попробуй изменить запрос.</p>");
      };
      render(term);if(input)input.addEventListener("input",()=>render(input.value));
    }

    if(document.title.startsWith("Страница не найдена")){
      const title=$("[data-404-title]"),copy=$("[data-404-copy]");
      if(isEnglish){if(title)title.innerHTML="This page<br>could not be found.";if(copy)copy.textContent="The address may have changed. Search the guide or go back to the start."}
    }

    $$("a[href^='http']").forEach(a=>a.addEventListener("click",()=>track("outbound_click",{link_url:a.href})));
    const header=$(".site-header");let lastY=window.scrollY,raf=false;
    window.addEventListener("scroll",()=>{
      if(raf)return;raf=true;
      window.requestAnimationFrame(()=>{
        const y=window.scrollY;
        if(header){if(y>150&&y>lastY+5)header.classList.add("header-hidden");else if(y<lastY-4||y<80)header.classList.remove("header-hidden")}
        lastY=y;raf=false;
      });
    },{passive:true});

    if(!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&window.matchMedia("(pointer:fine)").matches){
      $$(".button-dark,.button-outline").forEach(button=>{
        button.addEventListener("pointermove",e=>{
          const r=button.getBoundingClientRect(),dx=(e.clientX-r.left-r.width/2)/r.width*4,dy=(e.clientY-r.top-r.height/2)/r.height*4;
          button.style.transform="translate("+dx+"px,"+dy+"px)";
        });
        button.addEventListener("pointerleave",()=>button.style.transform="");
      });
    }

    let milestones={50:false,90:false};
    const scrollTrack=()=>{
      const max=document.documentElement.scrollHeight-window.innerHeight;if(max<=0)return;
      const percent=Math.round(window.scrollY/max*100);
      [50,90].forEach(value=>{if(percent>=value&&!milestones[value]){milestones[value]=true;track("scroll_depth",{percent:value})}});
    };
    window.addEventListener("scroll",scrollTrack,{passive:true});

    if(window.LiquidGlass&&typeof window.LiquidGlass.auto==="function"){
      try{window.LiquidGlass.auto()}catch(error){/* CSS glass fallback remains available. */}
    }
  });
})();