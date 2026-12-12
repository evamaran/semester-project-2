import{h as e,o as t}from"./header-DN_qseGH.js";function n(){return e(`token`)?!0:(window.location.href=`/semester-project-2/auth/`,!1)}function r({title:e,message:n,confirmText:r=`Delete`}){return new Promise(i=>{let a=document.createElement(`dialog`);a.className=`m-auto w-[calc(100%-2rem)] max-w-sm rounded-2xl bg-surface p-6 text-text backdrop:bg-black/50`,a.setAttribute(`aria-labelledby`,`modalTitle`),a.innerHTML=`
      <h2 id="modalTitle" class="font-heading text-xl font-bold">${t(e)}</h2>
      <p class="mt-2 text-sm text-text-muted">${t(n)}</p>
      <div class="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button type="button" data-answer="no"
          class="min-h-11 rounded-lg border border-border px-5 font-semibold hover:bg-subtle">
          Cancel
        </button>
        <button type="button" data-answer="yes"
          class="min-h-11 rounded-lg bg-error px-5 font-semibold text-on-primary hover:opacity-90">
          ${t(r)}
        </button>
      </div>
    `,a.querySelectorAll(`button`).forEach(e=>{e.addEventListener(`click`,()=>a.close(e.dataset.answer))}),a.addEventListener(`close`,()=>{i(a.returnValue===`yes`),a.remove()}),document.body.append(a),a.showModal()})}export{n,r as t};