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
 if(body.action==="set_role"){
  const userId=String(body.user_id||""),role=String(body.role||"");
  if(!userId||!allowed.includes(role))return json({error:"Compte ou rôle invalide."},400);
  if(userId===authData.user.id)return json({error:"Tu ne peux pas modifier ton propre rôle Super administrateur."},400);
  const {error}=await admin.from("profiles").update({role,updated_at:new Date().toISOString()}).eq("id",userId);
  if(error)return json({error:"Impossible de modifier ce rôle : "+error.message},400);
  return json({ok:true,message:"Rôle mis à jour."});
 }
 const email=String(body.email||"").trim().toLowerCase(),fullName=String(body.full_name||"").trim(),username=String(body.username||"").trim(),role=String(body.role||"");
 if(!/^\S+@\S+\.\S+$/.test(email)||!fullName||fullName.length>120||!allowed.includes(role))return json({error:"Renseigne un nom, une adresse e-mail valide et un rôle autorisé."},400);
 const {data:invited,error:inviteError}=await admin.auth.admin.inviteUserByEmail(email,{data:{full_name:fullName,username},redirectTo:"https://adil357.github.io/madrassah-al-madina/"});
 if(inviteError||!invited.user)return json({error:inviteError?.message||"Invitation impossible. Vérifie la configuration e-mail Supabase."},400);
 const {error:profileError}=await admin.from("profiles").update({full_name:fullName,username:username||null,contact_email:email,role,updated_at:new Date().toISOString()}).eq("id",invited.user.id);
 if(profileError){await admin.auth.admin.deleteUser(invited.user.id);return json({error:"Invitation annulée car le profil n'a pas pu être configuré : "+profileError.message},500);}
 return json({ok:true,user_id:invited.user.id,message:"Invitation envoyée à "+email+". Le compte sera activé après acceptation."});
});
