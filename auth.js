(() => {
  const SUPABASE_URL = 'https://iyrofoduznxebjvweebr.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_FySVZO2CYXh6CTvfbTzzSQ_7SEP7pnS';

  const shell = document.querySelector('.app-shell');
  if (!shell) return;
  document.documentElement.dataset.auth = 'loading';
  document.body.classList.remove('authenticated');
  shell.hidden = true;

  let rememberDevice = localStorage.getItem('madinaRememberDevice') !== 'false';
  const storage = {
    getItem: key => (rememberDevice ? localStorage : sessionStorage).getItem(key),
    setItem: (key, value) => (rememberDevice ? localStorage : sessionStorage).setItem(key, value),
    removeItem: key => {
      localStorage.removeItem(key);
      sessionStorage.removeItem(key);
    }
  };

  const style = document.createElement('style');
  style.textContent = `
    html:not([data-auth="app"]) .app-shell{display:none!important}
    html:not([data-auth="login"]) .auth-screen{display:none!important}
    .auth-screen{min-height:100vh;display:grid;place-items:center;padding:24px;background:radial-gradient(circle at 20% 10%,#1b5948 0,#0b211c 42%,#071410 100%);font-family:inherit;color:#f7f5ed}
    .auth-card{width:min(100%,440px);padding:34px;background:#102b23;border:1px solid rgba(210,178,92,.35);border-radius:22px;box-shadow:0 24px 80px #0008}
    .auth-brand{display:flex;align-items:center;gap:14px;margin-bottom:26px}
    .auth-mark{width:48px;height:48px;display:grid;place-items:center;border-radius:14px;background:#d3b56c;color:#103f34;font-size:27px}
    .auth-brand b{display:block;font-size:19px}.auth-brand small{color:#d3b56c;letter-spacing:2px}
    .auth-card h1{font-size:25px;margin:0 0 8px}.auth-muted{color:#bdc9c1;margin:0 0 24px}
    .auth-card label{display:block;margin:15px 0 7px;color:#e9e4d7;font-size:14px}
    .auth-card input[type=email],.auth-card input[type=password],.auth-card input[type=text],.auth-card input[type=tel]{box-sizing:border-box;width:100%;padding:13px 14px;border:1px solid #49675b;border-radius:10px;background:#091b16;color:white;font:inherit;outline:none}
    .auth-card input:focus{border-color:#d3b56c}
    .onboard-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 12px}.onboard-grid label{margin-top:12px}.onboard-grid input,.onboard-grid select{box-sizing:border-box;width:100%;padding:12px;border:1px solid #49675b;border-radius:10px;background:#091b16;color:white;font:inherit}.onboard-full{grid-column:1/-1}.onboard-note{color:#bdc9c1;font-size:13px;line-height:1.5;margin:8px 0 16px}.onboard-section{color:#d3b56c;font-size:13px;font-weight:700;letter-spacing:.5px;margin-top:18px}.auth-remember{display:flex!important;align-items:center;gap:9px;margin:16px 0!important;color:#cbd5ce!important}
    .auth-remember input{accent-color:#d3b56c}
    .auth-actions{display:flex;gap:10px;align-items:center;justify-content:space-between;margin-top:18px}
    .auth-submit{width:100%;padding:13px;border:0;border-radius:10px;background:#d3b56c;color:#102b23;font-weight:700;font-size:15px;cursor:pointer}
    .auth-link{border:0;background:none;color:#e4ca85;text-decoration:underline;cursor:pointer;font:inherit;padding:8px 0}
    .auth-error{min-height:20px;margin-top:14px;color:#ffb4a9;font-size:14px}
    .auth-user{color:#d3b56c;font-size:13px;margin-top:14px}
    .auth-secondary{width:100%;margin-top:10px;padding:12px;border:1px solid #49675b;border-radius:10px;background:transparent;color:#f7f5ed;font:inherit;cursor:pointer}
  `;
  document.head.appendChild(style);

  const screen = document.createElement('main');
  screen.className = 'auth-screen';
  screen.innerHTML = `
    <section class="auth-card" aria-label="Connexion Madrassah Al Madina">
      <div class="auth-brand"><span class="auth-mark">م</span><span><b>Madrassah</b><small>AL MADINA</small></span></div>
      <p style="font-size:24px;margin:0 0 4px">السلام عليكم</p>
      <h1>Connexion</h1>
      <p class="auth-muted">Accède à ton espace sécurisé.</p>
      <form id="madina-login">
        <label for="madina-email">Adresse e-mail</label>
        <input id="madina-email" type="email" autocomplete="username" required value="">
        <label for="madina-password">Mot de passe</label>
        <input id="madina-password" type="password" autocomplete="current-password" required>
        <label class="auth-remember"><input id="madina-remember" type="checkbox"> Se souvenir de moi sur cet appareil</label>
        <button class="auth-submit" id="madina-submit" type="submit">Se connecter</button>
      </form>
      <div class="auth-actions"><button class="auth-link" id="madina-forgot" type="button">Mot de passe oublié ?</button></div>
      <p class="auth-error" id="madina-error" role="status"></p>
      <p class="auth-user">Espace réservé aux membres autorisés de la madrassah.</p>
    </section>`;
  document.body.prepend(screen);

  // Source unique de vérité : loading | login | app
  function setAuthState(state) {
    document.documentElement.dataset.auth = state;
    document.body.classList.toggle('authenticated', state === 'app');
    shell.hidden = state !== 'app';
    screen.hidden = state !== 'login';
    if (state === 'app') window.scrollTo(0, 0);
  }
  const form = screen.querySelector('#madina-login');
  const card = screen.querySelector('.auth-card');
  const recoveryForm = document.createElement('form');
  recoveryForm.id = 'madina-recovery';
  recoveryForm.hidden = true;
  recoveryForm.innerHTML = `
    <h1>Choisir un nouveau mot de passe</h1>
    <p class="auth-muted">Crée un mot de passe sécurisé pour ton compte.</p>
    <label for="madina-new-password">Nouveau mot de passe</label>
    <input id="madina-new-password" type="password" autocomplete="new-password" minlength="8" required>
    <label for="madina-confirm-password">Confirmer le mot de passe</label>
    <input id="madina-confirm-password" type="password" autocomplete="new-password" minlength="8" required>
    <button class="auth-submit" id="madina-recovery-submit" type="submit">Enregistrer le nouveau mot de passe</button>
    <button class="auth-secondary" id="madina-recovery-cancel" type="button">Retour à la connexion</button>
  `;
  card.appendChild(recoveryForm);
  const loginExtras = [form, screen.querySelector('.auth-actions'), screen.querySelector('.auth-user')];
  let recoveryMode = /type=recovery/.test(window.location.hash) || /type=recovery/.test(window.location.search);
  function showRecovery() {
    recoveryMode = true;
    setAuthState('login');
    loginExtras.forEach(element => { if (element) element.hidden = true; });
    recoveryForm.hidden = false;
    screen.querySelector('h1').hidden = true;
    screen.querySelector('.auth-muted').hidden = true;
    showError('');
  }
  function hideRecovery() {
    recoveryForm.hidden = true;
    loginExtras.forEach(element => { if (element) element.hidden = false; });
    screen.querySelector('h1').hidden = false;
    screen.querySelector('.auth-muted').hidden = false;
    showError('');
  }
  const email = screen.querySelector('#madina-email');
  const password = screen.querySelector('#madina-password');
  const remember = screen.querySelector('#madina-remember');
  const submit = screen.querySelector('#madina-submit');
  const errorBox = screen.querySelector('#madina-error');
  remember.checked = rememberDevice;

  function showError(message) { errorBox.textContent = message || ''; }

  let client;
  try {
    if (!window.supabase || typeof window.supabase.createClient !== 'function') {
      throw new Error('Supabase library unavailable');
    }
    client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storage }
    });
  } catch (error) {
    console.error('[Madrassah] Supabase initialization failed:', error);
    showLogin("Le service de connexion ne se charge pas. Vérifie ta connexion Internet puis actualise la page.");
    return;
  }
  function showLogin(message) {
    setAuthState('login');
    showError(message);
  }
  const onboardingForm = document.createElement('form');
  onboardingForm.id = 'madina-onboarding';
  onboardingForm.hidden = true;
  onboardingForm.innerHTML = `
    <h1>Complète ton profil</h1>
    <p class="onboard-note">Lors de ta première connexion, renseigne tes coordonnées pour que la madrassah puisse te contacter si nécessaire. Les champs marqués * sont obligatoires.</p>
    <div class="onboard-grid">
      <label>Prénom *<input name="first_name" type="text" autocomplete="given-name" required></label>
      <label>Nom *<input name="last_name" type="text" autocomplete="family-name" required></label>
      <label class="onboard-full">Pronom
        <select name="pronoun"><option value="">Choisir (facultatif)</option><option>Il</option><option>Elle</option><option>Autre</option><option>Je préfère ne pas répondre</option></select>
      </label>
      <label>Téléphone *<input name="phone" type="tel" autocomplete="tel" required></label>
      <label>E-mail de contact<input name="contact_email" type="email" autocomplete="email"></label>
      <div class="onboard-section onboard-full">CONTACT EN CAS D’URGENCE</div>
      <label>Nom du contact<input name="emergency_contact_name" type="text"></label>
      <label>Téléphone du contact<input name="emergency_contact_phone" type="tel"></label>
      <label class="onboard-full">Lien avec cette personne<input name="emergency_contact_relation" type="text" placeholder="Ex. : parent, tuteur, proche"></label>
    </div>
    <p class="onboard-note">Ne renseigne que les informations nécessaires. Pour un élève mineur, les coordonnées d'urgence doivent être celles d'un parent ou responsable légal.</p>
    <button class="auth-submit" type="submit" id="madina-onboarding-submit">Enregistrer mon profil</button>
  `;
  card.appendChild(onboardingForm);
  const onboardingExtras = [form, screen.querySelector('.auth-actions'), screen.querySelector('.auth-user'), recoveryForm];
  function showOnboarding(profile) {
    setAuthState('login');
    loginExtras.forEach(element => { if (element) element.hidden = true; });
    onboardingExtras.forEach(element => { if (element) element.hidden = true; });
    onboardingForm.hidden = false;
    screen.querySelector('h1').hidden = true;
    screen.querySelector('.auth-muted').hidden = true;
    for (const [key, value] of Object.entries(profile || {})) {
      const field = onboardingForm.elements.namedItem(key);
      if (field && value != null) field.value = value;
    }
    showError('');
  }

  onboardingForm.addEventListener('submit', async event => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(onboardingForm).entries());
    const save = onboardingForm.querySelector('#madina-onboarding-submit');
    save.disabled = true;
    save.textContent = 'Enregistrement…';
    const { error } = await client.from('profiles').update({
      first_name: values.first_name.trim(),
      last_name: values.last_name.trim(),
      full_name: (values.first_name.trim() + ' ' + values.last_name.trim()).trim(),
      pronoun: values.pronoun || null,
      phone: values.phone.trim(),
      contact_email: values.contact_email.trim() || null,
      emergency_contact_name: values.emergency_contact_name.trim() || null,
      emergency_contact_phone: values.emergency_contact_phone.trim() || null,
      emergency_contact_relation: values.emergency_contact_relation.trim() || null,
      onboarding_completed: true
    }).eq('id', (await client.auth.getUser()).data.user.id);
    save.disabled = false;
    save.textContent = 'Enregistrer mon profil';
    if (error) { showError("Impossible d'enregistrer le profil. Réessaie dans un instant."); return; }
    onboardingForm.hidden = true;
    await showAuthenticated((await client.auth.getUser()).data.user);
  });

  async function showAuthenticated(user) {
    if (recoveryMode) return;
    const profileTimeout = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('profile_timeout')), 7000)
    );
    try {
      const profileRequest = client.from('profiles')
        .select('username, full_name, role, first_name, last_name, pronoun, phone, contact_email, emergency_contact_name, emergency_contact_phone, emergency_contact_relation, onboarding_completed')
        .eq('id', user.id)
        .single();
      const { data: profile, error } = await Promise.race([profileRequest, profileTimeout]);

      if (recoveryMode) return;
      if (error || !profile) {
        showLogin("Impossible de vérifier ton profil. Vérifie ta connexion ou contacte l'administration.");
        return;
      }
      if (!profile.onboarding_completed) {
        showOnboarding(profile);
        return;
      }

      setAuthState('app');
      const adminNav = document.querySelector('[data-school-page="admin"]');
      if (adminNav) adminNav.hidden = profile.role !== 'super_admin';
      const spacesNav = document.querySelector('[data-school-page="spaces"]');
      if (spacesNav) spacesNav.hidden = false;
      const chip = document.querySelector('.user-chip');
      if (chip) chip.innerHTML = '<span>☼</span><b>' + (profile.full_name || 'A').charAt(0).toUpperCase() + '</b>';
      const title = document.querySelector('.welcome .muted');
      if (title) title.textContent = 'Bienvenue, ' + (profile.full_name || profile.username || 'membre') + ' — ' + (profile.role || 'membre').replaceAll('_',' ') + '.';
    } catch (error) {
      console.error('[Madrassah] Profile loading failed:', error);
      if (!recoveryMode) showLogin(
        error?.message === 'profile_timeout'
          ? "Le profil met trop de temps à charger. Vérifie ta connexion puis réessaie."
          : "Impossible de charger ton profil. Vérifie ta connexion puis réessaie."
      );
    }
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    rememberDevice = remember.checked;
    localStorage.setItem('madinaRememberDevice', String(rememberDevice));
    showError('');
    submit.disabled = true;
    submit.textContent = 'Connexion…';
    const { data, error } = await client.auth.signInWithPassword({
      email: email.value.trim(),
      password: password.value
    });
    submit.disabled = false;
    submit.textContent = 'Se connecter';
    if (error) {
      showError("Connexion impossible : vérifie ton adresse e-mail et ton mot de passe.");
      return;
    }
    password.value = '';
    await showAuthenticated(data.user);
  });

  recoveryForm.addEventListener('submit', async event => {
    event.preventDefault();
    const nextPassword = recoveryForm.querySelector('#madina-new-password').value;
    const confirmation = recoveryForm.querySelector('#madina-confirm-password').value;
    const recoverySubmit = recoveryForm.querySelector('#madina-recovery-submit');
    if (nextPassword.length < 8) {
      showError('Le mot de passe doit contenir au moins 8 caractères.');
      return;
    }
    if (nextPassword !== confirmation) {
      showError('Les deux mots de passe ne correspondent pas.');
      return;
    }
    recoverySubmit.disabled = true;
    recoverySubmit.textContent = 'Enregistrement…';
    const { data, error } = await client.auth.updateUser({ password: nextPassword });
    recoverySubmit.disabled = false;
    recoverySubmit.textContent = 'Enregistrer le nouveau mot de passe';
    if (error) {
      showError("Impossible de modifier le mot de passe. Le lien a peut-être expiré : demande-en un nouveau.");
      return;
    }
    recoveryForm.reset();
    await showAuthenticated(data.user);
  });
  recoveryForm.querySelector('#madina-recovery-cancel').addEventListener('click', async () => {
    await client.auth.signOut();
    hideRecovery();
    onboardingForm.hidden = true;
    showLogin('Tu peux maintenant te connecter.');
  });

  document.addEventListener('submit', async event => {
    if (event.target?.id !== 'madina-menu-recovery') return;
    event.preventDefault();
    const address = event.target.querySelector('#madina-menu-recovery-email').value.trim();
    const status = event.target.querySelector('#madina-menu-recovery-status');
    const button = event.target.querySelector('button[type="submit"]');
    if (!address) return;
    button.disabled = true;
    button.textContent = 'Envoi…';
    status.textContent = '';
    try {
      const { error } = await client.auth.resetPasswordForEmail(address, {
        redirectTo: 'https://adil357.github.io/madrassah-al-madina/'
      });
      status.textContent = error
        ? "Impossible d'envoyer le lien. Vérifie la configuration e-mail Supabase."
        : "Si cette adresse possède un compte, un e-mail de réinitialisation va être envoyé.";
    } catch (error) {
      console.error('[Madrassah] Password reset request failed:', error);
      status.textContent = "Le service ne répond pas. Réessaie dans un instant.";
    } finally {
      button.disabled = false;
      button.textContent = 'Recevoir le lien de réinitialisation';
    }
  });

  screen.querySelector('#madina-forgot').addEventListener('click', async () => {
    const address = email.value.trim();
    if (!address) {
      showError("Saisis d'abord ton adresse e-mail.");
      email.focus();
      return;
    }
    showError('');
    const { error } = await client.auth.resetPasswordForEmail(address, {
      redirectTo: 'https://adil357.github.io/madrassah-al-madina/'
    });
    showError(error ? "Impossible d'envoyer le lien. Vérifie la configuration e-mail Supabase." : "Si cette adresse possède un compte, un e-mail de réinitialisation va être envoyé.");
  });

  const logout = document.getElementById('logout');
  if (logout) {
    const replacement = logout.cloneNode(true);
    logout.replaceWith(replacement);
    replacement.addEventListener('click', async () => {
      await client.auth.signOut();
      showLogin("Tu es déconnecté.");
    });
  }

  let sessionCheckFinished = false;
  const sessionCheckTimeout = setTimeout(() => {
    if (!sessionCheckFinished && !recoveryMode) {
      console.warn('[Madrassah] Supabase session check timed out.');
      showLogin("La vérification de la session prend trop de temps. Tu peux réessayer de te connecter.");
    }
  }, 6000);

  client.auth.getSession().then(({ data, error }) => {
    sessionCheckFinished = true;
    clearTimeout(sessionCheckTimeout);
    if (recoveryMode) {
      showRecovery();
      return;
    }
    if (error || !data.session) showLogin('');
    else showAuthenticated(data.session.user);
  }).catch(error => {
    sessionCheckFinished = true;
    clearTimeout(sessionCheckTimeout);
    console.error('[Madrassah] Session check failed:', error);
    if (!recoveryMode) showLogin("Impossible de vérifier la session. Vérifie ta connexion puis réessaie.");
  });
  client.auth.onAuthStateChange((event, session) => {
    if (event === 'PASSWORD_RECOVERY' && session) {
      showRecovery();
      return;
    }
    if (event === 'SIGNED_OUT') {
      recoveryMode = false;
      hideRecovery();
      showLogin('');
    }
  });
})();