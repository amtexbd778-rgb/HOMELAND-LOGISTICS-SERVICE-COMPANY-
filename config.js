/* Public browser configuration only.
 * Fill these two values before publishing the static app.
 * NEVER place a Supabase secret/service_role key in this file.
 */
window.HLS_SUPABASE_CONFIG = {
  url: "",
  publishableKey: ""
};
function configure(){
  const old = cfg();

  const url = (
    window.SUPABASE_URL ||
    $('projectUrl').value ||
    old.url || ''
  ).trim().replace(/\/$/, '');

  const key = (
    window.SUPABASE_PUBLISHABLE_KEY ||
    $('publicKey').value ||
    old.key || ''
  ).trim();

  if(!url || !key){
    msg('Supabase URL and public key required.', true);
    return false;
  }

  if(!/^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(url)){
    msg('Invalid Supabase URL.', true);
    return false;
  }

  if(key.toLowerCase().startsWith('sb_secret_') ||
     key.toLowerCase().includes('service_role')){
    msg('Secret keys are not allowed.', true);
    return false;
  }

  if(!window.supabase?.createClient){
    msg('Supabase library not loaded.', true);
    return false;
  }

  $('projectUrl').value = url;
  $('publicKey').value = key;

  localStorage.setItem(CFG, JSON.stringify({url,key}));

  client = window.supabase.createClient(url,key,{
    auth:{
      persistSession:true,
      autoRefreshToken:true,
      detectSessionInUrl:true
    }
  });

  return true;
}