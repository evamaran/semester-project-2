import{o as e,r as t,t as n}from"./header-BSvw8rvz.js";import{a as r,i}from"./listings-BICAh8iN.js";import{i as a,n as o,t as s}from"./time-CmNCwnyp.js";var c=`/semester-project-2/`;function l(e){let t=`absolute right-2 top-2 rounded-full bg-surface px-2.5 py-1 text-xs font-semibold shadow-sm`;return new Date(e.endsAt)<=new Date?`<span class="${t} text-text-muted">Ended</span>`:s(e.endsAt)?`<span class="${t} text-error">Ending soon</span>`:o(e.created)?`<span class="${t} text-primary">Just listed</span>`:``}function u(n){let r=n.media?.[0],i=n.bids??[],o=i.length?`<span class="sr-only">Current bid:</span> ${Math.max(...i.map(e=>e.amount))}`:`No bids yet`,s=r?`<img src="${e(r.url)}" alt="${e(r.alt||n.title)}" class="aspect-4/3 w-full object-cover">`:`<div class="grid aspect-4/3 w-full place-items-center bg-subtle text-sm text-text-muted">No image</div>`;return`
		<li>
			<a href="${c}listing/?id=${n.id}"
				class="block h-full overflow-hidden rounded-xl border border-divider bg-surface hover:shadow-md">
				<div class="relative">
					${s}
					${l(n)}
				</div>
				<div class="p-4">
					<h2 class="font-heading text-xl font-semibold">${e(n.title)}</h2>
					<p class="mt-1 line-clamp-2 text-sm text-text-muted">${e(n.description)}</p>
					<div class="mt-3 flex items-center justify-between text-sm">
						<span class="flex items-center gap-1.5 font-semibold">${t()} ${o}</span>
						<span class="text-text-muted">${a(n.endsAt)}</span>
					</div>
				</div>
			</a>
		</li>
	`}n();var d=document.getElementById(`listingsGrid`),f=document.getElementById(`feedHeading`),p=document.getElementById(`loadMoreButton`),m=document.getElementById(`sortSelect`),h=document.querySelectorAll(`#categoryChips a`),g=1,_=new URLSearchParams(window.location.search),v=_.get(`q`)?.trim()??``,y=_.get(`category`)??``,b=_.get(`sort`)===`ending`?`ending`:`newest`;sessionStorage.setItem(`feedSearch`,window.location.search),v&&(f.textContent=`Results for "${v}"`,document.title=`Search: ${v} | Re:Market`),document.querySelectorAll(`input[name="q"]`).forEach(e=>{e.value=v}),h.forEach(e=>{let t=e.dataset.category;t===y&&!v?e.setAttribute(`aria-current`,`true`):e.removeAttribute(`aria-current`);let n=new URLSearchParams;t&&n.set(`category`,t),b!==`newest`&&n.set(`sort`,b),e.href=n.toString()?`?${n}`:`./`}),m.value=b,v&&(m.parentElement.hidden=!0),m.addEventListener(`change`,()=>{let e=new URLSearchParams;y&&e.set(`category`,y),e.set(`sort`,m.value),window.location.search=e.toString()});async function x(e){p.disabled=!0,p.textContent=`Loading...`;try{let{data:t,meta:n}=v?await r(v,e):await i({page:e,category:y,sort:b});if(e===1&&t.length===0){d.innerHTML=`<li class="text-text-muted">No listings found. <a href="./" class="font-semibold text-primary underline">Show all listings</a></li>`,p.classList.add(`hidden`);return}d.insertAdjacentHTML(`beforeend`,t.map(u).join(``)),p.classList.toggle(`hidden`,n.isLastPage)}catch(e){d.insertAdjacentHTML(`beforeend`,`<li class="text-error">Could not load listings. ${e.message}</li>`)}finally{p.disabled=!1,p.textContent=`Load more`}}p.addEventListener(`click`,()=>{g++,x(g)}),x(g);