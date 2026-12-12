(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e,t){localStorage.setItem(e,JSON.stringify(t))}function t(e){try{let t=localStorage.getItem(e);return t?JSON.parse(t):null}catch{return null}}function n(e){localStorage.removeItem(e)}var r=`https://v2.api.noroff.dev`,i=`${r}/auth`,a=`${i}/login`,o=`${i}/register`,s=`${i}/create-api-key`,c=`${r}/auction`,l=`${c}/listings`,u=`${c}/profiles`;async function d(e,n={}){let r=new Headers(n.headers);r.set(`Accept`,`application/json`),n.body&&r.set(`Content-Type`,`application/json`);let i=t(`token`);i&&r.set(`Authorization`,`Bearer ${i}`);let a=t(`apiKey`);a&&r.set(`X-Noroff-API-Key`,a);let o=await fetch(e,{...n,headers:r});if(o.status===204)return null;let s=await o.json();if(!o.ok){let e=s?.errors?.[0]?.message||s?.message;throw Error(e||`API request failed with status ${o.status}.`)}return s}async function f(e,t,n){return(await d(o,{method:`POST`,body:JSON.stringify({name:e,email:t,password:n})})).data}async function p(t,n){let{accessToken:r,...i}=(await d(a,{method:`POST`,body:JSON.stringify({email:t,password:n})})).data;return e(`token`,r),e(`user`,i),e(`apiKey`,await h()),i}function m(){n(`token`),n(`user`),n(`apiKey`)}async function h(){return(await d(s,{method:`POST`,body:JSON.stringify({name:`Re:Market key`})})).data.key}async function g(e){return(await d(`${u}/${e}`)).data}async function _(e){return d(`${u}/${e}/listings?${new URLSearchParams({_bids:`true`,sort:`created`,sortOrder:`desc`})}`)}async function v(e,t){return(await d(`${u}/${e}`,{method:`PUT`,body:JSON.stringify(t)})).data}async function y(e){return d(`${u}/${e}/bids?${new URLSearchParams({_listings:`true`,sort:`created`,sortOrder:`desc`})}`)}function b(e=``){return String(e).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#39;`)}function x(e=`size-4 text-primary`){return`<svg class="${e}" viewBox="0 0 24 24" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <path d="M5.22959 0C4.94144 9.40815e-05 4.65777 0.0713394 4.40377 0.20741C4.14978 0.34348 3.93331 0.540166 3.77359 0.78L0.18459 6.162C-0.0344103 6.492 -0.0604102 6.914 0.11659 7.268C2.08177 11.1954 4.81109 14.691 8.14459 17.55L9.89459 19.051C10.1175 19.2421 10.4015 19.3471 10.6951 19.3471C10.9887 19.3471 11.2727 19.2421 11.4956 19.051L13.2456 17.551C16.5796 14.6918 19.3092 11.1958 21.2746 7.268C21.4516 6.914 21.4246 6.492 21.2056 6.162L17.6146 0.78C17.4549 0.540491 17.2385 0.34409 16.9847 0.208205C16.7309 0.0723201 16.4475 0.00114881 16.1596 0.000999928L5.22959 0ZM5.02159 1.611C5.04446 1.57682 5.0754 1.5488 5.11168 1.52944C5.14797 1.51008 5.18846 1.49997 5.22959 1.5H7.56959L5.65459 6.096C5.61204 6.20162 5.57858 6.31068 5.55459 6.422C4.85033 6.36947 4.14691 6.30613 3.44459 6.232L2.03959 6.085L5.02159 1.611ZM1.97459 7.586C3.76989 10.8775 6.13838 13.822 8.96859 16.281L5.84359 7.947C4.99099 7.88838 4.13952 7.81437 3.28959 7.725L1.97459 7.586ZM7.48059 8.04L10.6946 16.614L13.9096 8.04C11.7674 8.1371 9.62182 8.1371 7.47959 8.04M15.5466 7.947L12.4216 16.281C15.2518 13.822 17.6203 10.8775 19.4156 7.586L18.1006 7.725C17.2506 7.81367 16.3993 7.88767 15.5466 7.947ZM19.3496 6.085L17.9436 6.233C17.2413 6.30713 16.5379 6.37047 15.8336 6.423C15.81 6.31138 15.7769 6.20198 15.7346 6.096L13.8196 1.5H16.1596C16.2007 1.49997 16.2412 1.51008 16.2775 1.52944C16.3138 1.5488 16.3447 1.57682 16.3676 1.611L19.3496 6.085ZM14.2866 6.52C11.8926 6.644 9.49792 6.644 7.10259 6.52L9.19459 1.5H12.1946L14.2866 6.52Z" fill="currentColor"/>
  </svg>`}function S(e=`size-4`){return`<svg class="${e}" viewBox="0 0 15 15" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <path fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" d="M11.4723 0.21934C11.3317 0.0788896 11.141 0 10.9423 0C10.7435 0 10.5529 0.0788896 10.4123 0.21934L1.21928 9.41134C1.12529 9.50538 1.05799 9.62273 1.02428 9.75134L0.0242766 13.5813C-0.00873432 13.7079 -0.0080686 13.8409 0.0262073 13.9671C0.0604832 14.0934 0.127177 14.2085 0.21967 14.3009C0.312162 14.3934 0.427237 14.4601 0.55347 14.4944C0.679704 14.5287 0.812707 14.5294 0.939277 14.4963L4.76728 13.4963C4.89636 13.4625 5.01407 13.3948 5.10828 13.3003L14.3003 4.10834C14.4407 3.96771 14.5196 3.77709 14.5196 3.57834C14.5196 3.37959 14.4407 3.18897 14.3003 3.04834L11.4723 0.21934ZM2.42328 10.3283L10.9423 1.81034L12.7093 3.57734L4.19128 12.0963L1.79828 12.7213L2.42328 10.3283Z"/>
  </svg>`}function C(e=`size-3`){return`<svg class="${e}" viewBox="0 0 9 9" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <path d="M0.75 7.82L7.822 0.75M0.75 0.75L7.822 7.82" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  </svg>`}function w(e=`size-5`){return`<svg class="${e}" viewBox="0 0 24 24" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <path fill="currentColor" d="M10 2.25C9.80109 2.25 9.61032 2.32902 9.46967 2.46967C9.32902 2.61032 9.25 2.80109 9.25 3V3.75H5C4.80109 3.75 4.61032 3.82902 4.46967 3.96967C4.32902 4.11032 4.25 4.30109 4.25 4.5C4.25 4.69891 4.32902 4.88968 4.46967 5.03033C4.61032 5.17098 4.80109 5.25 5 5.25H19C19.1989 5.25 19.3897 5.17098 19.5303 5.03033C19.671 4.88968 19.75 4.69891 19.75 4.5C19.75 4.30109 19.671 4.11032 19.5303 3.96967C19.3897 3.82902 19.1989 3.75 19 3.75H14.75V3C14.75 2.80109 14.671 2.61032 14.5303 2.46967C14.3897 2.32902 14.1989 2.25 14 2.25H10ZM10 10.65C10.1989 10.65 10.3897 10.729 10.5303 10.8697C10.671 11.0103 10.75 11.2011 10.75 11.4V18.4C10.75 18.5989 10.671 18.7897 10.5303 18.9303C10.3897 19.071 10.1989 19.15 10 19.15C9.80109 19.15 9.61032 19.071 9.46967 18.9303C9.32902 18.7897 9.25 18.5989 9.25 18.4V11.4C9.25 11.2011 9.32902 11.0103 9.46967 10.8697C9.61032 10.729 9.80109 10.65 10 10.65ZM14.75 11.4C14.75 11.2011 14.671 11.0103 14.5303 10.8697C14.3897 10.729 14.1989 10.65 14 10.65C13.8011 10.65 13.6103 10.729 13.4697 10.8697C13.329 11.0103 13.25 11.2011 13.25 11.4V18.4C13.25 18.5989 13.329 18.7897 13.4697 18.9303C13.6103 19.071 13.8011 19.15 14 19.15C14.1989 19.15 14.3897 19.071 14.5303 18.9303C14.671 18.7897 14.75 18.5989 14.75 18.4V11.4Z"/>
    <path fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" d="M5.99102 7.917C6.01146 7.73349 6.09887 7.56396 6.23652 7.44089C6.37417 7.31782 6.55238 7.24985 6.73702 7.25H17.263C17.4477 7.24985 17.6259 7.31782 17.7635 7.44089C17.9012 7.56396 17.9886 7.73349 18.009 7.917L18.209 9.719C18.572 12.984 18.572 16.279 18.209 19.545L18.189 19.722C18.1194 20.3522 17.8417 20.9412 17.3998 21.3958C16.9579 21.8504 16.377 22.1446 15.749 22.232C13.2619 22.5807 10.7382 22.5807 8.25102 22.232C7.62307 22.1446 7.04218 21.8504 6.60026 21.3958C6.15833 20.9412 5.88061 20.3522 5.81102 19.722L5.79102 19.545C5.4283 16.2797 5.4283 12.9843 5.79102 9.719L5.99102 7.917ZM7.40802 8.75L7.28202 9.884C6.93151 13.0393 6.93151 16.2237 7.28202 19.379L7.30202 19.556C7.33461 19.855 7.46615 20.1346 7.67576 20.3504C7.88537 20.5662 8.16104 20.7058 8.45902 20.747C10.809 21.076 13.192 21.076 15.541 20.747C15.8389 20.7058 16.1144 20.5664 16.324 20.3508C16.5336 20.1352 16.6652 19.8559 16.698 19.557L16.718 19.379C17.068 16.224 17.068 13.039 16.718 9.884L16.592 8.75H7.40802Z"/>
  </svg>`}function T(e=`size-5`){return`<svg class="${e}" viewBox="0 0 18 18" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <path fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" d="M10.9635 12.0235C9.61561 13.1004 7.90657 13.6203 6.18734 13.4765C4.46812 13.3327 2.86921 12.5361 1.71901 11.2502C0.568806 9.9643 -0.045372 8.28682 0.00261415 6.56226C0.0506003 4.83769 0.757107 3.19696 1.97703 1.97703C3.19696 0.757107 4.83769 0.0506003 6.56226 0.00261415C8.28682 -0.045372 9.9643 0.568806 11.2502 1.71901C12.5361 2.86921 13.3327 4.46812 13.4765 6.18735C13.6203 7.90657 13.1004 9.61561 12.0235 10.9635L17.1795 16.1185C17.2531 16.1871 17.3122 16.2699 17.3532 16.3619C17.3942 16.4539 17.4163 16.5532 17.418 16.6539C17.4198 16.7546 17.4013 16.8547 17.3636 16.9481C17.3259 17.0414 17.2697 17.1263 17.1985 17.1975C17.1273 17.2687 17.0424 17.3249 16.9491 17.3626C16.8557 17.4003 16.7556 17.4188 16.6549 17.417C16.5542 17.4153 16.4549 17.3932 16.3629 17.3522C16.2709 17.3112 16.1881 17.2521 16.1195 17.1785L10.9635 12.0235ZM3.03746 10.4615C2.3035 9.72742 1.80361 8.79228 1.60097 7.77423C1.39833 6.75617 1.50203 5.70089 1.89897 4.74176C2.29591 3.78262 2.96827 2.96268 3.83107 2.38556C4.69388 1.80844 5.7084 1.50004 6.74643 1.49934C7.78445 1.49864 8.79939 1.80567 9.66297 2.38163C10.5266 2.95759 11.2 3.77663 11.5982 4.73523C11.9965 5.69383 12.1016 6.74897 11.9003 7.7673C11.6991 8.78563 11.2004 9.72143 10.4675 10.4565L10.4625 10.4615L10.4575 10.4655C9.47255 11.4481 8.13788 11.9996 6.74663 11.9988C5.35537 11.9981 4.0213 11.4451 3.03746 10.4615Z"/>
  </svg>`}function E(e=`size-6`){return`<svg class="${e}" viewBox="0 0 16 12" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <path fill-rule="evenodd" clip-rule="evenodd" fill="currentColor" d="M15.5 5.75C15.5 5.55109 15.421 5.36032 15.2803 5.21967C15.1397 5.07902 14.9489 5 14.75 5H0.75C0.551088 5 0.360322 5.07902 0.21967 5.21967C0.0790175 5.36032 0 5.55109 0 5.75C0 5.94891 0.0790175 6.13968 0.21967 6.28033C0.360322 6.42098 0.551088 6.5 0.75 6.5H14.75C14.9489 6.5 15.1397 6.42098 15.2803 6.28033C15.421 6.13968 15.5 5.94891 15.5 5.75ZM15.5 0.75C15.5 0.551088 15.421 0.360322 15.2803 0.21967C15.1397 0.0790175 14.9489 0 14.75 0H0.75C0.551088 0 0.360322 0.0790175 0.21967 0.21967C0.0790175 0.360322 0 0.551088 0 0.75C0 0.948912 0.0790175 1.13968 0.21967 1.28033C0.360322 1.42098 0.551088 1.5 0.75 1.5H14.75C14.9489 1.5 15.1397 1.42098 15.2803 1.28033C15.421 1.13968 15.5 0.948912 15.5 0.75ZM15.5 10.75C15.5 10.5511 15.421 10.3603 15.2803 10.2197C15.1397 10.079 14.9489 10 14.75 10H0.75C0.551088 10 0.360322 10.079 0.21967 10.2197C0.0790175 10.3603 0 10.5511 0 10.75C0 10.9489 0.0790175 11.1397 0.21967 11.2803C0.360322 11.421 0.551088 11.5 0.75 11.5H14.75C14.9489 11.5 15.1397 11.421 15.2803 11.2803C15.421 11.1397 15.5 10.9489 15.5 10.75Z"/>
  </svg>`}function D(e=`size-3`){return`<svg class="${e}" viewBox="0 0 12 12" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <path d="M5.75 10.75V0.75M0.75 5.75H10.75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  </svg>`}function O(e=`w-3 h-2 text-text-muted`){return`<svg class="${e}" viewBox="0 0 11 7" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <path fill="currentColor" d="M10.6315 0H0.368974C0.0611615 0 -0.110714 0.325 0.0799115 0.546875L5.21116 6.49687C5.35804 6.66719 5.64085 6.66719 5.78929 6.49687L10.9205 0.546875C11.1112 0.325 10.9393 0 10.6315 0Z"/>
  </svg>`}var k=`/semester-project-2/`,A=`block w-full rounded px-3 py-3 text-left font-semibold text-text hover:bg-subtle`;function j(e,t){let n=document.getElementById(e),r=document.getElementById(t);n.addEventListener(`click`,()=>{let e=r.classList.toggle(`hidden`)===!1;n.setAttribute(`aria-expanded`,e)})}function M(){return`
    <a href="${k}" aria-label="Re:Market, go to front page" class="flex flex-col items-center">
      <span class="font-heading text-2xl font-black md:text-3xl">
        <span class="text-primary">Re:</span><span class="text-text">Market</span>
      </span>
      <span class="hidden text-sm font-medium text-text md:block">Bid. Buy. Reuse.</span>
    </a>
  `}function N(){return`
    <form action="${k}" method="get" role="search" class="relative hidden md:block">
      <label for="headerSearch" class="sr-only">Search listings</label>
      <input type="search" id="headerSearch" name="q" placeholder="Search listings..."
        class="rounded-full border border-border bg-surface py-2 pl-4 pr-11 text-text placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-primary">
      <button type="submit" aria-label="Search"
        class="absolute right-1 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-primary hover:bg-subtle">
        ${T()}
      </button>
    </form>
  `}function P(){return`
    <button type="button" id="menuButton" aria-label="Open menu" aria-expanded="false"
      aria-controls="mainMenu" class="grid size-11 place-items-center text-primary md:hidden">
      ${E()}
    </button>
  `}function F(e,t){return`
    <div class="mx-auto flex min-h-15 max-w-5xl items-center justify-between gap-6 px-4 py-2">
      ${M()}
      ${N()}
      <div class="flex items-center gap-6">
        ${e}
        ${P()}
      </div>
    </div>

    <!-- Mobile menu: hidden until opened -->
    <nav id="mainMenu"
      class="absolute right-4 top-full z-10 mt-2 hidden w-56 rounded-lg border border-divider bg-surface p-2 shadow-lg md:hidden">
      ${t}
    </nav>
  `}function I(e){return F(`
    <!-- New listing (desktop only) -->
    <a href="${k}listing/create/" class="hidden items-center gap-1 font-semibold text-text md:flex">
      ${D()}
      New listing
    </a>

    <!-- Credits -->
    <a href="${k}profile/" aria-label="Your credits. Go to your profile"
      class="flex items-center gap-1 font-semibold text-text">
      ${x(`size-5 text-primary`)}
      <span id="headerCredits">…</span>
    </a>

    <!-- Avatar dropdown (desktop only) -->
    <div class="relative hidden md:block">
      <button type="button" id="avatarButton" aria-label="Open account menu" aria-expanded="false"
        aria-controls="accountMenu" class="flex items-center gap-1">
        <img src="${b(e.avatar?.url??``)}" alt="" class="size-8 rounded-full object-cover">
        ${O()}
      </button>

      <div id="accountMenu"
        class="hidden absolute right-0 top-full z-10 mt-2 w-56 rounded-lg border border-divider bg-surface p-2 shadow-lg">
        <p class="px-3 py-2 font-semibold">${b(e.name)}</p>
        <a href="${k}profile/" class="block rounded px-3 py-2 hover:bg-subtle">My profile</a>
        <a href="${k}profile/" class="block rounded px-3 py-2 hover:bg-subtle">My listings</a>
        <a href="${k}profile/" class="block rounded px-3 py-2 hover:bg-subtle">My bids</a>
        <button type="button" class="js-logout block w-full rounded px-3 py-2 text-left hover:bg-subtle">
          Log out
        </button>
      </div>
    </div>
  `,`
    <a href="${k}listing/create/" class="${A}">New listing</a>
    <a href="${k}profile/" class="${A}">My profile</a>
    <button type="button" class="js-logout ${A}">Log out</button>
  `)}function L(){return F(`
    <a href="${k}auth/" class="hidden font-semibold text-primary md:block">Log in</a>
  `,`
    <a href="${k}auth/" class="${A}">Log in or register</a>
  `)}async function R(){let e=document.querySelector(`header`),n=t(`user`);if(e.innerHTML=n?I(n):L(),j(`menuButton`,`mainMenu`),!n)return;j(`avatarButton`,`accountMenu`),document.querySelectorAll(`.js-logout`).forEach(e=>{e.addEventListener(`click`,()=>{m(),window.location.href=k})});let r=document.getElementById(`headerCredits`);try{let e=await g(n.name);r.textContent=e.credits,r.closest(`a`).setAttribute(`aria-label`,`Your credits: ${e.credits}. Go to your profile`)}catch{r.textContent=`-`}}export{w as a,y as c,p as d,f,e as g,t as h,S as i,_ as l,l as m,C as n,b as o,d as p,x as r,g as s,R as t,v as u};