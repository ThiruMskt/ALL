(() => {
  const need = document.body.dataset.role;
  const logo = document.querySelector('.top-bar .logo, #app .logo');
  if (logo) logo.insertAdjacentHTML('afterbegin','<img class="ff-mark" src="assets/logo.svg" alt="">');
  const el = (tag, cls, html) => { const e=document.createElement(tag); e.className=cls; e.innerHTML=html; return e; };
  if (!need) { const a=el('a','ff-login','Login'); a.href='login.html'; document.body.append(a); return; }
  let role; try { role = sessionStorage.getItem('ff_role'); } catch(e) {}
  if (role !== need) { location.replace('login.html'); return; }
  const logout = () => { try{sessionStorage.removeItem('ff_role')}catch(e){} location.href='login.html'; };
  document.addEventListener('click', e => { if (e.target.textContent.trim()==='Sign Out') logout(); });

  const [initials, name, title, profile] = {
    admin:['AR','Arjun Mehta','Studio owner','profile-subpage'],
    staff:['RK','Ravi Kumar','Lead photographer',null],
    client:['PK','Priya & Karthik','Client','account-sp']}[need];
  const who = `<span class="ff-av">${initials}</span><span class="ff-who"><b>${name}</b><small>${title}</small></span>`;
  const exit = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>';

  // Desktop: account card at the bottom of the sidebar
  // Staff and client nav use different markup: make all three the same
  document.querySelectorAll('.bottom-nav .nav-item').forEach(n => { n.querySelector('.nl')?.classList.replace('nl','nav-label'); const s=n.querySelector(':scope>svg'); if(s){ const w=el('div','nav-icon',''); s.before(w); w.append(s); } });

  const side = el('div','ff-side', who + `<button type="button" class="ff-exit" aria-label="Logout" title="Logout">${exit}</button>`);
  side.querySelector('button').onclick = logout;
  if (profile) side.querySelector('.ff-who').onclick = () => openSubpage(profile);
  document.querySelector('.bottom-nav').append(side);

  // Mobile: logout stays inside the profile menu
  const bar = document.querySelector('.top-bar > :last-child');
  if (profile) bar.querySelector(`[onclick*="${profile}"]`)?.remove();
  const btn = el('button','ff-me',initials); btn.type='button'; btn.setAttribute('aria-label','Account menu'); btn.setAttribute('aria-expanded','false');
  const menu = el('div','ff-menu', `<div class="ff-menu-head">${who}</div>` + (profile?'<button type="button" data-p>My profile</button>':'') + `<button type="button" data-x>${exit}Logout</button>`);
  menu.hidden = true;
  const show = on => { menu.hidden=!on; btn.setAttribute('aria-expanded',on); };
  btn.onclick = e => { e.stopPropagation(); show(menu.hidden); };
  menu.onclick = e => { e.stopPropagation(); const b=e.target.closest('button'); if(!b) return; show(false); if('x' in b.dataset) logout(); else openSubpage(profile); };
  document.addEventListener('click', () => show(false));
  document.addEventListener('keydown', e => { if(e.key==='Escape') show(false); });
  bar.append(btn); document.getElementById('app').append(menu);

  // Keep each heading with its block in the two-column desktop layout
  document.querySelectorAll('.page>.section-pad>.label-row, .page>.section-pad>[style*="space-between"]').forEach(h => { const n=h.nextElementSibling; if(!n) return; const g=document.createElement('div'); h.before(g); g.append(h,n); });
})();
