import{h as e,m as t,o as n,p as r,r as i,t as a}from"./header-DN_qseGH.js";import{r as o}from"./listings-C-hftsvV.js";import{i as s,r as c}from"./time-CmNCwnyp.js";import{t as l}from"./messages-C24vQUfI.js";var u=`/semester-project-2/`;function d(t){return e(`user`)?`<a href="${u}profile/?name=${encodeURIComponent(t)}"
    class="font-semibold text-primary hover:underline">${n(t)}</a>`:`<span class="font-semibold">${n(t)}</span>`}function f(e=[]){return e.length?`<ul class="mt-4 flex flex-wrap gap-2" aria-label="Tags">${e.map(e=>`<li class="rounded-full border border-border bg-surface px-3 py-1 text-sm capitalize">${n(e)}</li>`).join(``)}</ul>`:``}function p(e){return e?`
    <p class="mt-4 flex items-center gap-2 text-sm">
      <span class="text-text-muted">Seller:</span>
      ${e.avatar?.url?`<img src="${n(e.avatar.url)}" alt="" class="size-8 rounded-full object-cover">`:`<span class="size-8 rounded-full bg-subtle"></span>`}
      ${d(e.name)}
    </p>
  `:``}function m(e=[],t=``){if(!e.length)return`<div class="grid aspect-4/3 w-full place-items-center rounded-xl bg-subtle text-sm text-text-muted">No image</div>`;let r=e[0],i=`
    <div class="aspect-4/3 w-full overflow-hidden rounded-xl bg-background">
      <img id="mainImage" src="${n(r.url)}" alt="${n(r.alt||t)}"
        class="size-full object-contain">
    </div>
  `;return e.length===1?i:`
    ${i}
    <div class="mt-3 flex items-center gap-2">
      <button type="button" id="prevImage" aria-label="Previous image"
        class="grid size-11 shrink-0 place-items-center rounded-full hover:bg-subtle">‹</button>
      <ul class="flex flex-1 gap-2">${e.map((e,t)=>`
      <li class="flex-1">
        <button type="button" data-index="${t}" aria-label="Show image ${t+1}"
          ${t===0?`aria-current="true"`:``}
          class="block aspect-4/3 w-full overflow-hidden rounded-lg bg-subtle aria-current:ring-2 aria-current:ring-primary">
          <img src="${n(e.url)}" alt="" class="size-full object-cover">
        </button>
      </li>`).join(``)}</ul>
      <button type="button" id="nextImage" aria-label="Next image"
        class="grid size-11 shrink-0 place-items-center rounded-full hover:bg-subtle">›</button>
    </div>
  `}function h(e=[]){return e.length?`<ol class="mt-3 max-w-sm space-y-3 text-sm">${[...e].sort((e,t)=>new Date(t.created)-new Date(e.created)).map(e=>{let t=e.bidder?.name??`Unknown`;return`
        <li class="flex items-center gap-3">
          ${e.bidder?.avatar?.url?`<img src="${n(e.bidder.avatar.url)}" alt="" class="size-8 shrink-0 rounded-full object-cover">`:`<span class="size-8 shrink-0 rounded-full bg-subtle"></span>`}
          <span class="flex-1">${d(t)}</span>
          <span class="flex items-center gap-1.5">${i()} ${e.amount}</span>
          <time datetime="${e.created}" class="w-24 text-right text-text-muted">${c(e.created)}</time>
        </li>`}).join(``)}</ol>`:`<p class="mt-3 text-sm text-text-muted">No bids yet. Be the first!</p>`}function g(t,r){let a=e(`user`),o=`mt-4 text-sm text-text-muted`;if(new Date(t.endsAt)<=new Date)return`<p class="${o}">This auction has ended.</p>`;if(!a)return`<p class="${o}">
      <a href="${u}auth/" class="font-semibold text-primary hover:underline">Log in</a> to place a bid.
    </p>`;if(a.name===t.seller?.name)return`
      <p class="${o}">This is your listing, so you can't bid on it.</p>
      <a href="${u}listing/create/?id=${n(t.id)}"
        class="mt-4 inline-flex min-h-11 items-center rounded-lg border border-border px-6 font-semibold text-text hover:bg-subtle">
        Edit listing
      </a>
    `;let s=(r??0)+1;return`
    <form id="bidForm" class="mt-4" novalidate>
      <label for="bidAmount" class="block text-sm font-semibold">Your bid</label>
      <div class="relative mt-1 max-w-48">
        <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true">${i()}</span>
        <input id="bidAmount" name="amount" type="number" min="${s}" step="1" inputmode="numeric"
          required aria-describedby="bidHint"
          class="min-h-11 w-full rounded-lg border border-border bg-surface pl-9 pr-3" />
      </div>
      <p id="bidHint" class="mt-1 text-sm text-text-muted">Minimum bid: ${s} credits</p>
      <p id="bidMessage" class="mt-2 hidden text-sm" role="alert"></p>
      <button type="submit"
        class="mt-4 min-h-11 rounded-lg bg-primary px-6 font-semibold text-on-primary hover:opacity-90">
        Place bid
      </button>
    </form>
  `}function _(e){let t=e.bids??[],r=t.length?Math.max(...t.map(e=>e.amount)):null,a=r===null?`No bids yet`:`<span class="sr-only">Current bid:</span> ${r}`,o=e._count?.bids??t.length,c=`${o} ${o===1?`bid`:`bids`}`;return`
    <h1 class="font-heading text-3xl font-bold">${n(e.title)}</h1>

			<!-- Mobile -->
			<p class="mt-2 flex items-center gap-4 text-sm md:hidden">
 				<span class="flex items-center gap-1.5 font-semibold">${i()} ${a}</span>
				<span class="text-text-muted">${s(e.endsAt)}</span>
			</p>

			<div class="mt-6 grid gap-8 md:grid-cols-2">
				<!-- Left: gallery + tags -->
				<div>
					<!-- Gallery: main image + thumbnails -->
					${m(e.media,e.title)}
					${f(e.tags)}
				</div>

				<!-- Right: description, seller, bidding, bid history -->
				<div>
					<p class="whitespace-pre-line">${n(e.description||`No description.`)}</p>
					${p(e.seller)}
					<section class="mt-8" aria-labelledby="biddingHeading">
						<h2 id="biddingHeading" class="font-heading text-2xl font-bold">Bidding</h2>

						<dl class="mt-3 space-y-1 text-sm">
							<div>
								<dt class="sr-only">Current bid</dt>
								<dd class="flex items-center gap-1.5 font-semibold">
									${i()} ${r===null?`No bids yet`:r}
								</dd>
							</div>
  							<div>
								<dt class="sr-only">Number of bids</dt>
								<dd class="text-text-muted">${c}</dd>
							</div>
							<div>
								<dt class="sr-only">Time left</dt>
								<dd class="text-text-muted">${s(e.endsAt)}</dd>
							</div>
						</dl>

						${g(e,r)}
					</section>
					<section class="mt-8" aria-labelledby="bidHistoryHeading">
						<h2 id="bidHistoryHeading" class="font-heading text-2xl font-bold">Bid history</h2>
						${h(t)}
					</section>
				</div>
			</div>
  `}async function v(e,n){return r(`${t}/${e}/bids`,{method:`POST`,body:JSON.stringify({amount:n})})}a();var y=document.getElementById(`backLink`);y.href=`/semester-project-2/${sessionStorage.getItem(`feedSearch`)??``}`;var b=new URLSearchParams(window.location.search).get(`id`);function x(e=[],t=``){let n=document.getElementById(`mainImage`),r=document.querySelectorAll(`button[data-index]`);if(!n||!r.length)return;let i=0;function a(a){i=(a+e.length)%e.length;let o=e[i];n.src=o.url,n.alt=o.alt||t,r.forEach((e,t)=>{t===i?e.setAttribute(`aria-current`,`true`):e.removeAttribute(`aria-current`)})}r.forEach(e=>{e.addEventListener(`click`,()=>a(Number(e.dataset.index)))}),document.getElementById(`prevImage`).addEventListener(`click`,()=>a(i-1)),document.getElementById(`nextImage`).addEventListener(`click`,()=>a(i+1))}function S(e,t){let n=document.getElementById(`bidForm`);if(!n)return;let r=document.getElementById(`bidAmount`),i=document.getElementById(`bidMessage`),a=n.querySelector(`button[type='submit']`);n.addEventListener(`submit`,async n=>{n.preventDefault();let o=Number(r.value);if(!Number.isInteger(o)||o<t)l(i,`Your bid must be a whole number of at least ${t} credits.`),r.setAttribute(`aria-invalid`,`true`),r.focus();else{r.removeAttribute(`aria-invalid`),a.disabled=!0;try{await v(e,o),window.location.reload()}catch(e){l(i,`Could not place bid. ${e.message}`),a.disabled=!1}}})}async function C(){let e=document.getElementById(`listingContainer`),t=document.getElementById(`listingMessage`);if(!b)l(t,`Listing not found. Go back to the listings and pick one.`);else try{let{data:t}=await o(b);e.innerHTML=_(t),document.title=`${t.title} | Re:Market`,x(t.media,t.title);let n=t.bids??[],r=n.length?Math.max(...n.map(e=>e.amount)):0;S(t.id,r+1)}catch(e){l(t,`Could not load this listing. ${e.message}`)}}C();