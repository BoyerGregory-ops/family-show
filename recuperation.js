(async()=>{
 const by=id=>document.getElementById(id),request=by('request'),change=by('change'),msg=by('msg');
 const url=new URL(location.href),code=url.searchParams.get('code'),target=url.origin+url.pathname;
 history.replaceState(null,'',url.pathname);
 try{
 const auth=window.supabase.createClient('https://mhtfqgkhsszqfzdzeqta.supabase.co',"sb_publishable_u-Ny_KkQcHEz06jc8SQ97Q_w1So52_N",{
 auth:{flowType:'pkce',detectSessionInUrl:false,storageKey:'fs-owner-recovery',autoRefreshToken:false,persistSession:true}}).auth;
 const busy=v=>document.querySelectorAll('button').forEach(b=>b.disabled=v);
 request.onsubmit=async e=>{
  e.preventDefault();busy(true);msg.textContent='Envoi en cours…';
  try{
   const email=by('email').value.trim(),confirm=e.submitter?.value==='confirm';
   const {error}=confirm?await auth.resend({type:'signup',email,options:{emailRedirectTo:target}}):await auth.resetPasswordForEmail(email,{redirectTo:target});
   if(error)throw error;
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
 if(code){
  const {data,error}=await auth.exchangeCodeForSession(code);
  if(!error&&data.session){by('msg').textContent='';change.hidden=false;document.querySelector('h1').textContent='Nouveau mot de passe';return}
 }
 request.hidden=false;
 msg.textContent=code||url.hash||url.searchParams.has('error')?'Lien expiré ou ouvert dans un autre navigateur. Demande un nouveau lien ici.':'';
 }catch{msg.textContent='Connexion au service impossible. Ouvre la page dans Chrome et vérifie ta connexion.'}
})();