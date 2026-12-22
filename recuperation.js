(async()=>{
 const by=id=>document.getElementById(id),request=by('request'),change=by('change'),msg=by('msg');
 const url=new URL(location.href),code=url.searchParams.get('code'),target=url.origin+url.pathname;
 history.replaceState(null,'',url.pathname);
 try{
 const auth=window.supabase.createClient('https://mhtfqgkhsszqfzdzeqta.supabase.co',"sb_publishable_u-Ny_KkQcHEz06jc8SQ97Q_w1So52_N",{
 auth:{flowType:'pkce',detectSessionInUrl:false,storageKey:'fs-owner-recovery',autoRefreshToken:false,persistSession:true}}).auth;
 const manual=by('manual');
 async function finish(value){
  const {data,error}=await auth.exchangeCodeForSession(value);
  if(error||!data?.session)return false;
  manual.hidden=request.hidden=true;msg.textContent='';change.hidden=false;
  document.querySelector('h1').textContent='Nouveau mot de passe';
  by('first').focus();return true;
 }
 by('callback').onsubmit=async e=>{
  e.preventDefault();
  const raw=by('returnurl').value.trim();by('returnurl').value='';
  const m=raw.match(/^(?:https?:\/\/)?localhost:3000\/?\?code=([a-z0-9_-]{20,256})$/i);
  if(!m){msg.textContent='Copie l’adresse complète de la page localhost, y compris la partie ?code=…';return}
  busy(true);msg.textContent='Vérification…';
  try{if(await finish(m[1]))return}catch{}
  finally{busy(false)}
  msg.textContent='Code expiré, déjà utilisé ou mauvais navigateur. Demande un nouveau lien ici et reste dans ce navigateur.';
 };
 const busy=v=>document.querySelectorAll('button').forEach(b=>b.disabled=v);
 request.onsubmit=async e=>{
  e.preventDefault();busy(true);msg.textContent='Envoi en cours…';
  try{
   const email=by('email').value.trim(),confirm=e.submitter?.value==='confirm';
   const {error}=confirm?await auth.resend({type:'signup',email,options:{emailRedirectTo:target}}):await auth.resetPasswordForEmail(email,{redirectTo:target});
   if(error)throw error;
   if(!confirm)manual.open=true;
   msg.textContent=confirm?'Vérifie tes e-mails et les indésirables. Après confirmation, reviens ici si tu as oublié ton mot de passe.':'Si ton compte est éligible, tu recevras un lien par e-mail. Vérifie aussi les indésirables. Ouvre le dernier lien dans ce navigateur.';
  }catch(err){msg.textContent=err.status===429?'Trop de demandes. Patiente avant de recommencer.':'Envoi impossible. Vérifie la connexion et réessaie.'}
  finally{busy(false)}
 };
 change.onsubmit=async e=>{
  e.preventDefault();
  if(by('first').value!==by('second').value){msg.textContent='Les mots de passe sont différents.';return}
  busy(true);
  try{
   const {error}=await auth.updateUser({password:by('first').value});
   if(error)throw error;
   change.reset();change.hidden=true;msg.textContent='Mot de passe modifié. Reviens dans Family Show et connecte-toi à ta bibliothèque.';
   await auth.signOut({scope:'local'}).catch(()=>{});
  }catch(err){msg.textContent='Modification impossible. Choisis un mot de passe différent ou demande un nouveau lien.'}
  finally{busy(false)}
 };
 if(code&&await finish(code))return;
 manual.hidden=request.hidden=false;
 msg.textContent=code||url.hash||url.searchParams.has('error')?'Lien expiré ou ouvert dans un autre navigateur. Demande un nouveau lien ici.':'';
 }catch{msg.textContent='Connexion au service impossible. Ouvre la page dans Chrome et vérifie ta connexion.'}
})();