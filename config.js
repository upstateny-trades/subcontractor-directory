// Public settings. The key below is a "publishable" key: it is meant to be public.
// What it can do is limited by database rules on the server (read approved companies, submit a pending one).
// The admin can only be reached by signing in with the admin account on the server.
var SUPABASE_URL='https://jrbvadzcbbnubdxxctxi.supabase.co';
var SUPABASE_KEY='sb_publishable_sDm9T2YVefEvJh_NBoS87g_GM1opArt';
var SAFE_LOGO=/^data:image\/(png|jpe?g|gif|webp);base64,[A-Za-z0-9+\/=]+$/;
function rowToCompany(r){
  var c=Object.assign({},r.data||{});
  c.id=r.id;
  if(typeof c.logo!=='string'||!SAFE_LOGO.test(c.logo))c.logo=null;
  c.name=String(c.name||'');
  return c;
}
