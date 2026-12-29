/* Demo DB: browser localStorage. Demo only, not secure. */
const DB = {
  key: 'frameflow_db',
  seed: {
    users: [
      {role:'admin', user:'admin', pass:'admin123', page:'photo_admin.html'},
      {role:'staff', user:'staff', pass:'staff123', page:'photo_staff.html'},
      {role:'client', user:'client', pass:'client123', page:'photo_client.html'}],
    bookings: [{title:'Priya & Karthik wedding', date:'2027-01-18', status:'Confirmed'}],
    tasks: [{title:'Edit reception album', date:'2027-01-25', status:'Pending'}],
    requests: [{title:'Add 2 more prints', date:'2026-12-28', status:'Pending'}]
  },
  load(){ try { return JSON.parse(localStorage.getItem(this.key)) || structuredClone(this.seed); } catch(e) { return structuredClone(this.seed); } },
  save(d){ try { localStorage.setItem(this.key, JSON.stringify(d)); } catch(e) { alert('Browser storage is blocked, so this was not saved.'); } }
};
