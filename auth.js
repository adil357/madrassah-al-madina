(() => {
  const SUPABASE_URL = 'https://iyrofoduznxebjvweebr.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_FySVZO2CYXh6CTvfbTzzSQ_7SEP7pnS';

  const shell = document.querySelector('.app-shell');
  if (!shell) return;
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
    .app-shell[hidden]{display:none!important}
    .auth-screen{min-height:100vh;display:grid;place-items:center;padding:24px;background:radial-gradient(circle at 20% 10%,#1b5948 0,#0b211c 42%,#071410 100%);font-family:inherit;color:#f7f5ed}
    .auth-card{width:min(100%,440px);padding:34px;background:#102b23;border:1px solid rgba(210,178,92,.35);border-radius:22px;box-shadow:0 24px 80px #0008}
    .auth-brand{display:flex;align-items:center;gap:14px;margin-bottom:26px}
    .auth-mark{width:48px;height:48px;display:grid;place-items:center;border-radius:14px;background:#d3b56c;color:#103f34;font-size:27px}
    .auth-brand b{display:block;font-size:19px}.auth-brand small{color:#d3b56c;letter-spacing:2px}
    .auth-card h1{font-size:25px;margin:0 0 8px}.auth-muted{color:#bdc9c1;margin:0 0 24px}
    .auth-card label{display:block;margin:15px 0 7px;color:#e9e4d7;font-size:14px}
    .auth-card input[type=email],.auth-card input[type=password]{box-sizing:border-box;width:100%;padding:13px 14px;border:1px solid #49675b;border-radius:10px;background:#091b16;color:white;font:inherit;outline:none}
    .auth-card input:focus{border-color:#d3b56c}
    .auth-remember{display:flex!important;align-items:center;gap:9px;margin:16px 0!important;color:#cbd5ce!important}
    .auth-remember input{accent-color:#d3b56c}
    .auth-actions{display:flex;gap:10px;align-items:center;justify-content:space-between;margin-top:18px}
    .auth-submit{width:100%;padding:13px;border:0;border-radius:10px;background:#d3b56c;color:#102b23;font-weight:700;font-size:15px;cursor:pointer}
    .auth-link{border:0;background:none;color:#e4ca85;text-decoration:underline;cursor:pointer;font:inherit;padding:8px 0}
    .auth-error{min-height:20px;margin-top:14px;color:#ffb4a9;font-size:14px}
    .auth-user{color:#d3b56c;font-size:13px;margin-top:14px}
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
  const form = screen.querySelector('#madina-login');
  const email = screen.querySelector('#madina-email');
  const password = screen.querySelector('#madina-password');
  const remember = screen.querySelector('#madina-remember');
  const submit = screen.querySelector('#madina-submit');
  const errorBox = screen.querySelector('#madina-error');
  remember.checked = rememberDevice;

  const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, storage }
  });

  function showError(message) { errorBox.textContent = message || ''; }
  function showLogin(message) {
    shell.hidden = true;
    screen.hidden = false;
    showError(message);
  }
  async function showAuthenticated(user) {
    const { data: profile, error } = await client.from('profiles')
      .select('username, full_name, role')
      .eq('id', user.id)
      .single();

    if (error || !profile) {
      await client.auth.signOut();
      showLogin("Impossible de vérifier ton profil. Contacte l'administration.");
      return;
    }
    if (profile.role !== 'super_admin') {
      await client.auth.signOut();
      showLogin("Ce compte n'a pas l'autorisation Super administrateur.");
      return;
    }

    screen.hidden = true;
    shell.hidden = false;
    const chip = document.querySelector('.user-chip');
    if (chip) chip.innerHTML = '<span>☼</span><b>' + (profile.full_name || 'A').charAt(0).toUpperCase() + '</b>';
    const title = document.querySelector('.welcome .muted');
    if (title) title.textContent = 'Bienvenue, ' + (profile.full_name || profile.username || 'Super administrateur') + ' — Super administrateur.';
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

  screen.querySelector('#madina-forgot').addEventListener('click', async () => {
    const address = email.value.trim();
    if (!address) {
      showError("Saisis d'abord ton adresse e-mail.");
      email.focus();
      return;
    }
    showError('');
    const { error } = await client.auth.resetPasswordForEmail(address, {
      redirectTo: window.location.origin + window.location.pathname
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

  client.auth.getSession().then(({ data, error }) => {
    if (error || !data.session) showLogin('');
    else showAuthenticated(data.session.user);
  });
  client.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_OUT' || !session) showLogin('');
  });
})();