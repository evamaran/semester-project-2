import{a as e,c as t,g as n,h as r,i,l as a,o,r as s,s as c,t as l,u}from"./header-BSvw8rvz.js";import{n as d,t as f}from"./modal-C6OtTt4A.js";import{t as p}from"./messages-C24vQUfI.js";import{n as m}from"./listings-BICAh8iN.js";import{i as h}from"./time-CmNCwnyp.js";var g=`/semester-project-2/`;function _(e){let t=e.bids??[];if(!t.length)return`No bids yet`;let n=Math.max(...t.map(e=>e.amount));return`${new Date(e.endsAt)<=new Date?`Winning bid`:`Current bid`}: ${n}`}function v(t,{showActions:n=!1,myBid:r=null}={}){let a=t.media?.[0],c=`${g}listing/?id=${t.id}`,l=o(t.title),u=(t.bids??[]).length>0,d=a?`<img src="${o(a.url)}" alt="" class="size-full object-cover">`:``,f=``;if(n){let n=u?``:`<button type="button" data-delete-id="${t.id}" data-title="${l}"
          aria-label="Delete ${l}"
          class="flex size-11 items-center justify-center rounded-lg text-text-muted hover:bg-subtle hover:text-error">
          ${e()}
        </button>`;f=`
      <div class="flex shrink-0 items-start">
        <a href="${g}listing/create/?id=${t.id}" aria-label="Edit ${l}"
          class="flex size-11 items-center justify-center rounded-lg text-text-muted hover:bg-subtle hover:text-primary">
          ${i()}
        </a>
        ${n}
      </div>`}return`
    <li class="flex gap-3 border-b border-divider py-3 last:border-b-0">
      <a href="${c}" tabindex="-1" aria-hidden="true"
        class="size-16 shrink-0 overflow-hidden rounded-lg bg-subtle">
        ${d}
      </a>
      <div class="min-w-0 flex-1">
        <h3 class="truncate font-heading font-semibold">
          <a href="${c}" class="hover:underline">${l}</a>
        </h3>
                <p class="mt-1 flex items-center gap-1.5 text-sm">${s()} ${r===null?_(t):`Your bid: ${r}`}</p>
        <p class="mt-0.5 text-sm text-text-muted">${h(t.endsAt)}</p>
      </div>
      ${f}
    </li>
  `}var y=document.getElementById(`listingsTab`),b=document.getElementById(`bidsTab`),x=document.getElementById(`listingsPanel`),S=document.getElementById(`bidsPanel`);function C(e,t){e.setAttribute(`aria-pressed`,String(t)),e.classList.toggle(`text-primary`,t),e.classList.toggle(`border-primary`,t),e.classList.toggle(`text-text-muted`,!t),e.classList.toggle(`border-transparent`,!t)}function w(e){let t=e===`listings`;x.classList.toggle(`hidden`,!t),S.classList.toggle(`hidden`,t),C(y,t),C(b,!t)}y.addEventListener(`click`,()=>w(`listings`)),b.addEventListener(`click`,()=>w(`bids`));function T(e){let t=document.getElementById(`profileBanner`);e.banner?.url&&(t.src=e.banner.url,t.classList.remove(`hidden`));let n=document.getElementById(`profileAvatar`);e.avatar?.url&&(n.src=e.avatar.url),document.getElementById(`profileName`).textContent=e.name,document.getElementById(`profileBio`).textContent=e.bio||`No bio yet.`,document.getElementById(`profileCredits`).innerHTML=`
    <p class="text-sm font-semibold text-text-muted">Credits</p>
    <p class="flex items-center justify-center gap-2 md:justify-end">
      ${s(`size-6 text-primary`)}
      <span class="font-heading text-2xl font-bold">${e.credits}</span>
    </p>
  `,document.title=`${e.name} | Re:Market`}var E=`/semester-project-2/`;async function D(e){let t=`
    <a href="${E}listing/create/"
      class="mb-4 flex min-h-11 w-full items-center justify-center rounded-lg bg-primary px-4 font-semibold text-on-primary hover:opacity-90 transition">
      Create new listing
    </a>`;try{let{data:n}=await a(e);if(!n.length){x.innerHTML=`${t}
        <p class="text-sm text-text-muted">You have no listings yet.</p>`;return}x.innerHTML=`${t}<ul>${n.map(e=>v(e,{showActions:!0})).join(``)}</ul>`}catch(e){x.innerHTML=`<p class="text-sm text-error">Could not load your listings. ${e.message}</p>`}}x.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-delete-id]`);if(t&&await f({title:`Delete this listing?`,message:`"${t.dataset.title}" will be removed. This can't be undone.`})){t.disabled=!0;try{await m(t.dataset.deleteId),await D(r(`user`).name)}catch(e){t.disabled=!1,p(document.getElementById(`profileMessage`),`Could not delete listing. ${e.message}`)}}});var O=document.getElementById(`editProfileDialog`),k=document.getElementById(`editProfileForm`),A=document.getElementById(`editProfileMessage`),j=document.getElementById(`saveProfileBtn`),M=null;function N(){M&&(document.getElementById(`avatarUrl`).value=M.avatar?.url??``,document.getElementById(`bannerUrl`).value=M.banner?.url??``,document.getElementById(`bio`).value=M.bio??``,A.classList.add(`hidden`),O.showModal())}document.getElementById(`editProfileBtn`).addEventListener(`click`,N),document.getElementById(`cancelEditBtn`).addEventListener(`click`,()=>O.close());function P(e,t){document.querySelectorAll(`header img`).forEach(n=>{n.src===e&&(n.src=t)})}k.addEventListener(`submit`,async e=>{e.preventDefault();let t=M.name,i={bio:document.getElementById(`bio`).value.trim()},a=document.getElementById(`avatarUrl`).value.trim(),o=document.getElementById(`bannerUrl`).value.trim();a&&(i.avatar={url:a,alt:`${t}'s avatar`}),o&&(i.banner={url:o,alt:`${t}'s banner`}),j.disabled=!0;try{let e=await u(t,i);P(M.avatar?.url,e.avatar?.url),n(`user`,{...r(`user`),avatar:e.avatar,banner:e.banner,bio:e.bio}),M=e,T(e),O.close()}catch(e){p(A,`Could not save changes. ${e.message}`)}finally{j.disabled=!1}});function F(e){let t=new Map;return e.forEach(e=>{if(!e.listing)return;let n=t.get(e.listing.id);(!n||e.amount>n.myBid)&&t.set(e.listing.id,{listing:e.listing,myBid:e.amount})}),[...t.values()]}async function I(e){try{let{data:n}=await t(e),r=F(n);if(!r.length){S.innerHTML=`<p class="text-sm text-text-muted">You haven't bid on anything yet.</p>`;return}S.innerHTML=`<ul>${r.map(({listing:e,myBid:t})=>v(e,{myBid:t})).join(``)}</ul>`}catch(e){S.innerHTML=`<p class="text-sm text-error">Could not load your bids. ${e.message}</p>`}}async function L(e){document.getElementById(`editProfileBtn`).remove(),document.getElementById(`profileCredits`).remove(),document.getElementById(`profileTabs`).remove();let t=`<h2 class="mb-4 font-heading text-xl font-semibold">${o(e)}'s listings</h2>`;try{let{data:n}=await a(e);if(!n.length){x.innerHTML=`${t}<p class="text-sm text-text-muted">No listings yet.</p>`;return}x.innerHTML=`${t}<ul>${n.map(e=>v(e)).join(``)}</ul>`}catch(e){x.innerHTML=`<p class="text-sm text-error">Could not load listings. ${e.message}</p>`}}async function R(){let e=r(`user`),t=new URLSearchParams(window.location.search).get(`name`)||e.name,n=t===e.name;try{let e=await c(t);M=e,T(e),n?(D(t),I(t)):L(t)}catch(e){p(document.getElementById(`profileMessage`),`Could not load the profile. ${e.message}`)}}d()&&(l(),R());