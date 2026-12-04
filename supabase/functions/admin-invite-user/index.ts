import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
const cors={ "Access-Control-Allow-Origin":"*", "Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods":"POST, OPTIONS" };
const json=(body:unknown,status=200)=>new Response(JSON.stringify(body),{status,headers:{...cors,"Content-Type":"application/json"}});
Deno.serve(async(req:Request)=>{
 if(req.method==="OPTIONS")return new Response("ok",{headers:cors});
 if(req.method!=="POST")return json({error:"Méthode non autorisée."},405);
 const token=req.headers.get("Authorization")?.replace(/^Bearer\s+/i,"");if(!token)return json({error:"Connexion requise."},401);
 const url=Deno.env.get("SUPABASE_URL")!,key=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");if(!key)return json({error:"Configuration serveur incomplète."},500);
 const admin=createClient(url,key,{auth:{autoRefreshToken:false,persistSession:false}});
 const {data:authData,error:authError}=await admin.auth.getUser(token);if(authError||!authData.user)return json({error:"Session invalide."},401);
 const {data:caller,error:callerError}=await admin.from("profiles").select("role").eq("id",authData.user.id).single();
 if(callerError||caller?.role!=="super_admin")return json({error:"Action réservée au Super administrateur."},403);
 let body:Record<string,unknown>;try{body=await req.json();}catch{return json({error:"Données invalides."},400);}
 const allowed=["eleve","parent","enseignant","administration","directeur"];
 if(body.action==="set_contact_email"){
  const userId=String(body.user_id||"");
  const email=String(body.email||"").trim().toLowerCase();
  if(!userId||userId===authData.user.id)return json({error:"Compte invalide. Ton propre compte Super administrateur ne peut pas être modifié ici."},400);
  if(!/^\S+@\S+\.\S+$/.test(email)||email.length>254)return json({error:"Adresse e-mail invalide."},400);
  const {data:target,error:targetError}=await admin.from("profiles").select("id").eq("id",userId).maybeSingle();
  if(targetError||!target)return json({error:"Compte introuvable."},404);
  const {error}=await admin.from("profiles").update({contact_email:email,updated_at:new Date().toISOString()}).eq("id",userId);
  if(error)return json({error:"Impossible d'enregistrer l'adresse : "+error.message},400);
  return json({ok:true,message:"Adresse enregistrée. Le membre devra se connecter puis demander sa vérification par e-mail avant de pouvoir l'utiliser pour récupérer son mot de passe."});
 }
 if(body.action==="set_tester"){
  const userId=String(body.user_id||""),isTester=body.is_tester===true;
  if(!userId||userId===authData.user.id)return json({error:"Compte invalide."},400);
  const {data:target,error:targetError}=await admin.from("profiles").select("id,role").eq("id",userId).maybeSingle();
  if(targetError||!target)return json({error:"Compte introuvable."},404);
  if(target.role!=="enseignant")return json({error:"Le statut testeur est réservé aux comptes enseignants."},400);
  const {error}=await admin.from("profiles").update({is_tester:isTester,updated_at:new Date().toISOString()}).eq("id",userId);
  if(error)return json({error:"Impossible de modifier le statut testeur : "+error.message},400);
  if(isTester){
   const {data:classes,classError}=await admin.from("classes").select("id");
   if(classError)return json({error:"Statut testeur enregistré, mais lecture des classes impossible : "+classError.message},500);
   const memberships=(classes||[]).map((item:{id:string})=>({class_id:item.id,profile_id:userId,membership_role:"teacher"}));
   if(memberships.length){
    const {error:membershipError}=await admin.from("class_memberships").upsert(memberships,{onConflict:"class_id,profile_id,membership_role",ignoreDuplicates:true});
    if(membershipError)return json({error:"Statut testeur enregistré, mais attribution des classes impossible : "+membershipError.message},500);
   }
  }
  return json({ok:true,message:isTester?"Rôle Testeur attribué avec accès enseignant à toutes les classes.":"Statut testeur retiré."});
 }
 if(body.action==="set_role"){
  const userId=String(body.user_id||""),role=String(body.role||"");
  if(!userId||!allowed.includes(role))return json({error:"Compte ou rôle invalide."},400);
  if(userId===authData.user.id)return json({error:"Tu ne peux pas modifier ton propre rôle Super administrateur."},400);
  const {error}=await admin.from("profiles").update({role,updated_at:new Date().toISOString()}).eq("id",userId);
  if(error)return json({error:"Impossible de modifier ce rôle : "+error.message},400);
  return json({ok:true,message:"Rôle mis à jour."});
 }
 if(body.action==="bulk_create"){
  const rows=Array.isArray(body.rows)?body.rows:[];
  if(!rows.length||rows.length>50)return json({error:"Chaque envoi doit contenir entre 1 et 50 comptes."},400);
  const results=[];let createdCount=0;
  for(let index=0;index<rows.length;index++){
   const row=rows[index]||{},username=String(row.username||"").trim().toLowerCase(),password=String(row.password||""),role=String(row.role||"");
   if(!/^[-a-z0-9._]{3,60}$/.test(username)||!allowed.includes(role)||password.length<8||password.length>200){
    results.push({line:Number(row.line)||index+1,username,error:"Identifiant, rôle ou mot de passe invalide."});continue;
   }
   const {data:existing,error:lookupError}=await admin.from("profiles").select("id").ilike("username",username).maybeSingle();
   if(lookupError){results.push({line:Number(row.line)||index+1,username,error:"Vérification impossible."});continue;}
   if(existing){results.push({line:Number(row.line)||index+1,username,error:"Identifiant déjà utilisé."});continue;}
   const email=username+"@accounts.madrassah-almadina.invalid";
   const {data:created,error:createError}=await admin.auth.admin.createUser({email,password,email_confirm:true,user_metadata:{full_name:username,username}});
   if(createError||!created.user){results.push({line:Number(row.line)||index+1,username,error:createError?.message||"Création impossible."});continue;}
   const {error:profileError}=await admin.from("profiles").update({full_name:username,username,contact_email:null,role,updated_at:new Date().toISOString()}).eq("id",created.user.id);
   if(profileError){await admin.auth.admin.deleteUser(created.user.id);results.push({line:Number(row.line)||index+1,username,error:"Profil non configuré : "+profileError.message});continue;}
   createdCount++;results.push({line:Number(row.line)||index+1,username,role,ok:true});
  }
  return json({ok:true,created:createdCount,failed:results.length-createdCount,results,message:createdCount+" compte(s) créé(s) sur "+rows.length+"."});
 }
 const fullName=String(body.full_name||"").trim(),username=String(body.username||"").trim().toLowerCase(),role=String(body.role||"");
 if(!fullName||fullName.length>120||!/^[-a-z0-9._]{3,60}$/.test(username)||!allowed.includes(role))return json({error:"Renseigne un nom, un identifiant valide (3 à 60 caractères) et un rôle autorisé."},400);
 const {data:existing,error:lookupError}=await admin.from("profiles").select("id").ilike("username",username).maybeSingle();
 if(lookupError)return json({error:"Impossible de vérifier cet identifiant."},500);
 if(existing)return json({error:"Cet identifiant est déjà utilisé. Choisis-en un autre."},409);
 if(role==="eleve"||role==="parent"){
  const password=String(body.password||"");
  if(password.length<8||password.length>200)return json({error:"Le mot de passe doit contenir au moins 8 caractères."},400);
  // Alias technique réservé : aucun e-mail n'est envoyé ni demandé à l'utilisateur.
  const email=username+"@accounts.madrassah-almadina.invalid";
  const {data:created,error:createError}=await admin.auth.admin.createUser({email,password,email_confirm:true,user_metadata:{full_name:fullName,username}});
  if(createError||!created.user)return json({error:createError?.message||"Création du compte impossible."},400);
  const {error:profileError}=await admin.from("profiles").update({full_name:fullName,username,contact_email:null,role,updated_at:new Date().toISOString()}).eq("id",created.user.id);
  if(profileError){await admin.auth.admin.deleteUser(created.user.id);return json({error:"Compte annulé car le profil n'a pas pu être configuré : "+profileError.message},500);}
  return json({ok:true,user_id:created.user.id,username,role,message:"Compte créé sans adresse e-mail. Identifiant : "+username+". Note le mot de passe et remets-le directement à la personne."});
 }
 const email=String(body.email||"").trim().toLowerCase();
 if(!/^\S+@\S+\.\S+$/.test(email))return json({error:"Une adresse e-mail valide est nécessaire pour ce rôle."},400);
 const password=String(body.password||"");
 if(password.length<8||password.length>200)return json({error:"Le mot de passe doit contenir au moins 8 caractères."},400);
 const {data:created,error:createError}=await admin.auth.admin.createUser({email,password,email_confirm:true,user_metadata:{full_name:fullName,username}});
 if(createError||!created.user)return json({error:createError?.message||"Création du compte impossible."},400);
 const {error:profileError}=await admin.from("profiles").update({full_name:fullName,username,contact_email:email,role,updated_at:new Date().toISOString()}).eq("id",created.user.id);
 if(profileError){await admin.auth.admin.deleteUser(created.user.id);return json({error:"Compte annulé car le profil n'a pas pu être configuré : "+profileError.message},500);}
 return json({ok:true,user_id:created.user.id,username,role,message:"Compte créé et activé directement pour "+email+". Identifiant : "+username+". Remets le mot de passe de façon sécurisée."});
});