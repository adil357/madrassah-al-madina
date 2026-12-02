const pages={
dashboard:{title:"Tableau de bord",html:`<h2 class="section-title">Bienvenue à la Madrassah</h2><p class="section-sub">Retrouvez ici les informations principales de votre espace.</p><section class="general-prayer prayer-dashboard card" aria-label="Horaires généraux de prière">
<div class="general-prayer-toolbar"><div class="prayer-mosque-select"><label for="prayer-mosque-choice">Afficher les horaires</label><select id="prayer-mosque-choice" class="field"><option value="">Horaires généraux · Saint-Denis</option></select></div><button class="action" id="general-prayer-settings" type="button">⚙ Réglages</button><input id="general-prayer-date" type="hidden"></div>
<div id="general-prayer-settings-panel" class="general-prayer-settings" hidden>
<label for="general-prayer-method">Méthode de calcul</label><select id="general-prayer-method" class="field"><option value="3">Ligue islamique mondiale</option><option value="2">ISNA</option><option value="4">Umm al-Qura (La Mecque)</option><option value="5">Autorité générale égyptienne</option><option value="1">Université des sciences islamiques de Karachi</option></select>
<label for="general-prayer-school">Calcul de l’Assr</label><select id="general-prayer-school" class="field"><option value="0">Standard (Chaféite, Malikite, Hanbalite)</option><option value="1">Hanafite</option></select><button class="primary" id="general-prayer-apply" type="button">Appliquer les réglages</button>
</div>
<div class="general-prayer-heading"><div><span class="prayer-eyebrow">HEURE ACTUELLE · LA RÉUNION</span><div id="general-prayer-clock" class="prayer-clock">--:--:--</div><div id="general-prayer-date-label" class="prayer-date">Chargement…</div></div>
<div class="general-prayer-next"><span>PROCHAINE PRIÈRE</span><b id="general-prayer-next-name">Calcul en cours…</b><strong id="general-prayer-next-time">--:--:--</strong><small id="general-prayer-countdown" class="general-prayer-countdown">Temps restant : --:--:--</small></div></div>
<div id="general-prayer-status" class="general-prayer-status" role="status">Récupération des horaires du jour…</div>
<div class="general-prayer-grid prayer-times-grid" id="general-prayer-grid"><div data-prayer="Fajr"><b>Fadjr</b><strong>--:--:--</strong></div><div data-prayer="Dhuhr"><b>Zohr</b><strong>--:--:--</strong></div><div data-prayer="Asr"><b>Assr</b><strong>--:--:--</strong></div><div data-prayer="Maghrib"><b>Maghrib</b><strong>--:--:--</strong></div><div data-prayer="Isha"><b>Icha</b><strong>--:--:--</strong></div></div>
<p class="general-prayer-footnote">Horaires généraux calculés pour Saint-Denis, La Réunion. Ils sont indépendants des horaires de jama’a de chaque mosquée.</p></section><section class="card update-app-card" aria-labelledby="update-app-title"><h2 id="update-app-title">Mise à jour de l’application</h2><p class="section-sub">Récupère la dernière version de Madrassah Al Madina sans désinstaller l’application.</p><button class="primary" id="dashboard-update-app" type="button">↻ Mettre à jour l’application</button><p id="dashboard-update-status" class="notice" role="status" aria-live="polite">Appuie ici pour rechercher les nouveautés.</p></section><div class="grid"><article class="card"><h3>Mes cours</h3><div class="stat">—</div><p>Les cours et devoirs apparaîtront ici après connexion à la base de données.</p></article><article class="card"><h3>Présences</h3><div class="stat">—</div><p>Suivi des présences et retards.</p></article><article class="card"><h3>Progression Coran</h3><div class="stat">—</div><p>Suivi de la mémorisation et des révisions.</p></article><article class="card wide"><h3>Informations</h3><p class="section-sub">Garde tes coordonnées à jour et retrouve ici l’aide pour ton compte.</p><div id="parent-contact-dashboard" hidden><form id="parent-contact-form" class="grid"><label>Prénom<input class="field" name="first_name" required autocomplete="given-name"></label><label>Nom<input class="field" name="last_name" required autocomplete="family-name"></label><label>Téléphone<input class="field" name="phone" type="tel" required autocomplete="tel"></label><label>Adresse e-mail<input class="field" name="email" type="email" required autocomplete="email"></label><div class="wide"><button class="primary" type="submit">Enregistrer mes coordonnées</button><p id="parent-contact-status" class="notice" role="status">Ces coordonnées seront visibles uniquement par les professeurs des classes de tes enfants et les membres autorisés de l’administration.</p></div></form></div><div class="notice"><b>Mot de passe oublié ?</b><p>Si tu n’arrives plus à te connecter, consulte la procédure d’aide pour retrouver l’accès à ton compte.</p><button class="action" type="button" data-open-password-help>Voir la procédure</button></div></article><article class="card quran-quick-access"><h3>Lire le Coran</h3><p>Ouvre le Coran arabe avec sa traduction française, choisis ta sourate et personnalise l’écriture.</p><button class="primary" type="button" data-open-quran>📖 Voir le Coran</button></article><article class="card"><h3>Accès rapides</h3><div class="list"><div class="list-row">Documents <span class="pill">Ouvrir</span></div><div class="list-row">Messagerie <span class="pill">Ouvrir</span></div></div></article></div>`},
class1:{title:"Classe 1 · Apprendre l’arabe",html:`<h2 class="section-title">Classe 1 — J’apprends les lettres arabes</h2><p class="section-sub">Avance page par page : découvre les lettres, écoute leur nom, puis apprends les voyelles et les signes.</p><section class="class1-learning card"><div class="class1-progress"><span id="class1-page-label">Page 1 sur 8</span><span id="class1-progress-label">Alphabet arabe</span></div><section class="class1-audio-settings card" aria-label="Réglages audio"><h3>🎧 Réglages de lecture</h3><p class="class1-audio-help">Chaque lettre est prononcée lentement, puis une pause de 2 à 3 secondes laisse le temps à l’enfant de répéter.</p><div class="class1-audio-actions"><button type="button" class="primary" id="class1-play-all">▶ Écouter la page</button><button type="button" class="action" id="class1-stop">■ Arrêter</button></div><label>Vitesse <select id="class1-speed" class="field"><option value="0.5" selected>0,5× · Très lent</option><option value="0.65">0,65×</option><option value="0.75">0,75×</option><option value="0.85">0,85×</option><option value="1">1×</option><option value="1.15">1,15×</option></select></label><label>Répéter chaque lettre <select id="class1-repeat" class="field"><option value="1" selected>1 fois</option><option value="2">2 fois</option><option value="3">3 fois</option><option value="4">4 fois</option><option value="5">5 fois</option></select></label><label>Volume (son plus fort ou moins fort) <input id="class1-volume" class="field" type="range" min="0" max="100" value="100"></label><label class="class1-loop-label"><input id="class1-loop" type="checkbox"> Lecture en boucle</label></section><div class="class1-page-tabs" id="class1-page-tabs" aria-label="Pages du cours"></div><article id="class1-lesson" class="class1-lesson" aria-live="polite"></article><div class="class1-navigation"><button type="button" class="action" id="class1-prev" disabled>← Page précédente</button><button type="button" class="primary" id="class1-next">Page suivante →</button></div><p class="notice" id="class1-audio-status" role="status">Appuie sur « Écouter » pour entendre les lettres. La voix dépend des voix arabes installées sur ton appareil.</p></section>`},quran:{title:"Coran virtuel",html:`<h2 class="section-title">Le Coran virtuel</h2><p class="section-sub">Lis le Coran page par page ou parcours les sourates.</p><section class="quran-reader-page">
<div class="quran-mode-tabs" role="tablist" aria-label="Mode de lecture">
<button type="button" class="quran-mode-button active" data-quran-mode="all">📖 Tout le Coran</button>
<button type="button" class="quran-mode-button" data-quran-mode="surah">☾ Sourate</button>
</div>
<div id="quran-all-controls" class="quran-mode-panel"><label>Numéro de page (1 à 604)<input id="quran-page-number" class="field" type="number" min="1" max="604" value="1"></label><div class="quran-reader-pagination"><button id="quran-page-prev" class="action" type="button" disabled>← Page précédente</button><button id="quran-page-open" class="primary" type="button">Ouvrir la page</button><button id="quran-page-next" class="action" type="button">Page suivante →</button></div></div>
<div id="quran-surah-controls" class="quran-mode-panel" hidden><label>Choisir une sourate<select id="quran-surah-select" class="field"><option value="1">Chargement des sourates…</option></select></label><button id="quran-surah-open" class="primary" type="button">Ouvrir la sourate</button></div>

<div class="quran-reader-heading"><div><span class="admin-eyebrow">LECTEUR DU CORAN</span><h3 id="quran-surah-title">Le Saint Coran</h3><p id="quran-surah-meta" class="muted">Choisis un mode de lecture ci-dessus.</p></div><span class="pill" id="quran-location-label">القرآن الكريم</span></div>
<p id="quran-reader-status" class="notice" role="status" hidden></p><div id="quran-verses" class="quran-verses" aria-live="polite"></div>
<div class="quran-reader-pagination"><button id="quran-prev" class="action" type="button" disabled>← Précédent</button><button id="quran-next" class="primary" type="button" disabled>Suivant →</button></div>
<section class="quran-settings-bottom"><h3>🎧 Lecture et réglages du Coran</h3><p class="muted">Retrouve ici les commandes de récitation, la vitesse, la traduction et l’affichage du texte.</p><div class="quran-audio-controls" aria-label="Commandes de récitation">
 <button id="quran-play-audio" class="primary" type="button">▶ Écouter tout</button>
 <button id="quran-play-selection" class="action" type="button">▶ Lire la sélection</button>
 <button id="quran-stop-audio" class="action" type="button">■ Arrêter</button>
 <label>Répéter <select id="quran-repeat-count" class="field"><option value="1">1 fois</option><option value="2">2 fois</option><option value="3">3 fois</option><option value="4">4 fois</option><option value="5">5 fois</option></select></label>
 <label>Vitesse <select id="quran-audio-speed" class="field"><option value="0.5">0,5×</option><option value="0.75">0,75×</option><option value="1" selected>1×</option><option value="1.25">1,25×</option><option value="1.5">1,5×</option></select></label>
 <label class="quran-translation-toggle"><input id="quran-loop-audio" type="checkbox"> Lecture en boucle</label>
 <audio id="quran-audio" preload="none"></audio>
</div><div class="quran-reader-toolbar"><label>Écriture arabe<select id="quran-font-choice" class="field"><option value="'Amiri',serif">Amiri · Naskh classique</option><option value="'Noto Naskh Arabic',serif">Noto Naskh Arabic</option><option value="'Noto Nastaliq Urdu',serif">Nastaliq</option><option value="serif">Police système</option></select></label><label>Taille arabe<input id="quran-font-size" type="range" min="24" max="52" value="36"></label><label class="quran-translation-toggle"><input id="quran-show-translation" type="checkbox" checked> Afficher la traduction française</label></div></section><p class="quran-source">Texte arabe et traduction du sens en français : AlQuran Cloud · Traduction de Muhammad Hamidullah.</p></section>`},duas:{title:"Douas & Kalimas",html:`<h2 class="section-title">Douas &amp; les six Kalimas</h2><p class="section-sub">Lis les invocations, découvre leur sens et apprends les six Kalimas.</p>
<div class="card"><h3>Douas du quotidien</h3><p class="muted">Les invocations sont présentées en arabe, avec une translittération et leur sens en français.</p>
<div class="dua-list">
<details class="card"><summary><b>Avant de manger</b></summary><p class="quran-arabic-verse" dir="rtl" lang="ar">بِسْمِ اللَّهِ</p><p><b>Translittération :</b> Bismillah.</p><p><b>Sens :</b> Au nom d’Allah.</p></details>
<details class="card"><summary><b>Après avoir mangé</b></summary><p class="quran-arabic-verse" dir="rtl" lang="ar">الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ</p><p><b>Translittération :</b> Al-hamdu lillahil-ladhi at'amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah.</p><p><b>Sens :</b> Louange à Allah qui m’a donné cette nourriture et me l’a accordée sans force ni puissance de ma part.</p></details>
<details class="card"><summary><b>Avant de dormir</b></summary><p class="quran-arabic-verse" dir="rtl" lang="ar">بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا</p><p><b>Translittération :</b> Bismika Allahumma amutu wa ahya.</p><p><b>Sens :</b> En Ton nom, ô Allah, je meurs et je vis.</p></details>
<details class="card"><summary><b>Au réveil</b></summary><p class="quran-arabic-verse" dir="rtl" lang="ar">الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ</p><p><b>Translittération :</b> Al-hamdu lillahil-ladhi ahyana ba'da ma amatana wa ilayhin-nushur.</p><p><b>Sens :</b> Louange à Allah qui nous a rendu la vie après nous avoir fait mourir, et c’est vers Lui que se fera le retour.</p></details>
<details class="card"><summary><b>En entrant aux toilettes</b></summary><p class="quran-arabic-verse" dir="rtl" lang="ar">اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ</p><p><b>Translittération :</b> Allahumma inni a'udhu bika minal-khubuthi wal-khaba'ith.</p><p><b>Sens :</b> Ô Allah, je cherche refuge auprès de Toi contre les démons mâles et femelles.</p></details>
<details class="card"><summary><b>En sortant des toilettes</b></summary><p class="quran-arabic-verse" dir="rtl" lang="ar">غُفْرَانَكَ</p><p><b>Translittération :</b> Ghufranak.</p><p><b>Sens :</b> Je Te demande Ton pardon.</p></details>
</div></div>
<div class="card"><h3>Les six Kalimas</h3><p class="muted">Ouvre chaque Kalima pour afficher le texte arabe, sa translittération et son sens général en français.</p>
<div class="dua-list">
<details class="card"><summary><b>1. Kalima Tayyibah</b></summary><p class="quran-arabic-verse" dir="rtl" lang="ar">لَا إِلَٰهَ إِلَّا اللّٰهُ مُحَمَّدٌ رَسُولُ اللّٰهِ</p><p><b>Translittération :</b> La ilaha illallah, Muhammadur rasulullah.</p><p><b>Sens :</b> Il n’y a aucune divinité digne d’adoration en dehors d’Allah ; Muhammad est le Messager d’Allah.</p></details>
<details class="card"><summary><b>2. Kalima Shahadah</b></summary><p class="quran-arabic-verse" dir="rtl" lang="ar">أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ</p><p><b>Translittération :</b> Ash-hadu an la ilaha illallahu wahdahu la sharika lah, wa ash-hadu anna Muhammadan abduhu wa rasuluh.</p><p><b>Sens :</b> J’atteste qu’il n’y a aucune divinité digne d’adoration sauf Allah, Seul et sans associé, et j’atteste que Muhammad est Son serviteur et Messager.</p></details>
<details class="card"><summary><b>3. Kalima Tamjeed</b></summary><p class="quran-arabic-verse" dir="rtl" lang="ar">سُبْحَانَ اللّٰهِ وَالْحَمْدُ لِلّٰهِ وَلَا إِلَٰهَ إِلَّا اللّٰهُ وَاللّٰهُ أَكْبَرُ وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ الْعَلِيِّ الْعَظِيمِ</p><p><b>Translittération :</b> Subhanallah, wal-hamdu lillah, wa la ilaha illallah, wallahu akbar, wa la hawla wa la quwwata illa billahil-'aliyyil-'azim.</p><p><b>Sens :</b> Gloire à Allah, louange à Allah, il n’y a aucune divinité digne d’adoration sauf Allah, Allah est le plus Grand. Il n’y a de force ni de puissance qu’en Allah, le Très-Haut, l’Immense.</p></details>
<details class="card"><summary><b>4. Kalima Tawheed</b></summary><p class="quran-arabic-verse" dir="rtl" lang="ar">لَا إِلَٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ يُحْيِي وَيُمِيتُ وَهُوَ حَيٌّ لَا يَمُوتُ أَبَدًا أَبَدًا ذُو الْجَلَالِ وَالْإِكْرَامِ بِيَدِهِ الْخَيْرُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ</p><p><b>Translittération :</b> La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamd, yuhyi wa yumit, wa huwa hayyun la yamut abadan abada, dhul-jalali wal-ikram, biyadihil-khayr, wa huwa 'ala kulli shay'in qadir.</p><p><b>Sens :</b> Il n’y a aucune divinité digne d’adoration sauf Allah, Seul et sans associé. À Lui la royauté et la louange. Il donne la vie et la mort ; Il est le Vivant qui ne meurt jamais. Il détient la majesté et la générosité, le bien est dans Sa main et Il est capable de toute chose.</p></details>
<details class="card"><summary><b>5. Kalima Astaghfar</b></summary><p class="quran-arabic-verse" dir="rtl" lang="ar">أَسْتَغْفِرُ اللّٰهَ رَبِّي مِنْ كُلِّ ذَنْبٍ أَذْنَبْتُهُ عَمَدًا أَوْ خَطَأً سِرًّا أَوْ عَلَانِيَةً وَأَتُوبُ إِلَيْهِ مِنَ الذَّنْبِ الَّذِي أَعْلَمُ وَمِنَ الذَّنْبِ الَّذِي لَا أَعْلَمُ</p><p><b>Translittération :</b> Astaghfirullaha rabbi min kulli dhanbin adhnabtuhu 'amadan aw khata'an, sirran aw 'alaniyatan, wa atubu ilayhi minadh-dhanbilladhi a'lamu wa minadh-dhanbilladhi la a'lam.</p><p><b>Sens :</b> Je demande pardon à Allah, mon Seigneur, pour tous mes péchés, commis volontairement ou par erreur, en secret ou en public, et je me repens auprès de Lui de ce que je connais et de ce que je ne connais pas.</p></details>
<details class="card"><summary><b>6. Kalima Radde Kufr</b></summary><p class="quran-arabic-verse" dir="rtl" lang="ar">اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ أَنْ أُشْرِكَ بِكَ شَيْئًا وَأَنَا أَعْلَمُ بِهِ وَأَسْتَغْفِرُكَ لِمَا لَا أَعْلَمُ بِهِ تُبْتُ عَنْهُ وَتَبَرَّأْتُ مِنَ الْكُفْرِ وَالشِّرْكِ وَالْكِذْبِ وَالْغِيبَةِ وَالْبِدْعَةِ وَالنَّمِيمَةِ وَالْفَوَاحِشِ وَالْبُهْتَانِ وَالْمَعَاصِي كُلِّهَا وَأَسْلَمْتُ وَأَقُولُ لَا إِلَٰهَ إِلَّا اللّٰهُ مُحَمَّدٌ رَسُولُ اللّٰهِ</p><p><b>Translittération :</b> Allahumma inni a'udhu bika min an ushrika bika shay'an wa ana a'lamu bih, wa astaghfiruka lima la a'lamu bih, tubtu 'anhu wa tabarra'tu minal-kufri wash-shirki wal-kidhbi wal-ghibati wal-bid'ati wan-namimati wal-fawahishi wal-buhtani wal-ma'asi kulliha, wa aslamtu wa aqulu la ilaha illallah Muhammadur rasulullah.</p><p><b>Sens :</b> Ô Allah, je cherche refuge auprès de Toi contre le fait de T’associer quelque chose consciemment et je Te demande pardon pour ce que j’ignore. Je me repens et me désavoue de la mécréance, de l’association, du mensonge, de la médisance, de l’innovation blâmable, de la calomnie et des péchés. Je me soumets à Toi et j’atteste qu’il n’y a aucune divinité digne d’adoration sauf Allah et que Muhammad est le Messager d’Allah.</p></details>
</div><p class="section-sub">Remarque : les formulations et translittérations des six Kalimas peuvent varier selon les traditions d’apprentissage. Fais vérifier la récitation par ton professeur.</p></div>`},
islamicAssistant:{title:"Assistant islamique IA",html:`<h2 class="section-title">Assistant islamique IA</h2><p class="section-sub">Pose tes questions sur le Coran, les hadiths, la prière, les ablutions, les douas et l’apprentissage de l’islam.</p><section class="islamic-assistant card"><div class="islamic-assistant-intro"><div class="islamic-assistant-mark">☾</div><div><h3>السلام عليكم ورحمة الله</h3><p>Un assistant d’apprentissage prudent, en français et en arabe, qui recherche des références et les affiche quand elles sont disponibles.</p></div></div><div class="islamic-chat-suggestions" aria-label="Questions proposées"><button type="button" class="action" data-islamic-prompt="Comment faire correctement les ablutions (woudou) ?">Les ablutions</button><button type="button" class="action" data-islamic-prompt="Quels sont les piliers de l’islam ? Explique-les simplement.">Les piliers de l’islam</button><button type="button" class="action" data-islamic-prompt="Explique-moi la sourate Al-Fatiha avec des références fiables.">Sourate Al-Fatiha</button><button type="button" class="action" data-islamic-prompt="Quelles sont les invocations authentiques du matin ? Donne les références vérifiables.">Douas du matin</button></div><div id="islamic-chat-messages" class="islamic-chat-messages" role="log" aria-live="polite"><article class="islamic-chat-message assistant"><b>Assistant islamique</b><p>Wa alaykoum salam ! Comment puis-je t’aider dans ton apprentissage aujourd’hui ?</p></article></div><p id="islamic-chat-status" class="islamic-chat-status" role="status">Pour une fatwa ou une situation personnelle, demande aussi conseil à un imam ou à un enseignant qualifié.</p><form id="islamic-chat-form" class="islamic-chat-form"><label class="sr-only" for="islamic-chat-input">Ta question</label><textarea id="islamic-chat-input" class="field" rows="2" maxlength="1800" required placeholder="Écris ta question en français ou en arabe…"></textarea><button type="submit" class="primary" id="islamic-chat-send">Envoyer</button></form><div class="islamic-chat-privacy">N’écris pas de mot de passe ni d’informations personnelles. L’historique de cette conversation reste dans cette page et n’est pas enregistré dans ton compte.</div></section>`},
courses:{title:"Cours & devoirs",html:`<h2 class="section-title">Cours &amp; devoirs</h2><p class="section-sub">Les leçons publiées par tes enseignants.</p><div id="student-lessons-list"><div class="empty">Chargement des leçons…</div></div>`},
timetable:{title:"Emploi du temps",html:`<h2 class="section-title">Emploi du temps</h2><p class="section-sub">Planning hebdomadaire des classes.</p><div class="empty">L'emploi du temps apparaîtra ici après configuration des classes, salles et horaires.</div>`},
attendance:{title:"Présences & retards",html:`<h2 class="section-title">Suivi scolaire</h2><p class="section-sub">Notes, présences, absences, retards et sanctions.</p><div id="student-records-list"><div class="empty">Chargement du suivi scolaire…</div></div>`},
messages:{title:"Messagerie",html:`<h2 class="section-title">Messagerie</h2><p class="section-sub">Échanges privés entre les membres autorisés de la madrassah.</p><section id="madina-messaging" class="messaging-layout"><aside class="card messaging-folders"><button type="button" class="primary messaging-new-button" onclick="document.getElementById('message-recipient').focus()">✎ Nouveau message</button><div class="messaging-folder active">▣ &nbsp; Boîte de réception</div><div class="messaging-folder">➤ &nbsp; Conversations</div><div class="messaging-folder">▤ &nbsp; Archives</div><div class="messaging-folder">▱ &nbsp; Corbeille</div><hr><h3>Nouvelle conversation</h3><form id="message-new-form"><label for="message-recipient">Destinataire</label><select class="field" id="message-recipient" required><option value="">Chargement des contacts…</option></select><button class="primary" type="submit">Démarrer</button></form></aside><aside class="card messaging-list-panel"><div class="messaging-list-heading"><h3>Messages</h3><button type="button" class="action" id="message-refresh" aria-label="Actualiser">↻</button></div><div id="message-conversation-list" class="message-conversation-list"><p class="muted">Chargement…</p></div></aside><section class="card messaging-main"><div class="messaging-thread-toolbar"><div id="message-status" class="muted" role="status">Choisis une conversation ou démarres-en une nouvelle.</div><span class="messaging-secure-label">● Messagerie privée</span></div><div id="message-thread" class="message-thread"><p class="muted">Tes messages apparaîtront ici.</p></div><form id="message-send-form" class="message-send-form" hidden><textarea id="message-body" class="field" rows="2" maxlength="5000" placeholder="Écris ton message…" required></textarea><button class="primary" type="submit">Envoyer</button></form></section></section>`},
documents:{title:"Documents",html:`<h2 class="section-title">Documents</h2><p class="section-sub">Fichiers utiles et ressources pédagogiques.</p><div class="empty">Les documents téléchargeables seront classés par catégorie et accessibles selon les autorisations.</div>`},
enrollment:{title:"Inscriptions",html:`<h2 class="section-title">Espace inscriptions</h2><p class="section-sub">Préparer la rentrée à la Madrassah Al Madina.</p><div class="card"><h3>Première inscription</h3><p>La première inscription se fait directement sur place à la madrassah.</p><div class="list"><div class="list-row">Date de rentrée <span class="pill">À renseigner</span></div><div class="list-row">Documents à fournir <span class="pill">À ajouter</span></div><div class="list-row">Horaires d'accueil <span class="pill">À renseigner</span></div></div></div>`},
'prayer-times':{title:"Horaires de prière",html:`<h2 class="section-title">Horaires de prière</h2><p class="section-sub">Horaires généraux calculés automatiquement pour Saint-Denis, La Réunion. Ils sont distincts des horaires de jama’a des mosquées.</p><section class="general-prayer card"><div class="general-prayer-toolbar"><button class="action" id="general-prayer-settings" type="button">⚙ Réglages</button><label class="general-date-label">📅 Date <input id="general-prayer-date" class="field" type="date"></label></div><div id="general-prayer-settings-panel" class="general-prayer-settings" hidden><label for="general-prayer-method">Méthode de calcul</label><select id="general-prayer-method" class="field"><option value="3">Ligue islamique mondiale</option><option value="2">ISNA</option><option value="4">Umm al-Qura (La Mecque)</option><option value="5">Autorité générale égyptienne</option><option value="1">Université des sciences islamiques de Karachi</option></select><label for="general-prayer-school">Calcul de l’Assr</label><select id="general-prayer-school" class="field"><option value="0">Standard (Chaféite, Malikite, Hanbalite)</option><option value="1">Hanafite</option></select><button class="primary" id="general-prayer-apply" type="button">Appliquer les réglages</button></div><div class="general-prayer-heading"><div><span class="prayer-eyebrow">SAINT-DENIS · LA RÉUNION</span><div id="general-prayer-clock" class="prayer-clock">--:--:--</div><div id="general-prayer-date-label" class="prayer-date">Chargement…</div></div><div class="general-prayer-next"><span>PROCHAINE PRIÈRE</span><b id="general-prayer-next-name">Calcul en cours…</b><strong id="general-prayer-next-time">--:--:--</strong></div></div><div id="general-prayer-status" class="general-prayer-status" role="status">Récupération des horaires du jour…</div><div class="general-prayer-grid" id="general-prayer-grid"><div data-prayer="Fajr"><b>Subh Saadiq (Fadjr)</b><strong>--:--:--</strong></div><div data-prayer="Dhuhr"><b>Zohr</b><strong>--:--:--</strong></div><div data-prayer="Asr"><b>Assr</b><strong>--:--:--</strong></div><div data-prayer="Maghrib"><b>Maghrib</b><strong>--:--:--</strong></div><div data-prayer="Isha"><b>Icha</b><strong>--:--:--</strong></div></div><h3 class="general-sun-title">Soleil</h3><div class="general-sun-grid"><div data-sun="Sunrise"><b>Lever</b><strong>--:--:--</strong></div><div data-sun="SolarNoon"><b>Zawal</b><strong>--:--:--</strong></div><div data-sun="Sunset"><b>Coucher</b><strong>--:--:--</strong></div></div><p class="general-prayer-footnote">Horaires calculés automatiquement et actualisés selon la date choisie. Les résultats peuvent varier selon la méthode de calcul sélectionnée.</p></section>`,},qibla:{title:"Direction de la Qibla",html:`<h2 class="section-title">Direction de la Qibla</h2><p class="section-sub">Trouvez la direction de la Kaaba à La Mecque depuis votre position.</p><section class="qibla-card card"><div class="qibla-compass-wrap"><div class="qibla-compass" id="qibla-compass"><span class="qibla-north">N</span><span class="qibla-east">E</span><span class="qibla-south">S</span><span class="qibla-west">O</span><div class="qibla-needle" id="qibla-needle"><span>▲</span></div><div class="qibla-center">🕋</div></div></div><div class="qibla-info"><span class="qibla-kicker">DIRECTION DE LA MECQUE</span><strong id="qibla-bearing">--°</strong><p id="qibla-direction-status" role="status">Appuyez sur le bouton pour déterminer votre position.</p><button class="primary" id="qibla-locate" type="button">Détecter ma position</button><button class="action" id="qibla-calibrate" type="button" hidden>Activer la boussole</button><p class="qibla-help">Pour utiliser la boussole, autorisez la localisation et, si votre téléphone le demande, l’accès aux capteurs de mouvement. Tenez votre téléphone à plat et éloignez-le des objets métalliques.</p></div></section>`},mosques:{title:"Mosquées de La Réunion",html:'<h2 class="section-title">Mosquées de La Réunion</h2><p class="section-sub">Choisis une région, puis une commune pour découvrir les mosquées et leurs informations.</p><div id="mosque-directory"></div>'},
"password-help":{title:"En cas d’oubli de mot de passe",html:`<h2 class="section-title">En cas d’oubli de mot de passe</h2><p class="section-sub">Tous les membres peuvent demander un lien sécurisé pour choisir un nouveau mot de passe.</p><div class="card"><form id="madina-menu-recovery"><label for="madina-menu-recovery-email">Adresse e-mail du compte</label><input id="madina-menu-recovery-email" class="field" type="email" autocomplete="email" required placeholder="nom@exemple.com"><button class="primary" type="submit">Recevoir le lien de réinitialisation</button><p id="madina-menu-recovery-status" class="notice" role="status">Un lien sera envoyé à l’adresse associée au compte.</p></form></div>`},
teachers:{title:"Informations sur les professeurs",html:`<h2 class="section-title">Informations sur les professeurs</h2><p class="section-sub">Retrouve ici les coordonnées professionnelles communiquées par l’équipe pédagogique.</p><div class="card"><div class="empty">Les fiches des professeurs (nom, prénom, e-mail et téléphone) seront affichées ici dès qu’elles auront été renseignées et validées par la madrassah.</div><p class="section-sub">Seules les coordonnées autorisées à être diffusées seront publiées.</p></div>`},
install:{title:"Installer l'application",html:`<h2 class="section-title">Installer Madrassah Al Madina</h2><p class="section-sub">Ajoute l'application à ton écran d'accueil pour l'ouvrir comme une vraie application.</p><div class="card install-card"><div class="install-brand"><div class="install-logo">م</div><div><h3>Madrassah Al Madina</h3><p>Application éducative et islamique</p></div></div><p id="install-status" class="notice">Vérification des possibilités d'installation…</p><button class="primary" id="install-app-button" type="button" hidden>Installer</button><div class="install-instructions"><h3>Sur iPhone / iPad</h3><ol><li>Ouvre ce site dans Safari.</li><li>Appuie sur le bouton Partager.</li><li>Choisis « Sur l'écran d'accueil » puis « Ajouter ».</li></ol><h3>Sur Android</h3><ol><li>Ouvre ce site dans Chrome.</li><li>Ouvre le menu ⋮.</li><li>Choisis « Installer l'application » ou « Ajouter à l'écran d'accueil ».</li></ol><h3>Sur ordinateur</h3><p>Dans Chrome ou Edge, utilise l'icône d'installation près de la barre d'adresse ou le menu du navigateur.</p></div></div>`},
settings:{title:"Paramètres",html:`<h2 class="section-title">Paramètres</h2><p class="section-sub">Préférences de l'interface.</p><div class="card"><h3>Langue</h3><p>Français par défaut. Les interfaces arabe (RTL) et anglais seront ajoutées progressivement.</p><div class="toolbar"><button class="action" data-lang="Français">Français</button><button class="action" data-lang="العربية">العربية</button><button class="action" data-lang="English">English</button></div></div>`}
,
ramadan:{title:"Mode Ramadan",html:`<section class="ramadan-hero card"><span class="ramadan-kicker">رمضان كريم</span><h2>Mode Ramadan</h2><p>Prépare ton jeûne, suis les horaires et avance dans ta lecture du Coran.</p><div class="ramadan-date" id="ramadan-hijri-date">Chargement de la date hégirienne…</div></section><div class="grid ramadan-grid"><article class="card"><span class="ramadan-label">PROCHAIN MAGHRIB</span><div class="ramadan-countdown" id="ramadan-iftar-countdown">--:--:--</div><p id="ramadan-maghrib-time">Récupération de l’horaire…</p></article><article class="card"><span class="ramadan-label">FIN DU SOUHOUR · FAJR</span><div class="ramadan-countdown" id="ramadan-fajr-time">--:--</div><p>Horaire calculé pour Saint-Denis, La Réunion.</p></article><article class="card"><span class="ramadan-label">JOURS DE JEÛNE SUIVIS</span><div class="ramadan-countdown" id="ramadan-days-count">0</div><p>Ton suivi reste enregistré sur cet appareil.</p><button class="action" id="ramadan-fast-toggle" type="button">＋ Marquer aujourd’hui comme jeûné</button></article></div><div class="grid"><article class="card"><h3>Mon objectif Coran</h3><p>Note le nombre de pages lues aujourd’hui.</p><label for="ramadan-quran-pages">Pages lues aujourd’hui</label><input class="field" id="ramadan-quran-pages" type="number" min="0" max="604" value="0"><p id="ramadan-quran-progress" class="notice">Objectif : 20 pages par jour.</p></article><article class="card"><h3>Invocation du matin après Fajr</h3><p class="ramadan-arabic" lang="ar" dir="rtl">اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ</p><p>Ô Allah, c’est par Toi que nous entrons dans le matin, par Toi que nous entrons dans le soir, par Toi que nous vivons et mourons, et vers Toi est la résurrection.</p><small class="muted">Invocation rapportée dans les recueils de Sunan (notamment Abou Dawoud et At-Tirmidhi).</small></article><article class="card"><h3>Doua de rupture du jeûne</h3><p class="ramadan-arabic" lang="ar" dir="rtl">اللَّهُمَّ إِنِّي لَكَ صُمْتُ وَبِكَ آمَنْتُ وَعَلَيْكَ تَوَكَّلْتُ وَعَلَى رِزْقِكَ أَفْطَرْتُ</p><p>Ô Allah, c’est pour Toi que j’ai jeûné, en Toi que j’ai cru, en Toi que j’ai placé ma confiance et avec Ta subsistance que je romps mon jeûne.</p><small class="muted">Formule connue dans les recueils de douas ; les formulations et leur degré d’authenticité sont discutés par les savants.</small></article></div><div class="grid ramadan-grid"><article class="card"><h3>Calendrier des 30 jours</h3><p id="ramadan-calendar-status">Chargement des horaires de Ramadan pour Saint-Denis…</p><div class="ramadan-calendar-wrap"><table class="ramadan-calendar"><thead><tr><th>Jour</th><th>Date</th><th>Fadjr</th><th>Maghrib</th></tr></thead><tbody id="ramadan-calendar-body"><tr><td colspan="4">Préparation du calendrier…</td></tr></tbody></table></div><p id="ramadan-day-label" class="notice">Jour de Ramadan : calcul en cours…</p></article><article class="card"><h3>Mon objectif : un Coran complet</h3><p>Un juz par jour pendant 30 jours. Coche les parties terminées.</p><div class="ramadan-juz-progress"><strong id="ramadan-juz-count">0 / 30 juz</strong><div class="ramadan-progress-track"><span id="ramadan-juz-bar"></span></div></div><div class="ramadan-juz-grid" id="ramadan-juz-grid"></div></article></div><div class="grid"><article class="card"><h3>Défi du Ramadan</h3><p>Chaque jour, valide ton défi et garde ta série de jours consécutifs.</p><label><input type="checkbox" id="ramadan-daily-challenge"> J’ai accompli mon défi du jour</label><p id="ramadan-streak" class="notice">Série : 0 jour</p><div id="ramadan-badges" class="ramadan-badges" aria-live="polite"></div><button class="action" type="button" data-open-quiz-ramadan>Faire un quiz Ramadan</button></article><article class="card"><h3>Les dix dernières nuits</h3><p>À partir de la 21e nuit, redouble d’efforts dans l’adoration et recherche Laylat al-Qadr parmi les nuits impaires, selon les enseignements authentiques.</p><p><b>À retenir :</b> 21, 23, 25, 27 et 29e nuits ; le calendrier réel dépend de l’observation du croissant.</p></article><article class="card"><h3>Programme et annonces de la madrassah</h3><p>Les horaires aménagés, cours, iftars et soirées spéciales seront affichés ici dès publication par l’administration.</p><div id="ramadan-activity-list"><p class="notice">Aucune annonce Ramadan publiée pour le moment.</p></div></article><article class="card"><h3>Rappel des dix dernières nuits</h3><p>Prépare-toi à intensifier les prières, les invocations et la lecture du Coran pendant les dix dernières nuits. La nuit du Destin est recherchée parmi les nuits impaires de cette période ; sa date exacte n’est pas fixée à l’avance.</p><p><b>Invocation rapportée :</b> اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي</p><p>Ô Allah, Tu es Pardonneur et Tu aimes le pardon, alors pardonne-moi.</p><small class="muted">Rapportée dans At-Tirmidhi, d’après Aïcha رضي الله عنها.</small></article><article class="card"><h3>Zakât al-Fitr</h3><p>Rappel : elle est due à la fin de Ramadan selon les conditions et modalités reconnues par ton école et ta communauté. Demande à ton imam le montant local et le moment exact de versement.</p></article></div><div class="notice" id="ramadan-prayer-status">Les horaires sont calculés pour Saint-Denis avec la méthode sélectionnée dans les réglages de prière. Vérifie toujours les horaires retenus par ta mosquée, notamment pour le jeûne et les Tarawih.</div>`},
tasbih:{title:"Tasbih",html:`<section class="card tasbih-card"><span class="ramadan-kicker">سُبْحَانَ اللّٰهِ</span><h2>Compteur de dhikr</h2><p>Choisis ton dhikr, puis touche le grand bouton pour compter.</p><label for="tasbih-dhikr">Dhikr</label><select class="field" id="tasbih-dhikr"><option>SubhanAllah</option><option>Alhamdulillah</option><option>Allahu Akbar</option><option>Astaghfirullah</option><option>Salat 'ala Nabi ﷺ</option></select><div class="tasbih-count" id="tasbih-count">0</div><p id="tasbih-target-label">Objectif : 33</p><div class="tasbih-targets"><button class="action" data-tasbih-target="33">33</button><button class="action" data-tasbih-target="99">99</button><label>Personnalisé<input class="field" id="tasbih-custom-target" type="number" min="1" max="10000" value="33"></label></div><button class="primary tasbih-tap" id="tasbih-increment" type="button" aria-label="Ajouter un dhikr">📿 Compter</button><div class="toolbar"><button class="action" id="tasbih-undo" type="button">↶ Annuler</button><button class="action" id="tasbih-reset" type="button">Réinitialiser</button></div><p class="notice" id="tasbih-status" aria-live="polite">Ton compteur est sauvegardé sur cet appareil.</p><label class="tasbih-vibration"><input type="checkbox" id="tasbih-vibration" checked> Vibration à chaque pression (si disponible)</label></section>`},
stories:{title:"Histoires des prophètes",html:`<section class="stories-hero card"><span class="ramadan-kicker">قَصَصُ الْأَنْبِيَاءِ</span><h2>Histoires des prophètes et des grandes figures de l’islam</h2><p>15 petites histoires et 79 grands récits à lire dans une fenêtre dédiée, avec leurs références coraniques ou leurs sources de hadith.</p><p>Les récits développent plusieurs épisodes des prophètes nommés dans le Coran et présentent aussi quelques grandes figures et récits de l’histoire islamique. Le Coran nomme 25 prophètes : cette collection ne prétend donc pas présenter 79 prophètes différents.</p><p>Priorité au Coran et aux hadiths authentiques. Les détails non établis ne sont pas ajoutés comme des faits ; les prophètes ne sont jamais représentés par des portraits.</p></section><div class="stories-toolbar"><button class="action active" data-story-filter="short">15 petites histoires</button><button class="action" data-story-filter="long">Collection des grandes histoires</button></div><div id="short-stories-list" class="grid stories-grid"></div><div id="long-stories-list" class="grid stories-grid" hidden></div><p class="notice" id="long-stories-note">Les 79 récits sont rédigés en plusieurs paragraphes et accompagnés de références. Ils racontent plusieurs épisodes des prophètes et certaines figures ou scènes coraniques. Les sources ne permettent pas d’affirmer qu’il s’agit de 79 prophètes différents : seuls 25 prophètes sont nommés dans le Coran. Les récits issus de traditions ou de biographies sont signalés par leurs références et doivent être distingués des passages coraniques.</p><div id="story-reader-modal" class="story-modal" hidden role="dialog" aria-modal="true" aria-labelledby="story-reader-title"><div class="story-modal-panel"><button type="button" class="action story-close" id="story-reader-close">✕ Fermer</button><div id="story-reader-content"></div><div class="toolbar"><button type="button" class="primary" id="story-download">⬇ Télécharger l’histoire</button><button type="button" class="action" id="story-print">Imprimer / PDF</button></div></div></div>`}};

let madinaInstallPrompt=null;
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();madinaInstallPrompt=event;});
window.addEventListener('appinstalled',()=>{madinaInstallPrompt=null;const status=document.getElementById('install-status');if(status)status.textContent='Madrassah Al Madina est installée sur cet appareil.';});
function wireInstallPage(){
 const status=document.getElementById('install-status'),button=document.getElementById('install-app-button');if(!status||!button)return;
 const standalone=window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;
 if(standalone){status.textContent='L’application est déjà installée sur cet appareil.';return;}
 if(madinaInstallPrompt){status.textContent='Ton appareil permet l’installation directe.';button.hidden=false;}
 else if(/iPhone|iPad|iPod/i.test(navigator.userAgent)){status.textContent='Sur iPhone, suis les étapes Safari indiquées ci-dessous.';}
 else{status.textContent='Si ton navigateur est compatible, l’option Installer apparaîtra dans son menu. Tu peux aussi suivre les instructions ci-dessous.';}
 button.onclick=async()=>{if(!madinaInstallPrompt){status.textContent='Ouvre le menu de ton navigateur pour installer l’application.';return;}button.disabled=true;try{await madinaInstallPrompt.prompt();const choice=await madinaInstallPrompt.userChoice;status.textContent=choice?.outcome==='accepted'?'Installation acceptée.':'Installation non effectuée.';madinaInstallPrompt=null;button.hidden=true;}catch(error){status.textContent='Installation indisponible pour le moment.';}finally{button.disabled=false;}};
}

const content=document.getElementById('page-content');
const class1Lessons=[
 {title:'Les lettres arabes',intro:'Il y a 28 lettres dans l’alphabet arabe. Lis de droite à gauche et écoute le nom de chaque lettre.',items:[['ا','Alif','أَلِف'],['ب','Ba','بَاء'],['ت','Ta','تَاء'],['ث','Tha','ثَاء'],['ج','Jim','جِيم'],['ح','Ha (ح)','حَاء'],['خ','Kha','خَاء'],['د','Dal','دَال'],['ذ','Dhal','ذَال'],['ر','Ra','رَاء'],['ز','Zay','زَاي'],['س','Sin','سِين'],['ش','Shin','شِين'],['ص','Sad','صَاد'],['ض','Dad','ضَاد'],['ط','Ta (ط)','طَاء'],['ظ','Dha','ظَاء'],['ع','Ayn','عَيْن'],['غ','Ghayn','غَيْن'],['ف','Fa','فَاء'],['ق','Qaf','قَاف'],['ك','Kaf','كَاف'],['ل','Lam','لَام'],['م','Mim','مِيم'],['ن','Nun','نُون'],['ه','Ha (ه)','هَاء'],['و','Waw','وَاو'],['ي','Ya','يَاء']]},
 {title:'La fatha — zabar َ',intro:'La fatha (zabar) se place au-dessus de la lettre. Elle donne un petit son « a ». Répète chaque syllabe.',items:[['بَ','Ba','بَ'],['تَ','Ta','تَ'],['ثَ','Tha','ثَ'],['جَ','Ja','جَ'],['سَ','Sa','سَ'],['مَ','Ma','مَ'],['نَ','Na','نَ'],['كَ','Ka','كَ'],['لَ','La','لَ'],['رَ','Ra','رَ']]},
 {title:'La kasra — zer ِ',intro:'La kasra (zer) se place sous la lettre. Elle donne un petit son « i ».',items:[['بِ','Bi','بِ'],['تِ','Ti','تِ'],['ثِ','Thi','ثِ'],['جِ','Ji','جِ'],['سِ','Si','سِ'],['مِ','Mi','مِ'],['نِ','Ni','نِ'],['كِ','Ki','كِ'],['لِ','Li','لِ'],['رِ','Ri','رِ']]},
 {title:'La damma — pesh ُ',intro:'La damma (pesh) se place au-dessus de la lettre. Elle donne un petit son « ou ».',items:[['بُ','Bou','بُ'],['تُ','Tou','تُ'],['ثُ','Thou','ثُ'],['جُ','Jou','جُ'],['سُ','Sou','سُ'],['مُ','Mou','مُ'],['نُ','Nou','نُ'],['كُ','Kou','كُ'],['لُ','Lou','لُ'],['رُ','Rou','رُ']]},
 {title:'Les tanwin — sons an, in, oun',intro:'Les tanwin donnent un son « n » à la fin : an, in, oun. Pour bien entendre les sons, écoute les syllabes complètes : ban, bin, boun ; tan, tin, toun ; man, min, moun.',items:[['بً','Ban','بَنْ'],['بٍ','Bin','بِنْ'],['بٌ','Boun','بُنْ'],['تً','Tan','تَنْ'],['تٍ','Tin','تِنْ'],['تٌ','Toun','تُنْ'],['مً','Man','مَنْ'],['مٍ','Min','مِنْ'],['مٌ','Moun','مُنْ']]},
 {title:'Le soukoun — ْ',intro:'Le soukoun indique que la lettre n’a pas de voyelle après elle. On l’associe souvent à la syllabe précédente.',items:[['أَبْ','Ab','أَبْ'],['أَتْ','At','أَتْ'],['أَمْ','Am','أَمْ'],['بِنْ','Bin','بِنْ'],['مِنْ','Min','مِنْ'],['هَلْ','Hal','هَلْ']]},
 {title:'La shadda — ّ',intro:'La shadda indique que la consonne est doublée et prononcée avec insistance.',items:[['بَّ','Bba','بَّ'],['تَّ','Tta','تَّ'],['مَّ','Mma','مَّ'],['نَّ','Nna','نَّ'],['رَّ','Rra','رَّ'],['سَّ','Ssa','سَّ']]},
 {title:'Révision : je lis les syllabes',intro:'Mélange les trois voyelles courtes. Écoute puis essaie de lire sans aide.',items:[['بَ بِ بُ','Ba · Bi · Bou','بَ بِ بُ'],['تَ تِ تُ','Ta · Ti · Tou','تَ تِ تُ'],['مَ مِ مُ','Ma · Mi · Mou','مَ مِ مُ'],['نَ نِ نُ','Na · Ni · Nou','نَ نِ نُ'],['سَ سِ سُ','Sa · Si · Sou','سَ سِ سُ'],['لَ لِ لُ','La · Li · Lou','لَ لِ لُ']]}
];
function wireClass1(){
 const root=document.querySelector('.class1-learning');if(!root||root.dataset.ready==='1')return;root.dataset.ready='1';
 const lesson=root.querySelector('#class1-lesson'),tabs=root.querySelector('#class1-page-tabs'),prev=root.querySelector('#class1-prev'),next=root.querySelector('#class1-next'),pageLabel=root.querySelector('#class1-page-label'),progress=root.querySelector('#class1-progress-label'),status=root.querySelector('#class1-audio-status'),playAll=root.querySelector('#class1-play-all'),stop=root.querySelector('#class1-stop'),speed=root.querySelector('#class1-speed'),repeat=root.querySelector('#class1-repeat'),volume=root.querySelector('#class1-volume'),loop=root.querySelector('#class1-loop');
 let current=0,stopped=false,playing=false,activeSpeechResolve=null,playToken=0;
 const canSpeak='speechSynthesis'in window&&'SpeechSynthesisUtterance'in window;
 const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
 function speechFor(item){const label=String(item?.[1]||'');const phonetic={Bin:'bine',Min:'mine',Tin:'tine',Ban:'banne',Man:'manne',Tan:'tanne',Boun:'boune',Moun:'moune',Toun:'toune'};if(phonetic[label])return{text:phonetic[label],lang:'fr-FR',display:label};const voices=window.speechSynthesis.getVoices?.()||[];const arabic=voices.find(v=>/^ar([-_]|$)/i.test(v.lang));if(arabic)return{text:item?.[2]||label,lang:arabic.lang,voice:arabic,display:label};return{text:label,lang:'fr-FR',display:label};}
 function speakOnce(item,token){return new Promise(resolve=>{if(!canSpeak){status.textContent='Audio indisponible : utilise un navigateur compatible avec la lecture vocale.';resolve();return;}const say=speechFor(item);let finished=false;const finish=()=>{if(finished)return;finished=true;if(activeSpeechResolve===finish)activeSpeechResolve=null;resolve();};activeSpeechResolve=finish;const u=new SpeechSynthesisUtterance(say.text);u.lang=say.lang;if(say.voice)u.voice=say.voice;u.rate=Number(speed.value)||0.5;u.volume=(Number(volume.value)||0)/100;u.pitch=1;u.onstart=()=>{if(token===playToken)status.textContent='Écoute : '+say.display+' — répète après la voix';};u.onend=finish;u.onerror=()=>{if(token===playToken)status.textContent='La voix ne peut pas prononcer ce son sur cet appareil.';finish();};window.speechSynthesis.speak(u);});}
 function stopAudio(){playToken++;stopped=true;playing=false;if(canSpeak)window.speechSynthesis.cancel();activeSpeechResolve?.();activeSpeechResolve=null;playAll.disabled=false;status.textContent='Lecture arrêtée.';}
 async function speak(item){if(!canSpeak){status.textContent='La lecture audio n’est pas disponible dans ce navigateur.';return;}stopAudio();stopped=false;playing=true;const token=playToken;try{for(let r=0;r<(Number(repeat.value)||1)&&!stopped&&token===playToken;r++){await speakOnce(item,token);if(stopped||token!==playToken)return;if(r+1<(Number(repeat.value)||1))await delay(400);}if(!stopped&&token===playToken)await delay(2400);}finally{if(token===playToken){playing=false;status.textContent='À toi de répéter le son !';}}}
 async function playBinMinTin(){if(playing)return;stopAudio();stopped=false;playing=true;const token=playToken;const items=[class1Lessons[4].items[1],class1Lessons[4].items[7],class1Lessons[4].items[4]];try{for(const item of items){if(stopped||token!==playToken)return;await speakOnce(item,token);if(stopped||token!==playToken)return;await delay(2400);}}finally{if(token===playToken){playing=false;status.textContent='Test terminé : Bin, Min, Tin. À toi de répéter.';}}}
 async function playPage(){if(playing)return;stopAudio();stopped=false;playing=true;const token=playToken;const data=class1Lessons[current];playAll.disabled=true;try{do{for(const item of data.items){if(stopped||token!==playToken)return;for(let r=0;r<(Number(repeat.value)||1);r++){if(stopped||token!==playToken)return;await speakOnce(item,token);if(stopped||token!==playToken)return;await delay(2400);if(stopped||token!==playToken)return;}}}while(loop.checked&&!stopped&&token===playToken);}finally{if(token===playToken){playing=false;playAll.disabled=false;if(!stopped)status.textContent='Page terminée. À toi de répéter !';}}}
  function render(){const data=class1Lessons[current];pageLabel.textContent='Page '+(current+1)+' sur '+class1Lessons.length;progress.textContent=data.title;prev.disabled=current===0;next.disabled=current===class1Lessons.length-1;next.textContent=current===class1Lessons.length-1?'Dernière page':'Page suivante →';tabs.querySelectorAll('button').forEach((b,i)=>{b.classList.toggle('selected',i===current);b.setAttribute('aria-current',i===current?'page':'false');});lesson.innerHTML='<h3>'+data.title+'</h3><p class="class1-intro">'+data.intro+'</p>'+(current===4?'<section class="class1-pronunciation-test"><h4>🎧 Test d’écoute : Bin · Min · Tin</h4><p>Écoute chaque son séparément, puis essaie les trois à la suite.</p><div class="class1-pronunciation-buttons"><button type="button" class="primary" data-test-sound="1">▶ Bin</button><button type="button" class="primary" data-test-sound="7">▶ Min</button><button type="button" class="primary" data-test-sound="4">▶ Tin</button><button type="button" class="action" id="class1-test-three">▶ Écouter les trois</button></div></section>':'')+'<div class="class1-letter-grid" dir="rtl">'+data.items.map((item,i)=>'<article class="class1-letter-card"><div class="class1-arabic" lang="ar">'+item[0]+'</div><b>'+item[1]+'</b><button type="button" class="action" data-class1-speak="'+i+'">▶ Écouter</button></article>').join('')+'</div><p class="class1-tip">Conseil : écoute une syllabe, répète-la à voix haute, puis passe à la suivante.</p>';lesson.querySelectorAll('[data-class1-speak]').forEach(button=>button.addEventListener('click',()=>speak(data.items[Number(button.dataset.class1Speak)])));lesson.querySelectorAll('[data-test-sound]').forEach(button=>button.addEventListener('click',()=>speak(data.items[Number(button.dataset.testSound)])));lesson.querySelector('#class1-test-three')?.addEventListener('click',playBinMinTin);}
 class1Lessons.forEach((data,i)=>{const b=document.createElement('button');b.type='button';b.className='action';b.textContent=(i+1)+'. '+data.title;b.addEventListener('click',()=>{stopAudio();current=i;render();});tabs.appendChild(b);});
 prev.addEventListener('click',()=>{if(current>0){stopAudio();current--;render();}});next.addEventListener('click',()=>{if(current<class1Lessons.length-1){stopAudio();current++;render();}});playAll.addEventListener('click',playPage);stop.addEventListener('click',stopAudio);speed.addEventListener('change',()=>{if(playing)stopAudio();status.textContent='Vitesse réglée. Relance la lecture pour appliquer le changement.';});render();
}
async function refreshInstalledApp(button,status){
 if(button.disabled)return;
 button.disabled=true;button.textContent='⏳ Vérification…';
 status.textContent='Recherche des nouveautés et nettoyage de l’ancienne version…';
 try{
  if('serviceWorker' in navigator){
   let registration=await navigator.serviceWorker.getRegistration('./');
   if(!registration)registration=await navigator.serviceWorker.register('./service-worker.js',{scope:'./'});
   try{await registration.update();}catch(updateError){console.warn('[Madrassah] Vérification de mise à jour',updateError);}
   if(registration.waiting)registration.waiting.postMessage({type:'SKIP_WAITING'});
  }
  if('caches' in window){
   const keys=await caches.keys();
   await Promise.all(keys.filter(name=>name.startsWith('madina-shell-')).map(name=>caches.delete(name)));
  }
  status.textContent='Mise à jour vérifiée. Rechargement de l’application…';
  button.textContent='✓ Rechargement…';
  window.location.reload();
 }catch(error){
  console.error('[Madrassah] Actualisation manuelle impossible',error);
  status.textContent='La mise à jour automatique a échoué. Vérifie ta connexion puis réessaie.';
  button.disabled=false;button.textContent='↻ Réessayer la mise à jour';
 }
}
function wireDashboardUpdate(){
 const button=document.getElementById('dashboard-update-app');
 const status=document.getElementById('dashboard-update-status');
 if(!button||!status)return;
 button.addEventListener('click',()=>refreshInstalledApp(button,status));
}
function wireRamadanGlobalTheme(){
 const host=document.querySelector('#page-content')||document.querySelector('.content');if(!host||document.getElementById('ramadan-global-banner'))return;
 const banner=document.createElement('section');banner.id='ramadan-global-banner';banner.className='ramadan-global-banner';banner.innerHTML='<span aria-hidden="true">☾</span><div><b>Ramadan Moubarak</b><small id="ramadan-global-countdown">Calcul de la date prévisionnelle…</small></div>';const welcome=host.querySelector('.welcome');if(welcome)welcome.insertAdjacentElement('afterend',banner);else host.prepend(banner);
 const date=reunionDateParts(),method=localStorage.getItem('madinaPrayerMethod')||'3';
 fetch('https://api.aladhan.com/v1/timingsByCity/'+date.day+'-'+date.month+'-'+date.year+'?city=Saint-Denis&country=Reunion&method='+encodeURIComponent(method)).then(r=>{if(!r.ok)throw new Error('date indisponible');return r.json();}).then(data=>{
  const h=data.data.date.hijri,month=Number(h.month.number),year=Number(h.year)||1448,label=document.getElementById('ramadan-global-countdown');
  if(month===9){document.documentElement.classList.add('ramadan-theme');banner.classList.add('is-active');if(label)label.textContent='Le mois béni est en cours · '+h.day+' Ramadan';return;}
  document.documentElement.classList.remove('ramadan-theme');const targetYear=month>9?year+1:year;
  fetch('https://api.aladhan.com/v1/hijriCalendarByCity/'+targetYear+'/9?city=Saint-Denis&country=Reunion&method='+encodeURIComponent(method)).then(r=>{if(!r.ok)throw new Error('calendrier indisponible');return r.json();}).then(cal=>{const first=cal.data?.[0]?.date?.gregorian?.date;if(!first)return;const [dd,mm,yy]=first.split('-').map(Number),start=new Date(yy,mm-1,dd),now=new Date(),days=Math.max(0,Math.ceil((start-now)/86400000));if(label)label.textContent='Début prévisionnel dans '+days+' jour(s) · date à confirmer selon le croissant';}).catch(()=>{if(label)label.textContent='Date de début à confirmer selon l’observation du croissant.';});
 }).catch(()=>{const label=document.getElementById('ramadan-global-countdown');if(label)label.textContent='Calendrier de Ramadan indisponible pour le moment.';});
}
function showPage(key){const page=pages[key]||pages.dashboard;document.getElementById('page-title').textContent=page.title;document.getElementById('crumb').textContent=page.title;content.innerHTML=page.html;document.querySelectorAll('.nav-item[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===key));if(key==='install')wireInstallPage();if(key==='messages'&&typeof window.madinaWireMessaging==='function')window.madinaWireMessaging();if(key==='class1')wireClass1();if(key==='quran')wireQuran();if(key==='islamicAssistant')wireIslamicAssistant();if(key==='duas')wireDuaAudio();if(key==='courses')loadStudentLessons();if(key==='attendance')loadStudentRecords();if(key==='dashboard')wireDashboardUpdate();if(key==='dashboard')wireRamadanGlobalTheme();if(key==='dashboard')loadParentContactForm();if(key==='dashboard')initGeneralPrayerTimes();if(key==='prayer-times')initGeneralPrayerTimes();if(key==='qibla')initQiblaPage();if(key==='ramadan')wireRamadanMode();if(key==='tasbih')wireTasbihMode();if(key==='stories')wireStoriesPage();if(key==='parent-contacts')loadTeacherParentContacts();if(key==='messages')loadContactNotifications();if(window.madinaAdminPreviewActive)window.madinaAddAdminPreviewBar?.();content.querySelector('[data-open-password-help]')?.addEventListener('click',()=>showPage('password-help'));content.querySelector('[data-open-quran]')?.addEventListener('click',()=>showPage('quran'));}

function reunionDateParts(){const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'Indian/Reunion',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());const o=Object.fromEntries(parts.map(p=>[p.type,p.value]));return {year:o.year,month:o.month,day:o.day,key:o.year+'-'+o.month+'-'+o.day};}
function wireRamadanMode(){
 const hijri=document.getElementById('ramadan-hijri-date'),iftar=document.getElementById('ramadan-iftar-countdown'),maghrib=document.getElementById('ramadan-maghrib-time'),fajr=document.getElementById('ramadan-fajr-time'),days=document.getElementById('ramadan-days-count'),toggle=document.getElementById('ramadan-fast-toggle'),pages=document.getElementById('ramadan-quran-pages'),progress=document.getElementById('ramadan-quran-progress');
 if(!hijri||hijri.dataset.ready)return;hijri.dataset.ready='1';const date=reunionDateParts();let saved={};try{saved=JSON.parse(localStorage.getItem('madinaRamadanProgress')||'{}');}catch(_){}
 const refreshDays=()=>{days.textContent=String(Object.values(saved.fasts||{}).filter(Boolean).length);};const todaySaved=!!saved.fasts?.[date.key];toggle.textContent=todaySaved?'✓ Jeûne du jour enregistré':'＋ Marquer aujourd’hui comme jeûné';toggle.disabled=todaySaved;refreshDays();
 pages.value=String(saved.pages?.[date.key]||0);const updateProgress=()=>{const n=Math.max(0,Math.min(604,Number(pages.value)||0));saved.pages={...(saved.pages||{}),[date.key]:n};localStorage.setItem('madinaRamadanProgress',JSON.stringify(saved));progress.textContent=n+' / 20 pages · '+Math.min(100,Math.round(n/20*100))+' % de l’objectif quotidien';};pages.addEventListener('change',updateProgress);updateProgress();
 toggle.addEventListener('click',()=>{saved.fasts={...(saved.fasts||{}),[date.key]:true};localStorage.setItem('madinaRamadanProgress',JSON.stringify(saved));toggle.textContent='✓ Jeûne du jour enregistré';toggle.disabled=true;refreshDays();});
 const method=localStorage.getItem('madinaPrayerMethod')||'3',school=localStorage.getItem('madinaPrayerSchool')||'0',datePath=date.day+'-'+date.month+'-'+date.year,url='https://api.aladhan.com/v1/timingsByCity/'+datePath+'?city=Saint-Denis&country=Reunion&method='+encodeURIComponent(method)+'&school='+encodeURIComponent(school);
 const clean=x=>String(x||'').match(/\d{1,2}:\d{2}/)?.[0]||'--:--';
 fetch(url).then(r=>{if(!r.ok)throw new Error('Horaires indisponibles');return r.json();}).then(data=>{const t=data.data.timings,h=data.data.date.hijri;hijri.textContent=(h.day||'')+' '+(h.month?.fr||h.month?.en||'')+' '+(h.year||'')+' H · '+(h.month?.number===9?'Ramadan':'Hors Ramadan');const m=clean(t.Maghrib),f=clean(t.Fajr);maghrib.textContent='Maghrib : '+m;fajr.textContent=f;
 const tick=()=>{const now=new Date(),[mh,mm]=m.split(':').map(Number);let target=new Date();target.setHours(mh,mm,0,0);if(target<=now)target.setDate(target.getDate()+1);const sec=Math.floor((target-now)/1000);iftar.textContent=String(Math.floor(sec/3600)).padStart(2,'0')+':'+String(Math.floor(sec%3600/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');};tick();if(window.madinaRamadanTimer)clearInterval(window.madinaRamadanTimer);window.madinaRamadanTimer=setInterval(tick,1000);
 const currentHijriYear=Number(h.year)||1448,calendarYear=Number(h.month?.number)>9?currentHijriYear+1:currentHijriYear,calendarUrl='https://api.aladhan.com/v1/hijriCalendarByCity/'+calendarYear+'/9?city=Saint-Denis&country=Reunion&method='+encodeURIComponent(method)+'&school='+encodeURIComponent(school);
 fetch(calendarUrl).then(r=>{if(!r.ok)throw new Error('Calendrier indisponible');return r.json();}).then(cal=>{const rows=cal.data||[],body=document.getElementById('ramadan-calendar-body'),status=document.getElementById('ramadan-calendar-status');body.innerHTML=rows.slice(0,30).map((day,i)=>{const g=day.date.gregorian,tm=day.timings,key=g.date.split('-').reverse().join('-'),active=key===date.key;return '<tr'+(active?' class="ramadan-today"':'')+'><td>'+(i+1)+'</td><td>'+g.day+' '+g.month.en+'</td><td>'+clean(tm.Fajr)+'</td><td>'+clean(tm.Maghrib)+'</td></tr>';}).join('');const todayIndex=rows.findIndex(d=>d.date.gregorian.date.split('-').reverse().join('-')===date.key);document.getElementById('ramadan-day-label').textContent=todayIndex>=0?'Jour '+(todayIndex+1)+' sur 30':'Le prochain Ramadan est indiqué selon le calendrier hégirien ; le début réel dépendra de l’observation du croissant.';status.textContent='Calendrier prévisionnel pour Saint-Denis. Les dates peuvent varier d’un jour selon l’observation du croissant.';}).catch(()=>{document.getElementById('ramadan-calendar-status').textContent='Calendrier indisponible pour le moment. Les horaires du jour restent affichés ci-dessus.';});
 }).catch(()=>{hijri.textContent='Date hégirienne indisponible';maghrib.textContent='Horaires indisponibles';fajr.textContent='--:--';iftar.textContent='--:--:--';});
 const juzGrid=document.getElementById('ramadan-juz-grid'),juzSaved=new Set(saved.juz||[]);juzGrid.innerHTML=Array.from({length:30},(_,i)=>'<label><input type="checkbox" data-juz="'+(i+1)+'" '+(juzSaved.has(i+1)?'checked':'')+'> Juz '+(i+1)+'</label>').join('');
 const drawJuz=()=>{const count=juzGrid.querySelectorAll('input:checked').length;document.getElementById('ramadan-juz-count').textContent=count+' / 30 juz';document.getElementById('ramadan-juz-bar').style.width=(count/30*100)+'%';saved.juz=Array.from(juzGrid.querySelectorAll('input:checked')).map(x=>Number(x.dataset.juz));localStorage.setItem('madinaRamadanProgress',JSON.stringify(saved));};juzGrid.addEventListener('change',drawJuz);drawJuz();
 const challenge=document.getElementById('ramadan-daily-challenge'),streak=document.getElementById('ramadan-streak'),badges=document.getElementById('ramadan-badges');let challenges={};try{challenges=JSON.parse(localStorage.getItem('madinaRamadanChallenges')||'{}');}catch(_){}challenge.checked=!!challenges[date.key];const updateChallenge=()=>{challenges[date.key]=challenge.checked;localStorage.setItem('madinaRamadanChallenges',JSON.stringify(challenges));let chain=0,probe=new Date(date.key+'T12:00:00');while(challenges[probe.getFullYear()+'-'+String(probe.getMonth()+1).padStart(2,'0')+'-'+String(probe.getDate()).padStart(2,'0')]){chain++;probe.setDate(probe.getDate()-1);}streak.textContent='Série actuelle : '+chain+' jour(s) consécutif(s).';const milestones=[3,7,10,20,30];badges.innerHTML=milestones.map(n=>'<span class="ramadan-badge '+(chain>=n?'earned':'locked')+'">'+(chain>=n?'🏅':'🔒')+' '+n+' jours</span>').join('');};challenge.addEventListener('change',updateChallenge);updateChallenge();
 document.querySelector('[data-open-quiz-ramadan]')?.addEventListener('click',()=>document.querySelector('[data-school-page="quizzes"]')?.click());
}
const madinaShortStories=[
["Ibrahim face au feu", "Coran 21:68-70", "Les opposants d’Ibrahim veulent le punir pour avoir appelé son peuple à n’adorer qu’Allah. Ils préparent un feu et le jettent dedans. Mais leur décision ne peut rien contre la volonté d’Allah. Allah ordonne au feu d’être fraîcheur et paix pour Ibrahim. Leur projet échoue et Allah le protège. Le Coran ne précise pas ici la taille du feu, sa durée ni les détails matériels de sa construction : nous ne les inventons pas.\n\nCe récit rappelle que la puissance appartient à Allah et qu’aucune créature ne peut empêcher ce qu’Il décide. Ibrahim ne place pas sa confiance dans les moyens des hommes, mais dans son Seigneur. Le croyant apprend à ne pas abandonner la vérité pour éviter les moqueries ou les menaces. Il demande l’aide d’Allah et agit avec sincérité. Cette histoire invite aussi à vérifier les paroles que l’on répète et à s’en tenir à ce que les sources rapportent.", "La confiance en Allah et la fermeté dans la vérité."],
["Le rêve de Youssouf", "Coran 12:4-6", "Jeune, Youssouf raconte à son père qu’il a vu onze étoiles, le soleil et la lune se prosterner devant lui. Son père comprend que ce rêve a une importance particulière et lui conseille de ne pas le raconter à ses frères, afin d’éviter leur jalousie. Allah annonce à Youssouf qu’Il lui enseignera l’interprétation des événements et complétera Son bienfait sur lui.\n\nLe père de Youssouf ne lui demande pas de se vanter de ce rêve. Il lui apprend plutôt la discrétion et la sagesse. Le récit montre que les familles peuvent traverser des jalousies, mais qu’il faut chercher à les apaiser plutôt qu’à les nourrir. Youssouf ne connaît pas encore la suite de son histoire. Il lui faudra patienter et faire confiance à Allah, même lorsque les événements sembleront difficiles à comprendre.", "La prudence, la patience et la confiance dans la sagesse d’Allah."],
["Moussa et le bâton", "Coran 20:17-21 ; 7:106-108", "Allah demande à Moussa ce qu’il tient dans sa main. Moussa répond qu’il s’agit de son bâton, sur lequel il s’appuie. Allah lui ordonne de le jeter. Le bâton devient alors un serpent manifeste. Allah lui ordonne de le reprendre et le rassure. Ce signe fait partie des preuves données à Moussa lorsqu’il est envoyé vers Pharaon.\n\nLe bâton était un objet ordinaire dans les mains de Moussa, mais Allah en fait un signe extraordinaire. Moussa obéit à l’ordre reçu et voit que les lois habituelles de la création ne limitent pas la puissance du Créateur. Ce signe ne vient pas de la magie de Moussa : il vient d’Allah. Le récit apprend à distinguer un miracle accordé par Allah d’un tour destiné à tromper les gens. Il rappelle aussi que le messager transmet un signe sans s’en attribuer le pouvoir.", "Allah donne à Ses messagers des signes par Sa permission."],
["Nouh construit l’arche", "Coran 11:36-44 ; 23:27", "Après avoir appelé son peuple, Nouh reçoit la révélation qu’une partie de son peuple ne croira plus. Allah lui ordonne de construire l’arche sous Sa surveillance et selon Sa révélation. Lorsque vient le commandement d’Allah, Nouh embarque les croyants et les couples d’animaux mentionnés dans le récit. Le Coran raconte ensuite le déluge et le salut de ceux qu’Allah a voulu sauver.\n\nLa construction de l’arche se fait sous la surveillance et selon les instructions d’Allah. Le Coran ne donne pas toutes les dimensions ni tous les détails de sa fabrication, et il vaut mieux ne pas les inventer. Nouh poursuit ce qui lui a été ordonné malgré les réactions de son peuple. Lorsque vient le moment annoncé, le salut ne dépend ni de la richesse ni du rang social. Il dépend de la foi et de la miséricorde d’Allah.", "La persévérance dans l’appel à Allah et l’obéissance à Ses ordres."],
["Younous dans les ténèbres", "Coran 21:87-88 ; 37:139-148", "Younous se retrouve dans une situation éprouvante et le grand poisson l’engloutit. Dans les ténèbres, il invoque Allah et reconnaît qu’il n’y a de divinité digne d’adoration que Lui. Il reconnaît son tort et glorifie Allah. Allah répond à son invocation et le délivre de son angoisse. Le Coran rappelle que c’est ainsi qu’Allah sauve les croyants.\n\nL’invocation de Younous est devenue un rappel puissant pour les croyants qui traversent une difficulté. Il ne se contente pas de demander la délivrance : il reconnaît l’unicité d’Allah et son propre tort. Cette attitude associe la foi, l’humilité et le repentir. Le récit ne dit pas que les difficultés disparaissent toujours immédiatement, mais il enseigne à ne pas couper le lien avec Allah. Même dans les moments où aucune issue ne semble visible, l’invocation reste une porte d’espérance.", "Ne jamais désespérer de la miséricorde d’Allah et revenir à Lui."],
["Ayoub invoque Allah", "Coran 21:83-84 ; 38:41-44", "Ayoub traverse une grande épreuve et se tourne vers Allah avec une invocation pleine d’humilité. Il rappelle sa souffrance et la miséricorde d’Allah. Allah répond à son appel, éloigne son mal et lui rend Sa faveur. Le Coran ne détaille pas toutes les maladies ni toutes les pertes que certains récits populaires lui attribuent ; ces détails ne sont donc pas présentés comme certains.\n\nLe Coran présente Ayoub comme un serviteur qui revient vers Allah au cœur de son épreuve. Il ne transforme pas sa souffrance en accusation contre son Seigneur. Sa parole reste respectueuse et pleine de confiance. Allah lui accorde ensuite la délivrance et rappelle Sa miséricorde. Cette histoire n’autorise pas à juger une personne malade ou éprouvée : la souffrance n’est pas une preuve que quelqu’un serait rejeté par Allah. Elle invite plutôt à soutenir les personnes qui traversent des moments difficiles.", "La patience dans l’épreuve et l’invocation sincère."],
["Soulayman entend la fourmi", "Coran 27:18-19", "Alors que Soulayman et son armée arrivent dans une vallée de fourmis, l’une d’elles avertit les autres de rentrer dans leurs demeures afin de ne pas être écrasées sans que l’armée s’en rende compte. Soulayman comprend ses paroles. Il sourit et invoque Allah pour qu’Il lui inspire la gratitude pour Ses bienfaits et les bonnes œuvres qui Lui plaisent.\n\nSoulayman ne se laisse pas distraire de la gratitude par son autorité. Lorsqu’il comprend l’avertissement de la fourmi, il remercie Allah et demande de pouvoir accomplir de bonnes œuvres. Le passage montre qu’un dirigeant doit rester attentif aux plus petites créatures et ne pas mépriser ce qui paraît faible. La vraie grandeur ne consiste pas à dominer avec arrogance, mais à reconnaître les bienfaits reçus et à les utiliser avec justice.", "La gratitude, l’humilité et la compassion envers les créatures."],
["Issa parle au berceau", "Coran 19:27-33", "Maryam revient auprès des siens en portant son enfant. Les gens l’interrogent. Par ordre d’Allah, elle désigne l’enfant. Issa parle alors depuis le berceau : il déclare être le serviteur d’Allah, avoir reçu le Livre et être prophète. Il évoque la prière, la zakat et la bonté envers sa mère.\n\nLes paroles d’Issa au berceau annoncent clairement sa condition de serviteur d’Allah et sa mission. Le récit protège l’honneur de Maryam et montre que le miracle de sa naissance relève de la puissance divine. Issa parle de la prière, de la zakat et de la bonté envers sa mère. Ces paroles rappellent que les signes extraordinaires ne dispensent jamais d’adorer Allah et de bien se comporter. Le croyant accueille ce passage avec respect, sans ajouter des détails qui ne figurent pas dans le texte.", "La puissance d’Allah et l’importance de l’adoration."],
["Salih et la chamelle", "Coran 7:73-79 ; 11:61-68", "Salih est envoyé au peuple de Thamoud. Il l’appelle à adorer Allah seul et lui rappelle les bienfaits reçus. Allah leur donne la chamelle comme signe et leur indique de ne pas lui faire de mal. Malgré l’avertissement, des gens transgressent et tuent la chamelle. Le châtiment annoncé atteint alors les injustes.\n\nLa chamelle est présentée comme un signe confié au peuple de Thamoud. L’ordre de ne pas lui faire de mal est un avertissement clair. Pourtant, certains choisissent la transgression et rejettent le conseil de Salih. Le récit insiste sur la responsabilité collective face aux signes et aux rappels. Il apprend à ne pas traiter avec mépris ce qu’Allah a rendu sacré et à écouter les avertissements avant qu’il ne soit trop tard.", "Respecter les signes d’Allah et ne pas persister dans l’injustice."],
["Moussa devant Pharaon", "Coran 20:43-56 ; 7:103-126", "Allah envoie Moussa et Haroun auprès de Pharaon pour lui demander de laisser partir les Enfants d’Israël et de cesser son oppression. Les deux messagers lui parlent avec douceur tout en transmettant clairement le message. Pharaon refuse et accuse Moussa. Les signes d’Allah sont présentés, mais l’orgueil de Pharaon l’empêche d’accepter la vérité.\n\nMoussa et Haroun reçoivent une mission difficile auprès d’un souverain injuste. Allah leur demande pourtant de lui parler avec douceur, ce qui montre l’importance de la sagesse dans la transmission. La douceur ne signifie pas approuver l’oppression : les deux prophètes exposent clairement le message et demandent la fin de l’injustice. Ce passage aide à comprendre qu’on peut être ferme sur les principes tout en choisissant des paroles mesurées. Il invite à ne pas confondre courage et brutalité.", "Parler avec sagesse et rester ferme face à l’injustice."],
["Ibrahim et l’épreuve du sacrifice", "Coran 37:100-107", "Ibrahim invoque Allah afin qu’Il lui accorde un enfant vertueux. Lorsqu’un fils atteint l’âge de l’accompagner, Ibrahim lui raconte son rêve dans lequel il doit le sacrifier. Le fils répond qu’il trouvera, si Allah le veut, la patience nécessaire. Tous deux se soumettent à l’ordre d’Allah. Allah annonce que l’épreuve est accomplie et qu’une offrande est substituée au sacrifice. Le passage ne nomme pas le fils.\n\nLe passage du sacrifice met en avant la confiance d’Ibrahim et la réponse de son fils. Tous deux montrent leur volonté d’obéir à Allah. Le Coran ne nomme pas le fils dans ces versets ; il faut donc éviter de présenter comme un fait coranique ce qui relève d’une identification traditionnelle. Le récit ne glorifie pas la violence : il raconte une épreuve dont Allah annonce l’issue et substitue une offrande. La leçon porte sur la soumission sincère et la confiance en la sagesse divine.", "La soumission à Allah, la confiance et la patience."],
["Maryam, une servante choisie", "Coran 3:35-37 ; 19:16-26", "La mère de Maryam consacre son enfant au service d’Allah. Maryam grandit dans la piété et reçoit une attention particulière. Le Coran raconte qu’Allah lui accorde Sa subsistance. L’ange lui annonce la naissance d’un fils pur. Maryam s’interroge, car aucun homme ne l’a touchée ; il lui est répondu que cela est facile pour Allah.\n\nMaryam traverse une épreuve qui suscite des interrogations et des paroles difficiles de la part de son peuple. Le Coran souligne sa dévotion et la manière dont Allah la soutient. Elle ne prétend pas avoir accompli un pouvoir personnel : elle sait que le miracle vient d’Allah. Son histoire rappelle qu’il faut éviter les accusations sans preuve et préserver l’honneur des personnes. Elle enseigne aussi que la confiance en Allah peut soutenir quelqu’un dans une situation que les autres ne comprennent pas.", "La foi, la pudeur et la confiance en la puissance d’Allah."],
["Dawoud reçoit la sagesse", "Coran 2:251 ; 38:17-26", "Le Coran mentionne que Dawoud reçoit la royauté et la sagesse et qu’Allah lui enseigne ce qu’Il veut. Il est également cité parmi les serviteurs patients et ceux qui glorifient Allah. Dans la sourate Sad, il reçoit un rappel sur le jugement juste. Ces versets invitent à associer la force et l’autorité à la justice, à l’adoration et au repentir.\n\nDawoud reçoit une autorité accompagnée de sagesse et d’un rappel sur le jugement. Le pouvoir n’est pas présenté comme un privilège permettant de faire ce que l’on veut. Il entraîne une responsabilité devant Allah. Le croyant qui détient une responsabilité, même petite, doit écouter les personnes concernées et chercher l’équité. Ce récit rappelle que la force, la connaissance et la réussite sont des bienfaits qui doivent conduire à la gratitude et non à l’orgueil.", "La justice, la sagesse et le retour vers Allah."],
["Haroun soutient Moussa", "Coran 20:29-36 ; 7:142-150", "Moussa demande à Allah de lui accorder un soutien parmi sa famille : son frère Haroun. Il explique qu’Haroun pourra l’aider dans sa mission. Allah accepte sa demande. Plus tard, lorsque Moussa s’absente, Haroun appelle le peuple à rester sur la bonne voie et à ne pas suivre ceux qui s’égarent.\n\nHaroun accompagne Moussa dans une mission où la patience et la solidarité sont essentielles. Moussa demande à Allah un soutien de sa famille et reconnaît les qualités de son frère. Haroun, de son côté, conseille le peuple et tente de l’empêcher de s’égarer. Leur histoire montre que servir Allah peut demander de travailler ensemble, de se soutenir et de garder son calme lorsque les autres refusent d’écouter. Elle invite les frères et les amis à s’entraider dans le bien.", "L’entraide dans le bien et la responsabilité de conseiller avec patience."],
["La première révélation à Muhammad ﷺ", "Coran 96:1-5 ; Sahih al-Bukhari, début de la révélation", "Le Prophète Muhammad ﷺ se retire dans la grotte de Hira pour adorer Allah. L’ange Jibril vient à lui et lui ordonne de réciter. Les premiers versets révélés commencent par l’ordre de lire au nom du Seigneur qui a créé. Le Prophète ﷺ retourne auprès de Khadija, bouleversé par l’événement. Elle le rassure et le soutient. La révélation marque le début de sa mission prophétique.\n\nLa première révélation marque le début d’une mission qui va transformer la vie du Prophète Muhammad ﷺ et appeler les êtres humains à adorer Allah seul. Khadija l’accueille avec attention et lui rappelle les qualités qu’elle connaît de lui. Le récit met en avant le soutien dans les moments de bouleversement et l’importance de chercher conseil auprès de personnes sages. Les premiers versets enseignent aussi que la lecture et le savoir doivent être liés au nom d’Allah, le Créateur.", "La recherche du savoir, la confiance en Allah et le soutien dans les moments difficiles."]
];
const madinaLongStoryIndex=[
["Adam : la création, l’enseignement et le repentir","Coran 2:30-39 ; 7:11-27 ; 20:115-123"],
["Adam et les anges : la connaissance enseignée par Allah","Coran 2:30-34"],
["Adam, son épouse et l’épreuve de l’arbre","Coran 2:35-39 ; 7:19-25"],
["Nouh : des années d’appel à son peuple","Coran 11:25-49 ; 29:14 ; 71:1-28"],
["Nouh et son fils lors du déluge","Coran 11:42-47"],
["Ibrahim : la recherche de la vérité","Coran 6:74-83"],
["Ibrahim face aux idoles de son peuple","Coran 21:51-70 ; 37:83-98"],
["Ibrahim et le roi qui prétendait donner la vie","Coran 2:258"],
["Ibrahim et les visiteurs annonçant une bonne nouvelle","Coran 11:69-76 ; 15:51-60"],
["Ibrahim et la construction de la Kaaba","Coran 2:125-129"],
["Hajar et Ismaïl dans la vallée de La Mecque","Sahih al-Bukhari 3364 (récit de Hajar, Safa-Marwa et Zamzam) ; Coran 14:37"],
["Ismaïl : la promesse tenue","Coran 37:100-107 ; 19:54-55 (le passage du sacrifice ne nomme pas le fils ; l’identification à Ismaïl relève de la tradition musulmane)"],
["Ishaq et la bonne annonce faite à Ibrahim","Coran 11:71-73 ; 15:53-55"],
["Yaqub : la patience et l’espoir","Coran 12:83-87"],
["Youssouf : le rêve et la jalousie de ses frères","Coran 12:4-18"],
["Youssouf dans le puits et l’arrivée de la caravane","Coran 12:19-22"],
["Youssouf dans la maison du notable d’Égypte","Coran 12:23-35"],
["Youssouf et les prisonniers","Coran 12:36-42"],
["Youssouf interprète le rêve du roi","Coran 12:43-57"],
["Les retrouvailles de Youssouf et de sa famille","Coran 12:58-101"],
["Ayyoub : l’épreuve, l’invocation et la délivrance","Coran 21:83-84 ; 38:41-44"],
["Chouayb appelle les gens de Madyan à l’équité","Coran 7:85-93 ; 11:84-95"],
["Moussa : sa naissance et sa protection","Coran 20:37-40 ; 28:7-13"],
["Moussa grandit au palais et quitte l’Égypte","Coran 28:14-22"],
["Moussa à Madyan et son mariage","Coran 28:23-28"],
["Moussa reçoit la révélation dans la vallée sacrée","Coran 20:9-36 ; 28:29-35"],
["Moussa et Haroun devant Pharaon","Coran 7:103-126 ; 20:43-79"],
["Les signes envoyés à Pharaon et son peuple","Coran 7:130-136"],
["La sortie d’Égypte et l’ouverture de la mer","Coran 26:52-68 ; 20:77-79"],
["Moussa et le rendez-vous des quarante nuits","Coran 7:142-154"],
["Le veau d’or et le retour de Moussa","Coran 20:83-98"],
["Moussa et Al-Khidr : le bateau","Sahih al-Bukhari ; Coran 18:60-82"],
["Moussa et Al-Khidr : le jeune garçon","Coran 18:74-82"],
["Moussa et Al-Khidr : le mur restauré","Coran 18:77-82"],
["Dawoud : le jugement et la sagesse","Coran 21:78-80 ; 38:17-26"],
["Dawoud et Jalout","Coran 2:246-251"],
["Soulayman : le royaume et la gratitude","Coran 27:15-19 ; 34:12-14"],
["Soulayman et la huppe","Coran 27:20-28"],
["Soulayman et la reine de Saba","Coran 27:29-44"],
["Soulayman et l’épreuve du pouvoir","Coran 38:30-40"],
["Ilyas appelle son peuple à délaisser Baal","Coran 37:123-132"],
["Al-Yasa parmi les prophètes vertueux","Coran 6:86 ; 38:48"],
["Younous : son départ et l’épreuve en mer","Coran 37:139-148"],
["Younous : l’invocation dans les ténèbres","Coran 21:87-88"],
["Zakariya invoque Allah pour un héritier","Coran 3:38-41 ; 19:2-11"],
["Yahya : la sagesse dès l’enfance","Coran 19:12-15"],
["Maryam : son enfance et sa dévotion","Coran 3:35-37"],
["Maryam reçoit l’annonce de la naissance d’Issa","Coran 3:42-47 ; 19:16-21"],
["Issa : sa naissance miraculeuse","Coran 19:22-26"],
["Issa parle au berceau et défend sa mère","Coran 19:27-33"],
["Issa et les signes accordés par Allah","Coran 3:49-51 ; 5:110"],
["Les disciples d’Issa et la table servie","Coran 5:111-115"],
["La protection d’Issa et son élévation","Coran 4:157-158 ; 3:55"],
["Muhammad ﷺ : son enfance et sa jeunesse","Sahih al-Bukhari et biographies anciennes à vérifier"],
["Muhammad ﷺ : la première révélation","Sahih al-Bukhari 3 (début de la révélation, Hira, Khadija et Waraqa)"],
["Les premières personnes à croire au message","Sahih al-Bukhari ; sira, avec vérification des récits"],
["L’appel public et les premières épreuves à La Mecque","Coran 15:94-99 ; sources de sira"],
["L’émigration vers l’Abyssinie","Sources de sira ; récits à vérifier selon leur chaîne"],
["L’année de la tristesse et le voyage à Taïf","Sahih al-Bukhari 3231 ; récit de la rencontre avec l’ange des montagnes"],
["Al-Isra wal-Mi'raj","Sahih al-Bukhari et Sahih Muslim"],
["La Hijra vers Médine","Sahih al-Bukhari 3905 (récit détaillé de l’émigration avec Abou Bakr)"],
["La fraternité entre les Muhajirun et les Ansar","Coran 59:9 ; Sahih al-Bukhari"],
["La bataille de Badr","Coran 3:123-127 ; 8:5-19"],
["La bataille d’Uhud et les leçons de l’épreuve","Coran 3:121-179"],
["La bataille du Fossé","Coran 33:9-27"],
["Le traité d’al-Hudaybiya","Coran 48:1-29 ; Sahih al-Bukhari 2698, 2700 et 2711-2712"],
["La conquête de La Mecque","Sahih al-Bukhari ; sources de sira à vérifier"],
["La dernière khutba et les derniers conseils","Sahih Muslim ; sources de hadith authentiques"],
["Abou Bakr : son soutien et sa fidélité","Sahih al-Bukhari ; sources de hadith authentiques"],
["Omar ibn al-Khattab : justice et responsabilité","Sahih al-Bukhari et Muslim"],
["Outhman ibn Affan : pudeur et générosité","Sahih al-Bukhari et Muslim"],
["Ali ibn Abi Talib : courage et science","Sahih al-Bukhari et Muslim"],
["Khadija : soutien et fidélité au début de la révélation","Sahih al-Bukhari, début de la révélation"],
["Aïcha : science et transmission","Sahih al-Bukhari et Muslim"],
["Bilal : patience et fermeté dans la foi","Sahih al-Bukhari ; éléments de sira à vérifier"],
["Les gens de la caverne","Coran 18:9-26"],
["Dhul-Qarnayn et le peuple derrière la barrière","Coran 18:83-98"],
["Qaroun et l’épreuve de la richesse","Coran 28:76-82"],
["Les gens du jardin et l’oubli des pauvres","Coran 68:17-33"]
];
function wireStoriesPage(){
 const shortHost=document.getElementById('short-stories-list'),longHost=document.getElementById('long-stories-list'),modal=document.getElementById('story-reader-modal');if(!shortHost||shortHost.dataset.ready)return;shortHost.dataset.ready='1';let activeStory=null,activeStoryIndex=0;const esc=escapeSchoolText;
 let storyAudio={chunks:[],position:0,pass:0,repeats:1,loop:false,rate:1,paused:false,playing:false};
 let storyVoiceMode=(()=>{try{return localStorage.getItem('madina-story-voice-mode')==='reciter'?'reciter':'natural';}catch(_){return 'natural';}})();
 const chooseStoryVoice=voices=>{const french=voices.filter(v=>/^fr(-|_)/i.test(v.lang));const score=v=>{const n=v.name.toLowerCase();let value=/fr[-_]?fr/i.test(v.lang)?5:0;if(storyVoiceMode==='reciter'){if(/thomas|henri|male|homme|david|paul|nicolas/i.test(n))value+=8;if(/amelie|julie|female|femme|audrey/i.test(n))value-=5;}else{if(/natural|enhanced|premium|google|microsoft|online/i.test(n))value+=8;if(/compact/i.test(n))value-=3;}return value;};return french.sort((a,b)=>score(b)-score(a))[0]||null;};
 const audioStatus=()=>document.getElementById('story-audio-status');
 const stopStoryAudio=()=>{if('speechSynthesis'in window)window.speechSynthesis.cancel();storyAudio={...storyAudio,position:0,pass:0,paused:false,playing:false};if(audioStatus())audioStatus().textContent='Lecture arrêtée.';};
 const speakStoryChunk=()=>{if(!storyAudio.playing||storyAudio.paused)return;if(storyAudio.position>=storyAudio.chunks.length){storyAudio.pass++;if(storyAudio.pass<storyAudio.repeats||storyAudio.loop){storyAudio.position=0;}else{storyAudio.playing=false;if(audioStatus())audioStatus().textContent='Histoire terminée.';return;}}
  const utterance=new SpeechSynthesisUtterance(storyAudio.chunks[storyAudio.position]);utterance.lang='fr-FR';utterance.rate=storyAudio.rate*(storyVoiceMode==='reciter'?0.96:1);const preferredVoice=chooseStoryVoice(window.speechSynthesis.getVoices());if(preferredVoice)utterance.voice=preferredVoice;utterance.pitch=storyVoiceMode==='reciter'?0.88:1.04;utterance.onend=()=>{if(!storyAudio.playing||storyAudio.paused)return;storyAudio.position++;speakStoryChunk();};utterance.onerror=()=>{storyAudio.playing=false;if(audioStatus())audioStatus().textContent='La voix française n’est pas disponible sur cet appareil.';};window.speechSynthesis.speak(utterance);
 };
 const openStory=(title,body,reference,lesson)=>{stopStoryAudio();activeStory={title,body,reference,lesson};storyAudio.chunks=String(body).split(/\n+/).map(x=>x.trim()).filter(Boolean);document.getElementById('story-reader-content').innerHTML='<span class="pill">Références : '+esc(reference)+'</span><h2 id="story-reader-title">'+esc(title)+'</h2><section class="story-audio-panel" aria-label="Écouter cette histoire"><h3>🎧 Écouter l’histoire</h3><p class="muted">Choisis le style de voix. Les deux utilisent la synthèse vocale française disponible sur ton appareil (ce ne sont pas des enregistrements de récitant).</p><div class="story-audio-settings"><label>Voix de lecture <select id="story-audio-voice"><option value="natural"'+(storyVoiceMode==='natural'?' selected':'')+'>Voix française naturelle</option><option value="reciter"'+(storyVoiceMode==='reciter'?' selected':'')+'>Voix grave, style récitante</option></select></label></div><div class="story-audio-controls"><button type="button" class="primary" data-story-audio-play>▶ Lire</button><button type="button" class="action" data-story-audio-pause>Ⅱ Pause</button><button type="button" class="action" data-story-audio-resume>Reprendre</button><button type="button" class="action" data-story-audio-stop>■ Arrêter</button></div><div class="story-audio-settings"><label>Vitesse <select id="story-audio-rate"><option value="0.75">0,75×</option><option value="0.9">0,9×</option><option value="1" selected>1×</option><option value="1.15">1,15×</option><option value="1.25">1,25×</option><option value="1.5">1,5×</option></select></label><label>Répéter <select id="story-audio-repeat"><option value="1">1 fois</option><option value="2">2 fois</option><option value="3">3 fois</option><option value="5">5 fois</option></select></label><label class="story-audio-loop"><input type="checkbox" id="story-audio-loop"> Lecture en boucle</label></div><p class="notice" id="story-audio-status" aria-live="polite">Prêt à écouter.</p></section><div class="story-reader-text">'+esc(body).replace(/\n/g,'<br><br>')+'</div><h3>Leçon à retenir</h3><p>'+esc(lesson)+'</p><p class="muted">Les références indiquent les passages du Coran ou les recueils à consulter. Les explications détaillées peuvent être étudiées avec un enseignant.</p><button type="button" class="action" data-story-mini-quiz>Faire le mini-quiz (facultatif)</button><div id="story-mini-quiz"></div>';modal.hidden=false;document.body.classList.add('story-modal-open');};
 shortHost.innerHTML=madinaShortStories.map((s,i)=>'<article class="card story-card"><span class="pill">Petite histoire '+(i+1)+' · '+esc(s[1])+'</span><h3>'+esc(s[0])+'</h3><p>'+esc(s[2].slice(0,145))+'…</p><button class="primary" type="button" data-short-story="'+i+'">Lire l’histoire</button></article>').join('');
 const longStories=madinaLongStoryIndex.map((s,i)=>({title:s[0],reference:s[1],...(window.madinaLongStoryTexts?.[i]||{})}));
 longHost.innerHTML=longStories.map((s,i)=>'<article class="card story-card"><span class="pill">Grande histoire · épisode '+(i+1)+' / '+longStories.length+'</span><h3>'+esc(s.title)+'</h3><p>'+esc(s.body.slice(0,190))+'…</p><p class="muted">Références : '+esc(s.reference)+'</p><button class="primary" type="button" data-long-story="'+i+'">Lire l’histoire complète</button></article>').join('');
 shortHost.querySelectorAll('[data-short-story]').forEach(b=>b.addEventListener('click',()=>{const n=Number(b.dataset.shortStory),s=madinaShortStories[n];activeStoryIndex=n;openStory(s[0],s[2],s[1],s[3]);}));
 longHost.querySelectorAll('[data-long-story]').forEach(b=>b.addEventListener('click',()=>{const s=longStories[Number(b.dataset.longStory)];if(!s)return;activeStoryIndex=Number(b.dataset.longStory);openStory(s.title,s.body,s.reference,s.lesson||'Relis les versets cités et retiens la leçon de foi, de patience et de comportement présentée dans ce récit.');}));
 document.querySelectorAll('[data-story-filter]').forEach(b=>b.addEventListener('click',()=>{const isLong=b.dataset.storyFilter==='long';shortHost.hidden=isLong;longHost.hidden=!isLong;shortHost.style.display=isLong?'none':'';longHost.style.display=isLong?'':'none';const note=document.getElementById('long-stories-note');if(note)note.hidden=!isLong;document.querySelectorAll('[data-story-filter]').forEach(x=>{const active=x===b;x.classList.toggle('active',active);x.setAttribute('aria-pressed',String(active));});}));
 modal.addEventListener('change',e=>{if(e.target.id==='story-audio-voice'){storyVoiceMode=e.target.value==='reciter'?'reciter':'natural';try{localStorage.setItem('madina-story-voice-mode',storyVoiceMode);}catch(_){}if(storyAudio.playing){window.speechSynthesis.cancel();storyAudio.paused=false;audioStatus().textContent='Voix modifiée. Relance la lecture pour appliquer le choix.';storyAudio.playing=false;}}});
 modal.addEventListener('click',e=>{const play=e.target.closest('[data-story-audio-play]'),pause=e.target.closest('[data-story-audio-pause]'),resume=e.target.closest('[data-story-audio-resume]'),stop=e.target.closest('[data-story-audio-stop]');if(play){if(!('speechSynthesis'in window)||!window.SpeechSynthesisUtterance){audioStatus().textContent='La lecture audio n’est pas prise en charge par ce navigateur.';return;}window.speechSynthesis.cancel();storyAudio.position=0;storyAudio.pass=0;storyAudio.repeats=Number(document.getElementById('story-audio-repeat').value)||1;storyAudio.rate=Number(document.getElementById('story-audio-rate').value)||1;storyAudio.loop=document.getElementById('story-audio-loop').checked;storyAudio.paused=false;storyAudio.playing=true;audioStatus().textContent='Lecture en cours…';speakStoryChunk();}else if(pause&&storyAudio.playing){window.speechSynthesis.pause();storyAudio.paused=true;audioStatus().textContent='Lecture en pause.';}else if(resume&&storyAudio.playing&&storyAudio.paused){window.speechSynthesis.resume();storyAudio.paused=false;audioStatus().textContent='Lecture reprise.';}else if(stop){stopStoryAudio();}});
 const close=()=>{stopStoryAudio();modal.hidden=true;document.body.classList.remove('story-modal-open');};document.getElementById('story-reader-close').addEventListener('click',close);modal.addEventListener('click',e=>{if(e.target===modal){close();return;}const quizButton=e.target.closest('[data-story-mini-quiz]');if(quizButton&&activeStory){const other=madinaLongStoryTexts.filter((s,i)=>i!==activeStoryIndex).slice(0,2).map(s=>s.lesson);const choices=[activeStory.lesson,...other];const host=document.getElementById('story-mini-quiz');host.innerHTML='<h3>Quelle leçon retenir de cette histoire ?</h3><div class="quiz-options">'+choices.map((x,i)=>'<button type="button" class="action" data-story-mini-answer="'+i+'">'+esc(x)+'</button>').join('')+'</div><p id="story-mini-feedback" class="notice"></p>';host.querySelectorAll('[data-story-mini-answer]').forEach(btn=>btn.addEventListener('click',()=>{host.querySelectorAll('button').forEach(x=>x.disabled=true);document.getElementById('story-mini-feedback').textContent=Number(btn.dataset.storyMiniAnswer)===0?'Bonne réponse !':'Pas tout à fait. Relis la leçon à retenir juste au-dessus.';}));}});
 document.getElementById('story-download').addEventListener('click',()=>{if(!activeStory)return;const txt=activeStory.title+'\n\n'+activeStory.body+'\n\nLeçon : '+activeStory.lesson+'\n\nRéférences : '+activeStory.reference;const blob=new Blob([txt],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=activeStory.title.toLowerCase().replace(/[^a-z0-9]+/g,'-')+'.txt';a.click();URL.revokeObjectURL(url);});
 document.getElementById('story-print').addEventListener('click',()=>{if(!activeStory)return;const w=window.open('','_blank');if(!w)return;w.document.write('<!doctype html><meta charset="utf-8"><title>'+esc(activeStory.title)+'</title><h1>'+esc(activeStory.title)+'</h1><p>'+esc(activeStory.body)+'</p><h2>Leçon</h2><p>'+esc(activeStory.lesson)+'</p><p>Références : '+esc(activeStory.reference)+'</p>');w.document.close();w.print();});
}

function wireTasbihMode(){
 const count=document.getElementById('tasbih-count'),dhikr=document.getElementById('tasbih-dhikr'),targetInput=document.getElementById('tasbih-custom-target'),targetLabel=document.getElementById('tasbih-target-label'),tap=document.getElementById('tasbih-increment'),undo=document.getElementById('tasbih-undo'),reset=document.getElementById('tasbih-reset'),status=document.getElementById('tasbih-status'),vibration=document.getElementById('tasbih-vibration');
 if(!count||count.dataset.ready)return;count.dataset.ready='1';let state={count:0,target:33,history:[]};try{const saved=JSON.parse(localStorage.getItem('madinaTasbih')||'{}');if(saved.dhikr)dhikr.value=saved.dhikr;state.count=Number(saved.count)||0;state.target=Number(saved.target)||33;state.history=Array.isArray(saved.history)?saved.history.slice(-100):[];}catch(_){}
 targetInput.value=String(state.target);const save=()=>localStorage.setItem('madinaTasbih',JSON.stringify({...state,dhikr:dhikr.value}));const draw=()=>{count.textContent=String(state.count);targetLabel.textContent='Objectif : '+state.target+(state.count>=state.target?' · Objectif atteint !':'');save();};draw();
 document.querySelectorAll('[data-tasbih-target]').forEach(b=>b.addEventListener('click',()=>{state.target=Number(b.dataset.tasbihTarget);targetInput.value=String(state.target);draw();}));
 targetInput.addEventListener('change',()=>{state.target=Math.max(1,Math.min(10000,Number(targetInput.value)||33));targetInput.value=String(state.target);draw();});
 tap.addEventListener('click',()=>{state.history.push(state.count);state.history=state.history.slice(-100);state.count++;draw();if(vibration.checked&&navigator.vibrate)navigator.vibrate(25);status.textContent=state.count>=state.target?'Objectif atteint, Allahumma barik !':'Dhikr comptabilisé.';});
 undo.addEventListener('click',()=>{if(state.history.length)state.count=state.history.pop();draw();status.textContent='Dernière pression annulée.';});
 reset.addEventListener('click',()=>{if(!confirm('Réinitialiser le compteur ?'))return;state.count=0;state.history=[];draw();status.textContent='Compteur réinitialisé.';});
}
function escapeSchoolText(value){return String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
async function loadStudentLessons(){
 const box=content.querySelector('#student-lessons-list');if(!box)return;
 const db=window.madinaSupabase;if(!db){box.innerHTML='<div class="empty">Connecte-toi pour consulter les leçons.</div>';return;}
 box.innerHTML='<div class="empty">Chargement des leçons…</div>';
 const {data,error}=await db.from('school_lessons').select('id,subject,title,content,due_date,created_at').eq('published',true).order('created_at',{ascending:false});
 if(error){box.innerHTML='<div class="notice">Impossible de charger les leçons : '+escapeSchoolText(error.message)+'</div>';return;}
 if(!data?.length){box.innerHTML='<div class="empty">Aucune leçon publiée pour ton espace pour le moment.</div>';return;}
 box.innerHTML='<div class="grid">'+data.map(r=>'<article class="card student-lesson-card"><span class="pill">'+escapeSchoolText(r.subject)+'</span><h3>'+escapeSchoolText(r.title)+'</h3><p>'+escapeSchoolText(r.content).replace(/\n/g,'<br>')+'</p><small class="muted">Publié le '+escapeSchoolText(r.created_at?.slice(0,10)||'')+(r.due_date?' · À faire avant le '+escapeSchoolText(r.due_date):'')+'</small></article>').join('')+'</div>';
}
async function loadStudentRecords(){
 const box=content.querySelector('#student-records-list');if(!box)return;
 const db=window.madinaSupabase;if(!db){box.innerHTML='<div class="empty">Connecte-toi pour consulter ton suivi scolaire.</div>';return;}
 box.innerHTML='<div class="empty">Chargement du suivi scolaire…</div>';
 const [grades,sanctions,attendance,justifications]=await Promise.all([
  db.from('student_grades').select('*').order('graded_on',{ascending:false}).limit(100),
  db.from('student_sanctions').select('*').order('sanction_date',{ascending:false}).limit(100),
  db.from('student_attendance').select('*').order('attendance_date',{ascending:false}).limit(100),
  db.from('sanction_justifications').select('*')
 ]);
 if(grades.error||sanctions.error||attendance.error){box.innerHTML='<div class="notice">Impossible de charger une partie du suivi. Réessaie plus tard.</div>';return;}
 const role=String(window.madinaProfile?.role||'').toLowerCase(),isParent=role==='parent';
 let html='';
 html+='<section class="card"><h3>Notes et évaluations</h3>';
 html+=grades.data?.length?'<div class="teacher-table-wrap"><table class="teacher-table"><thead><tr><th>Date</th><th>Matière</th><th>Évaluation</th><th>Note</th><th>Appréciation</th></tr></thead><tbody>'+grades.data.map(r=>'<tr><td>'+escapeSchoolText(r.graded_on)+'</td><td>'+escapeSchoolText(r.subject)+'</td><td>'+escapeSchoolText(r.assessment)+'</td><td><b>'+escapeSchoolText(r.grade)+'/20</b></td><td>'+escapeSchoolText(r.comment||'—')+'</td></tr>').join('')+'</tbody></table></div>':'<p class="muted">Aucune note disponible.</p>';
 html+='</section><section class="card"><h3>Présences et retards</h3>';
 html+=attendance.data?.length?'<div class="teacher-table-wrap"><table class="teacher-table"><thead><tr><th>Date</th><th>Séance</th><th>Statut</th><th>Retard</th><th>Commentaire</th></tr></thead><tbody>'+attendance.data.map(r=>'<tr><td>'+escapeSchoolText(r.attendance_date)+'</td><td>'+escapeSchoolText(r.session_label)+'</td><td>'+escapeSchoolText(r.status==='present'?'Présent':r.status==='absent'?'Absent':'En retard')+'</td><td>'+escapeSchoolText(r.delay_minutes?r.delay_minutes+' min':'—')+'</td><td>'+escapeSchoolText(r.comment||'—')+'</td></tr>').join('')+'</tbody></table></div>':'<p class="muted">Aucune présence ou absence enregistrée.</p>';
 html+='</section><section class="card"><h3>Sanctions et observations</h3>';
 html+=sanctions.data?.length?sanctions.data.map(r=>{
  const existing=(justifications.data||[]).find(j=>j.sanction_id===r.id);
  return '<article class="teacher-record"><b>'+escapeSchoolText(r.sanction_type)+'</b><p>'+escapeSchoolText(r.sanction_date)+' · '+escapeSchoolText(r.duration||'Durée non précisée')+'</p><p><b>Motif :</b> '+escapeSchoolText(r.reason)+'</p><p>'+escapeSchoolText(r.comment||'')+'</p>'+(isParent?(existing?'<p><b>Justification transmise :</b> '+escapeSchoolText(existing.justification)+'</p>':'<form class="parent-sanction-justification" data-sanction="'+escapeSchoolText(r.id)+'"><label>Justification pour la madrassah<textarea class="field" name="justification" rows="2" required maxlength="1500"></textarea></label><button class="action" type="submit">Envoyer la justification</button><span class="muted" role="status"></span></form>'):'')+'</article>';
 }).join(''):'<p class="muted">Aucune sanction ni observation enregistrée.</p>';
 html+='</section>';box.innerHTML=html;
 box.querySelectorAll('.parent-sanction-justification').forEach(form=>form.addEventListener('submit',async e=>{
  e.preventDefault();const button=form.querySelector('button'),status=form.querySelector('[role=status]');button.disabled=true;status.textContent='Envoi…';
  const {error}=await db.from('sanction_justifications').insert({sanction_id:form.dataset.sanction,parent_id:window.madinaProfile.id,justification:form.querySelector('textarea').value.trim()});
  if(error){status.textContent='Erreur : '+error.message;button.disabled=false;return;}
  status.textContent='Justification envoyée.';loadStudentRecords();
 }));
}
window.madinaShowPage=showPage;
document.addEventListener('click',event=>{const button=event.target.closest('[data-page]');if(!button)return;event.preventDefault();showPage(button.dataset.page);});
document.getElementById('header-open-quran')?.addEventListener('click',()=>showPage('quran'));
document.getElementById('logout').addEventListener('click',()=>alert('La déconnexion réelle sera disponible après la mise en place de l’authentification sécurisée.'));
document.getElementById('today').textContent=new Intl.DateTimeFormat('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(new Date());


let prayerClockTimer=null;
function initPrayerDashboard(){
 if(prayerClockTimer)clearInterval(prayerClockTimer);
 const clock=document.getElementById('prayer-clock');if(!clock)return;
 const tz='Indian/Reunion',select=document.getElementById('prayer-mosque-choice');
 const dateLabel=document.getElementById('prayer-date'),countdown=document.getElementById('prayer-countdown');
 const names=['Fadjr','Zohr','Djoummah','Assr','Icha'];
 const ids=['prayer-fajr','prayer-dhuhr','prayer-jumuah','prayer-asr','prayer-isha'];
 const data=Array.isArray(window.madinaMosquePrayerData)?window.madinaMosquePrayerData:[];
 const sortedData=data.slice().sort((a,b)=>(a.town+a.name).localeCompare(b.town+b.name,'fr'));
 const saved=localStorage.getItem('madinaSelectedMosque')||'';
 select.innerHTML='<option value="">Choisir une mosquée pour afficher ses horaires</option>'+sortedData.map((p,i)=>'<option value="'+i+'">'+p.name+' — '+p.town+'</option>').join('');
 let chosen=null;
 if(saved){const index=sortedData.findIndex(p=>p.town+'|'+p.name===saved);if(index>=0)select.value=String(index);}
 function setMosque(){
  chosen=select.value===''?null:sortedData[Number(select.value)]||null;
  if(chosen)localStorage.setItem('madinaSelectedMosque',chosen.town+'|'+chosen.name);else localStorage.removeItem('madinaSelectedMosque');
  ids.forEach((id,i)=>{const el=document.getElementById(id);if(el)el.textContent=chosen?(chosen.times[i]||'--'):'--:--';});
  document.getElementById('prayer-source').textContent=chosen?'Horaires de jama’a communiqués par '+chosen.name+' ('+chosen.town+'). Dernière mise à jour : '+chosen.updated+'. Salle pour les femmes : '+chosen.salle+'.':'Sélectionne une mosquée pour afficher ses horaires de prière en groupe (jama’a).';
  tick();
 }
 select.addEventListener('change',setMosque);
 function localNow(){const p=new Intl.DateTimeFormat('en-GB',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).reduce((o,x)=>(o[x.type]=x.value,o),{});return new Date(Number(p.year),Number(p.month)-1,Number(p.day),Number(p.hour),Number(p.minute),Number(p.second));}
 function tick(){
  const now=new Date();
  clock.textContent=new Intl.DateTimeFormat('fr-FR',{timeZone:tz,hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(now);
  dateLabel.textContent=new Intl.DateTimeFormat('fr-FR',{timeZone:tz,weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(now);
  const name=document.getElementById('prayer-next-name'),at=document.getElementById('prayer-next-at');
  if(!chosen){name.textContent='Choisis une mosquée';countdown.textContent='--:--';at.textContent='';return;}
  const today=localNow(),day=today.getDay();
  const events=chosen.times.map((time,i)=>({name:names[i],time,i})).filter(x=>x.time&&x.time!=='--'&&(x.i!==2||day===5)&&(x.i!==1||day!==5||chosen.times[2]==='--')).map(x=>{const [h,m]=x.time.split(':').map(Number),d=new Date(today);d.setHours(h,m,0,0);return {...x,date:d};});
  let next=events.find(x=>x.date>today);
  if(!next){
   const tomorrow=new Date(today);tomorrow.setDate(tomorrow.getDate()+1);
   const tomorrowEvents=chosen.times.map((time,i)=>({name:names[i],time,i})).filter(x=>x.time&&x.time!=='--'&&(x.i!==2||tomorrow.getDay()===5)&&(x.i!==1||tomorrow.getDay()!==5||chosen.times[2]==='--')).map(x=>{const [h,m]=x.time.split(':').map(Number),d=new Date(tomorrow);d.setHours(h,m,0,0);return {...x,date:d};});
   next=tomorrowEvents[0];
  }
  if(!next){name.textContent='Horaires indisponibles';countdown.textContent='--:--';at.textContent='';return;}
  const diff=Math.max(0,Math.floor((next.date-today)/1000));
  name.textContent=next.name;countdown.textContent=diff===0?'C’est l’heure !':diff>=3600?Math.floor(diff/3600)+' h '+Math.floor((diff%3600)/60)+' min':diff>=60?Math.floor(diff/60)+' min '+String(diff%60).padStart(2,'0')+' s':diff+' s';
  at.textContent='Prévue à '+next.time;
 }
 setMosque();tick();prayerClockTimer=setInterval(tick,1000);
}

let generalPrayerTimer=null;
function initGeneralPrayerTimes(){
 const host=document.querySelector('#page-content .general-prayer');if(!host)return;
 if(generalPrayerTimer)clearInterval(generalPrayerTimer);
 const dateInput=document.getElementById('general-prayer-date'),methodInput=document.getElementById('general-prayer-method'),schoolInput=document.getElementById('general-prayer-school');
 const status=document.getElementById('general-prayer-status'),settings=document.getElementById('general-prayer-settings-panel');
 const mosqueSelect=document.getElementById('prayer-mosque-choice');
 const mosqueData=Array.isArray(window.madinaMosquePrayerData)?window.madinaMosquePrayerData:[];
 const orderedMosques=mosqueData.slice().sort((a,b)=>(a.town+a.name).localeCompare(b.town+b.name,'fr'));
 mosqueSelect.innerHTML='<option value="">Horaires généraux · Saint-Denis</option>'+orderedMosques.map((p,i)=>'<option value="'+i+'">'+p.name+' — '+p.town+'</option>').join('');
 let activeMosque=null,activeGeneralTimings=null,mosqueCountdownHandler=null;
 const prayerCards=[...host.querySelectorAll('.general-prayer-grid>div')];
 const setModeLabel=(text)=>{status.textContent=text;};
 function showGeneralMode(){
  activeMosque=null;mosqueCountdownHandler=null;
  prayerCards.forEach((card,i)=>{card.querySelector('b').textContent=['Fadjr','Zohr','Assr','Maghrib','Icha'][i];});
  host.querySelector('.general-prayer-footnote').textContent='Horaires généraux calculés pour Saint-Denis, La Réunion. Ils sont indépendants des horaires de jama’a de chaque mosquée.';
  if(activeGeneralTimings){
   const keys=['Fajr','Dhuhr','Asr','Maghrib','Isha'];
   prayerCards.forEach((card,i)=>{const match=String(activeGeneralTimings[keys[i]]||'').match(/(\d{1,2}):(\d{2})/);card.querySelector('strong').textContent=match?String(match[1]).padStart(2,'0')+':'+match[2]+':00':'--:--:--';});
   renderGeneralNext(activeGeneralTimings);
  }
 }
 function showMosqueMode(mosque){
  activeMosque=mosque;mosqueCountdownHandler=null;
  const times=mosque.times||[];
  const labels=['Fadjr','Zohr','Djoummah','Assr','Icha'];
  const indices=[0,1,2,3,4];
  prayerCards.forEach((card,i)=>{card.querySelector('b').textContent=labels[i];card.querySelector('strong').textContent=times[i]||'--:--';card.classList.remove('next-prayer');});
  host.querySelector('.general-prayer-footnote').textContent='Horaires de jama’a de '+mosque.name+' · '+mosque.town+'. Salle pour les femmes : '+(mosque.salle||'Non renseigné')+'.';
  const tz='Indian/Reunion',todayParts=new Intl.DateTimeFormat('en-GB',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).reduce((o,x)=>(o[x.type]=x.value,o),{});
  const now=new Date(+todayParts.year,+todayParts.month-1,+todayParts.day,+todayParts.hour,+todayParts.minute,+todayParts.second),friday=now.getDay()===5;
  const eventList=times.map((time,i)=>({time,i,name:labels[i]})).filter(x=>x.time&&x.time!=='--'&&(x.i!==2||friday)&&(x.i!==1||!friday||times[2]==='--'));
  let upcoming=eventList.map(x=>{const [h,m]=x.time.split(':').map(Number),d=new Date(now);d.setHours(h,m,0,0);return {...x,date:d};}).find(x=>x.date>now);
  if(!upcoming){const tomorrow=new Date(now);tomorrow.setDate(tomorrow.getDate()+1);const nextFriday=tomorrow.getDay()===5;upcoming=times.map((time,i)=>({time,i,name:labels[i]})).filter(x=>x.time&&x.time!=='--'&&(x.i!==2||nextFriday)&&(x.i!==1||!nextFriday||times[2]==='--')).map(x=>{const [h,m]=x.time.split(':').map(Number),d=new Date(tomorrow);d.setHours(h,m,0,0);return {...x,date:d};})[0];}
  const name=document.getElementById('general-prayer-next-name'),at=document.getElementById('general-prayer-next-time'),counter=document.getElementById('general-prayer-countdown');
  if(!upcoming){name.textContent='Horaires indisponibles';at.textContent='—';counter.textContent='Temps restant : —';return;}
  name.textContent=upcoming.name;at.textContent=upcoming.time;
  const two=n=>String(n).padStart(2,'0');
  mosqueCountdownHandler=()=>{const parts=new Intl.DateTimeFormat('en-GB',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).reduce((o,x)=>(o[x.type]=x.value,o),{});const current=new Date(+parts.year,+parts.month-1,+parts.day,+parts.hour,+parts.minute,+parts.second);const seconds=Math.max(0,Math.floor((upcoming.date-current)/1000));counter.textContent='Temps restant : '+two(Math.floor(seconds/3600))+':'+two(Math.floor(seconds%3600/60))+':'+two(seconds%60);};
  prayerCards[upcoming.i]?.classList.add('next-prayer');mosqueCountdownHandler();
  setModeLabel('Horaires de jama’a · '+mosque.name+' ('+mosque.town+').');
 }
 mosqueSelect.addEventListener('change',()=>{if(mosqueSelect.value===''){localStorage.removeItem('madinaSelectedMosque');showGeneralMode();if(activeGeneralTimings)renderGeneralNext(activeGeneralTimings);}else{activeMosque=orderedMosques[Number(mosqueSelect.value)]||null;if(activeMosque){localStorage.setItem('madinaSelectedMosque',activeMosque.town+'|'+activeMosque.name);showMosqueMode(activeMosque);}}});

 const tz='Indian/Reunion',savedMethod=localStorage.getItem('madinaPrayerMethod')||'3',savedSchool=localStorage.getItem('madinaPrayerSchool')||'0';
 methodInput.value=savedMethod;schoolInput.value=savedSchool;
 const dateParts=new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()).reduce((o,p)=>(o[p.type]=p.value,o),{});
 dateInput.value=[dateParts.year,dateParts.month,dateParts.day].join('-');
 const two=n=>String(n).padStart(2,'0');
 function currentLocal(){const p=new Intl.DateTimeFormat('en-GB',{timeZone:tz,hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).reduce((o,x)=>(o[x.type]=x.value,o),{});return {h:+p.hour,m:+p.minute,s:+p.second};}
 function renderClock(){const el=document.getElementById('general-prayer-clock');if(!el){if(generalPrayerTimer){clearInterval(generalPrayerTimer);generalPrayerTimer=null;}return;}const n=currentLocal();el.textContent=two(n.h)+':'+two(n.m)+':'+two(n.s);}
 function renderGeneralNext(t){
  const todayNow=new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  const labels={Fajr:'Fadjr',Dhuhr:'Zohr',Asr:'Assr',Maghrib:'Maghrib',Isha:'Icha'};
  const events=['Fajr','Dhuhr','Asr','Maghrib','Isha'].map(k=>{const match=String(t[k]||'').match(/(\d{1,2}):(\d{2})/);return match?{key:k,time:two(match[1])+':'+match[2]+':00',seconds:Number(match[1])*3600+Number(match[2])*60}:null;}).filter(Boolean);
  const isToday=dateInput.value===todayNow,now=currentLocal(),nowSeconds=now.h*3600+now.m*60+now.s;
  let next=isToday?events.find(x=>x.seconds>nowSeconds):null,offset=0;
  if(isToday&&!next){next=events[0]||null;offset=1;}
  const name=document.getElementById('general-prayer-next-name'),at=document.getElementById('general-prayer-next-time'),counter=document.getElementById('general-prayer-countdown');
  host.querySelectorAll('.general-prayer-grid>div').forEach(x=>x.classList.remove('next-prayer'));
  name.textContent=next?labels[next.key]:'Horaires consultés';at.textContent=next?next.time:'—';
  if(next&&isToday){host.querySelector('[data-prayer="'+next.key+'"]')?.classList.add('next-prayer');}
  const update=()=>{if(!isToday||!next){counter.textContent='Temps restant : —';return;}const n=currentLocal(),left=Math.max(0,next.seconds+offset*86400-(n.h*3600+n.m*60+n.s));counter.textContent='Temps restant : '+two(Math.floor(left/3600))+':'+two(Math.floor(left%3600/60))+':'+two(left%60);};
  window.madinaGeneralPrayerCountdown=()=>{update();return counter.textContent;};update();
 }
 async function load(){
  status.textContent='Récupération des horaires calculés…';status.classList.remove('error');
  host.querySelectorAll('.general-prayer-grid>div,.general-sun-grid>div').forEach(x=>x.classList.remove('next-prayer'));
  const [y,m,d]=dateInput.value.split('-');if(!y||!m||!d){status.textContent='Choisis une date valide.';return;}
  const apiDate=[d,m,y].join('-');
  const url='https://api.aladhan.com/v1/timingsByCity/'+apiDate+'?city=Saint-Denis&country=Reunion&method='+encodeURIComponent(methodInput.value)+'&school='+encodeURIComponent(schoolInput.value);
  try{
   const response=await fetch(url);if(!response.ok)throw new Error('HTTP '+response.status);
   const payload=await response.json();if(payload.code!==200||!payload.data?.timings)throw new Error('Données indisponibles');
   const t=payload.data.timings;
   const keys={Fajr:'Fajr',Dhuhr:'Dhuhr',Asr:'Asr',Maghrib:'Maghrib',Isha:'Isha',Sunrise:'Sunrise',SolarNoon:'SolarNoon',Sunset:'Sunset'};
   Object.entries(keys).forEach(([key,apiKey])=>{const el=host.querySelector('[data-prayer="'+key+'"] strong')||host.querySelector('[data-sun="'+key+'"] strong');if(el){const match=String(t[apiKey]||'').match(/(\d{1,2}):(\d{2})/);el.textContent=match?two(match[1])+':'+match[2]+':00':'--:--:--';}});
   const selected=new Date(dateInput.value+'T12:00:00');
   document.getElementById('general-prayer-date-label').textContent=new Intl.DateTimeFormat('fr-FR',{timeZone:tz,weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(selected);



   const todayNow=new Intl.DateTimeFormat('en-CA',{timeZone:tz,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
   activeGeneralTimings=t;
   if(activeMosque){showMosqueMode(activeMosque);}else{showGeneralMode();}
   status.textContent='Horaires du '+dateInput.value.split('-').reverse().join('/')+' · Calculés pour Saint-Denis, La Réunion.';
  }catch(error){status.textContent='Impossible de récupérer les horaires. Vérifie ta connexion puis réessaie.';status.classList.add('error');document.getElementById('general-prayer-next-name').textContent='Indisponible';document.getElementById('general-prayer-next-time').textContent='--:--:--';}
 }
 document.getElementById('general-prayer-settings').onclick=()=>{settings.hidden=!settings.hidden;};
 document.getElementById('general-prayer-apply').onclick=()=>{localStorage.setItem('madinaPrayerMethod',methodInput.value);localStorage.setItem('madinaPrayerSchool',schoolInput.value);settings.hidden=true;load();};
 dateInput.addEventListener('change',load);
 const remembered=localStorage.getItem('madinaSelectedMosque')||'';
 if(remembered){const index=orderedMosques.findIndex(p=>p.town+'|'+p.name===remembered);if(index>=0){mosqueSelect.value=String(index);activeMosque=orderedMosques[index];}}
 load();renderClock();generalPrayerTimer=setInterval(()=>{renderClock();if(activeMosque&&mosqueCountdownHandler)mosqueCountdownHandler();else if(window.madinaGeneralPrayerCountdown)window.madinaGeneralPrayerCountdown();},1000);
}
function initQiblaPage(){
 const locate=document.getElementById('qibla-locate');if(!locate)return;
 const bearingLabel=document.getElementById('qibla-bearing'),status=document.getElementById('qibla-direction-status'),needle=document.getElementById('qibla-needle'),calibrate=document.getElementById('qibla-calibrate');
 let qiblaBearing=null,heading=null,orientationStarted=false;
 const kaaba={lat:21.422487,lng:39.826206};
 const toRad=x=>x*Math.PI/180,toDeg=x=>x*180/Math.PI;
 function calculateBearing(lat,lng){
  const p1=toRad(lat),p2=toRad(kaaba.lat),dl=toRad(kaaba.lng-lng);
  const y=Math.sin(dl)*Math.cos(p2),x=Math.cos(p1)*Math.sin(p2)-Math.sin(p1)*Math.cos(p2)*Math.cos(dl);
  return (toDeg(Math.atan2(y,x))+360)%360;
 }
 function update(){
  if(qiblaBearing===null)return;
  bearingLabel.textContent=Math.round(qiblaBearing)+'°';
  if(heading===null){needle.style.transform='rotate('+qiblaBearing+'deg)';return;}
  needle.style.transform='rotate('+(qiblaBearing-heading)+'deg)';
  status.textContent='Position trouvée. Tournez votre téléphone jusqu’à ce que la flèche pointe vers le haut.';
 }
 function onOrientation(event){
  let h=null;
  if(typeof event.webkitCompassHeading==='number')h=event.webkitCompassHeading;
  else if(typeof event.alpha==='number')h=(360-event.alpha)%360;
  if(h!==null){heading=h;update();}
 }
 async function startCompass(){
  if(orientationStarted)return;
  try{
   if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function'){
    const permission=await DeviceOrientationEvent.requestPermission();
    if(permission!=='granted'){status.textContent='Autorisation de la boussole refusée. Vous pouvez tout de même lire l’angle de la Qibla.';return;}
   }
   if(!('DeviceOrientationEvent'in window)){status.textContent='La boussole n’est pas prise en charge par cet appareil. Utilisez l’angle affiché.';return;}
   window.addEventListener('deviceorientation',onOrientation,true);
   orientationStarted=true;
   status.textContent='Boussole activée. Tenez le téléphone à plat.';
  }catch(error){status.textContent='Impossible d’activer la boussole. Vérifiez les autorisations de votre téléphone.';}
 }
 locate.addEventListener('click',()=>{
  if(!navigator.geolocation){status.textContent='La géolocalisation n’est pas disponible sur cet appareil.';return;}
  locate.disabled=true;locate.textContent='Localisation en cours…';status.textContent='Recherche de votre position…';
  navigator.geolocation.getCurrentPosition(async position=>{
   qiblaBearing=calculateBearing(position.coords.latitude,position.coords.longitude);
   update();locate.disabled=false;locate.textContent='Actualiser ma position';
   status.textContent='Votre position a été trouvée. Activez la boussole pour orienter la flèche en direct.';
   calibrate.hidden=false;
   await startCompass();
  },error=>{
   locate.disabled=false;locate.textContent='Réessayer';
   status.textContent=error.code===1?'Autorisez la localisation dans les réglages de votre navigateur pour calculer la Qibla.':'Position introuvable. Vérifiez votre connexion et réessayez.';
  },{enableHighAccuracy:true,timeout:15000,maximumAge:60000});
 });
 calibrate.addEventListener('click',startCompass);
}
async function loadParentContactForm(){
 const role=(window.madinaProfile?.role||'').toLowerCase();
 const panel=document.getElementById('parent-contact-dashboard');
 if(!panel)return;
 panel.hidden=!role.includes('parent');
 if(panel.hidden)return;
 const client=window.madinaSupabase;
 if(!client)return;
 const form=document.getElementById('parent-contact-form');
 const status=document.getElementById('parent-contact-status');
 const {data:userData}=await client.auth.getUser();
 if(!userData?.user)return;
 const {data,error}=await client.from('parent_contact_details').select('first_name,last_name,phone,email').eq('parent_id',userData.user.id).maybeSingle();
 if(error){status.textContent='Impossible de charger tes coordonnées pour le moment.';return;}
 if(data)Object.entries(data).forEach(([key,value])=>{if(form.elements[key])form.elements[key].value=value||'';});
 form.onsubmit=async event=>{
  event.preventDefault();
  const button=form.querySelector('button[type="submit"]');
  button.disabled=true;button.textContent='Enregistrement…';
  const values=Object.fromEntries(new FormData(form).entries());
  const result=await client.from('parent_contact_details').upsert({parent_id:userData.user.id,...values,updated_at:new Date().toISOString()},{onConflict:'parent_id'});
  button.disabled=false;button.textContent='Enregistrer mes coordonnées';
  status.textContent=result.error?'Enregistrement impossible. Réessaie dans un instant.':'Tes coordonnées ont été enregistrées. Les professeurs concernés seront informés.';
 };
}
async function loadTeacherParentContacts(){
 const host=document.getElementById('teacher-parent-contacts');
 if(!host)return;
 const client=window.madinaSupabase;
 if(!client){host.textContent='Connexion à la base de données indisponible.';return;}
 host.textContent='Chargement des coordonnées…';
 const results=await Promise.all([
  client.from('parent_contact_details').select('parent_id,first_name,last_name,phone,email,updated_at').order('last_name'),
  client.from('parent_contact_notifications').select('id').eq('is_read',false)
 ]);
 const contacts=results[0].data,error=results[0].error,notices=results[1].data;
 if(error){host.textContent='Impossible de charger les coordonnées. Vérifie que ton compte enseignant est bien affecté à une classe.';return;}
 if(!contacts?.length){host.innerHTML='<div class="empty">Aucune coordonnée de parent disponible pour tes classes pour le moment.</div>';return;}
 host.innerHTML=(notices?.length?'<div class="notice">'+notices.length+' nouvelle(s) notification(s) de coordonnées.</div>':'')+contacts.map(c=>'<article class="card"><h3>'+escapeContact(c.first_name)+' '+escapeContact(c.last_name)+'</h3><p>☎ '+escapeContact(c.phone)+'</p><p>✉ '+escapeContact(c.email)+'</p><small>Mis à jour : '+new Date(c.updated_at).toLocaleDateString('fr-FR')+'</small></article>').join('');
 
}

async function loadContactNotifications(){
 const host=document.getElementById('madina-notifications');if(!host)return;
 const client=window.madinaSupabase;if(!client){host.textContent='Notifications indisponibles.';return;}
 const {data:items,error}=await client.from('parent_contact_notifications').select('id,parent_id,notification_type,created_at,is_read').order('created_at',{ascending:false}).limit(30);
 if(error){host.textContent='Impossible de charger les notifications.';return;}
 if(!items?.length){host.innerHTML='<div class="empty">Aucune notification pour le moment.</div>';return;}
 const ids=[...new Set(items.map(x=>x.parent_id))];
 const {data:contacts}=await client.from('parent_contact_details').select('parent_id,first_name,last_name').in('parent_id',ids);
 const names=new Map((contacts||[]).map(x=>[x.parent_id,x.first_name+' '+x.last_name]));
 host.innerHTML=items.map(x=>'<article class="card"><b>'+(x.notification_type==='created'?'Nouvelles coordonnées parent':'Coordonnées parent modifiées')+'</b><p>'+escapeContact(names.get(x.parent_id)||'Un parent')+' a '+(x.notification_type==='created'?'renseigné':'mis à jour')+' ses coordonnées.</p><small>'+new Date(x.created_at).toLocaleString('fr-FR')+'</small>'+(x.is_read?'':' <span class="pill">Nouveau</span>')+'</article>').join('');
 const unread=items.filter(x=>!x.is_read).map(x=>x.id);if(unread.length)await client.from('parent_contact_notifications').update({is_read:true}).in('id',unread);
}
function escapeContact(value){return String(value||'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));}
pages['parent-contacts']={title:'Coordonnées des parents',html:'<h2 class="section-title">Coordonnées des parents</h2><p class="section-sub">Coordonnées communiquées par les parents des élèves de tes classes.</p><div id="teacher-parent-contacts" class="grid"></div>'};


const mosqueData=[
{city:"Saint-Denis",region:"Nord",items:[["Noor-e-Islam","Centre-Ville"],["Ibadat Khana Montreuil","Montreuil"],["Ibadat Khana Yassine","Mazagran"],["Ibadat Khana Bilal","Barachois"],["Ibadat Khana La source","La Source"],["Ibadat Khana Petite ile","Petite-ile"],["Al Madinah","Lataniers"],["Baitoul-Hamd","Moufia"],["Qouwwatoul Islam","Sainte-Clotilde"],["Moussallah zakaria","Cite Ah Soune"],["Moussallah La Montagne","La Montagne"],["La Chaumiere","La Chaumiere"],["ibadat khana Havre de Paix","Sainte-Clotilde"],["Centre Imam Shafi","Bas de la riviere"]]},
{city:"Sainte-Marie",region:"Nord",items:[["Masdjid Sainte-Marie","Centre-Ville"],["Salle de priere de l'aeroport",""],["Bait Al-Beauséjour","Beauséjour"]]},
{city:"Sainte-Suzanne",region:"Nord",items:[["Moussalah Sainte-Suzanne","Centre-Ville"]]},
{city:"Le Port",region:"Ouest",items:[["Kheir ul masadjd","Centre-Ville"],["Quba","Centre-Ville"],["Chafeite","Centre-Ville"],["Masdjid Issa ABDEREMANE","SIDR"],["Nouroul Houda","Rivière des Galets"]]},
{city:"La Possession",region:"Ouest",items:[["Ar-Rahman","Zone industrielle"],["Ibaadat Khana Youssouf","Centre-Ville"]]},
{city:"Saint-Paul",region:"Ouest",items:[["Anwaroul Massadjd","Centre-Ville"],["Ibadat Khana Fatema","L'Etang"],["Ibadat Khana Noor-e-Habibia","Plateau caillou"],["Moussalah Bois de Nefles","Bois de Nefle"]]},
{city:"Saint-Leu",region:"Ouest",items:[["Ibadat Khana St Leu","Centre-Ville"]]},
{city:"Saint-André",region:"Est",items:[["Ahsana-ul-Masdjid","Centre-Ville"],["Ibadat Khana Cambuston","Cambuston"],["Ibadat Khana CCSA",""],["Moussallah Ashabe Soufa","La gare"],["Bani Ibrahim",""]]},
{city:"Bras-Panon",region:"Est",items:[["Ibadat Khana Mounir","Centre-Ville"]]},
{city:"Saint-Benoit",region:"Est",items:[["Mosquee Habibyah","Centre-Ville"],["ibadat khana havre de la paix",""],["Mosquee Al It-Tihad","ZI Bras Fuzil"]]},
{city:"Plaine des Palmistes",region:"Est",items:[["Ibadat Khana Daarous Salam",""]]},
{city:"Cilaos",region:"Sud",items:[["Baitoul khachiine","Centre-Ville"]]},
{city:"Saint-Louis",region:"Sud",items:[["Moubarak","Centre-ville"],["Usmania","Bel air"],["Moussallah Darouss Salam","Palissade"],["Moussallah Souleyman","Roche maigre"],["Moussalah Chafei","Le Gol"]]},
{city:"Saint-Pierre",region:"Sud",items:[["Ibadat Khana Bois d'olives","Bois d'olives"],["Fatimah","Joli Fond"],["Atyaboul Massadjid","Centre-Ville"],["Ibadat Khana Youssouf","La Ravine Blanche"],["Ibadat Khana Hassim","Casabona"],["Ibadat Khana Amina","Terre-Sainte"],["Masdjid Baytous Chafi","Auchan"]]},
{city:"Le Tampon",region:"Sud",items:[["Moussalah Anas Ibn Malik","SIDR 400"],["Noor-ul-islam","Centre-ville"],["Bait oul Hamd","Boulevard lycee"],["Mousallah Aabida","La Chatoire"]]},
{city:"Petite-Île",region:"Sud",items:[["Ibadat Khana Petite Ile","Centre-ville"]]},
{city:"Plaine des Cafres",region:"Sud",items:[["Daroul Ouloum Achrafiyah","28eme Km"],["Moussallah Adam Ibrahim","17eme Km"]]}
];
const mosqueState={region:"Nord",city:"Saint-Denis"};
function renderMosques(){
 const host=document.getElementById("mosque-directory");if(!host)return;
 const regions=["Nord","Ouest","Est","Sud"];
 const safe=v=>String(v||"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
 const count=r=>mosqueData.filter(c=>c.region===r).reduce((n,c)=>n+c.items.length,0);
 const cities=mosqueData.filter(c=>c.region===mosqueState.region);
 if(!cities.some(c=>c.city===mosqueState.city))mosqueState.city=cities[0]?.city||"";
 const current=mosqueData.find(c=>c.city===mosqueState.city);
 host.innerHTML='<div class="mosque-map-card"><div class="mosque-map-heading"><b>La Réunion</b><span>Choisis une zone</span></div><div class="mosque-island" aria-label="Carte schématique de La Réunion divisée en quatre régions">'+
 '<button class="mosque-zone zone-north '+(mosqueState.region==="Nord"?"active":"")+'" data-region="Nord"><b>Nord</b><small>'+count("Nord")+' lieux</small></button>'+
 '<button class="mosque-zone zone-west '+(mosqueState.region==="Ouest"?"active":"")+'" data-region="Ouest"><b>Ouest</b><small>'+count("Ouest")+' lieux</small></button>'+
 '<button class="mosque-zone zone-east '+(mosqueState.region==="Est"?"active":"")+'" data-region="Est"><b>Est</b><small>'+count("Est")+' lieux</small></button>'+
 '<button class="mosque-zone zone-south '+(mosqueState.region==="Sud"?"active":"")+'" data-region="Sud"><b>Sud</b><small>'+count("Sud")+' lieux</small></button></div><p class="mosque-map-note">Carte schématique — sélectionne une région pour afficher ses communes.</p></div>'+
 '<div class="mosque-section"><h3>Communes · '+safe(mosqueState.region)+'</h3><div class="mosque-city-list">'+cities.map(c=>'<button class="mosque-city '+(c.city===mosqueState.city?"active":"")+'" data-city="'+safe(c.city)+'"><span>'+safe(c.city)+'</span><small>'+c.items.length+' lieux</small></button>').join("")+'</div></div>'+
 '<div class="mosque-section"><div class="mosque-list-heading"><div><h3>'+safe(current?.city||"")+'</h3><p>'+(current?.items.length||0)+' lieux répertoriés</p></div><input id="mosque-search" class="field mosque-search" type="search" placeholder="Rechercher une mosquée…" aria-label="Rechercher une mosquée"></div><div id="mosque-results" class="mosque-results">'+(current?.items||[]).map((m,i)=>'<button class="mosque-row" data-mosque="'+i+'"><span><b>'+safe(m[0])+'</b><small>'+(m[1]?safe(m[1]):"Quartier non précisé")+'</small></span><span class="mosque-chevron">›</span></button>').join("")+'</div></div>'+
 '<div id="mosque-detail" class="mosque-detail" hidden></div>'+
 '<div class="mosque-prayer-bar"><span class="mosque-prayer-title">Horaires de prière</span>'+["Fadjr","Zohr","Djoum.","Assr","Icha"].map(p=>'<div><b>'+p+'</b><small>—</small></div>').join("")+'<small class="mosque-prayer-source">Horaires Salah à renseigner / actualiser</small></div>';
 host.querySelectorAll("[data-region]").forEach(b=>b.onclick=()=>{mosqueState.region=b.dataset.region;mosqueState.city="";renderMosques();});
 host.querySelectorAll("[data-city]").forEach(b=>b.onclick=()=>{mosqueState.city=b.dataset.city;renderMosques();});
 const search=host.querySelector("#mosque-search");
 search?.addEventListener("input",()=>{const q=search.value.toLocaleLowerCase("fr");host.querySelectorAll(".mosque-row").forEach(row=>row.hidden=!row.textContent.toLocaleLowerCase("fr").includes(q));});
 host.querySelectorAll("[data-mosque]").forEach(b=>b.onclick=()=>{
  const item=current.items[Number(b.dataset.mosque)];if(!item)return;
  const detail=host.querySelector("#mosque-detail");
  const query=encodeURIComponent([item[0],item[1],current.city,"La Réunion"].filter(Boolean).join(" "));
  detail.hidden=false;
  const tarawihKey="madinaTarawih:"+current.city+":"+item[0],tarawihValue=localStorage.getItem(tarawihKey)||"";detail.innerHTML='<div class="mosque-detail-top"><div><span class="mosque-kicker">FICHE MOSQUÉE</span><h3>'+safe(item[0])+'</h3><p>'+safe(item[1]||"Quartier non précisé")+' · '+safe(current.city)+'</p></div><button class="mosque-close" type="button" aria-label="Fermer">×</button></div><div class="mosque-prayer-card"><b>Horaires de prière</b><p>Horaires Salah non renseignés pour ce lieu. Ils seront ajoutés après vérification.</p><div class="mosque-prayer-times">'+["Fadjr","Zohr","Djoum.","Assr","Icha"].map(p=>'<span><b>'+p+'</b><small>—</small></span>').join("")+'</div></div><section class="mosque-tarawih-field"><h4>Tarawih pendant Ramadan</h4><label>Heure de début <input class="field" id="mosque-tarawih-time" type="time" value="'+safe(tarawihValue)+'"></label><button class="action" id="mosque-tarawih-save" type="button">Enregistrer l’horaire</button><small>Enregistré uniquement sur cet appareil. Confirme l’horaire auprès de la mosquée.</small></section><a class="mosque-maps-link" href="https://www.google.com/maps/search/?api=1&query='+query+'" target="_blank" rel="noopener noreferrer">⌖ Ouvrir dans Google Maps</a>';detail.querySelector("#mosque-tarawih-save").onclick=()=>{const v=detail.querySelector("#mosque-tarawih-time").value;if(v){localStorage.setItem(tarawihKey,v);detail.querySelector("#mosque-tarawih-save").textContent="✓ Horaire enregistré";}};
  detail.querySelector(".mosque-close").onclick=()=>detail.hidden=true;
  detail.scrollIntoView({behavior:"smooth",block:"nearest"});
 });
}

function wireDuaAudio(){
 const hosts=[...document.querySelectorAll('#page-content .dua-list')];const host=hosts[0];if(!host||host.dataset.audioReady==='1')return;hosts.forEach(list=>list.dataset.audioReady='1');
 if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window)){const note=document.createElement('p');note.className='notice';note.textContent='La lecture audio dépend des voix arabes installées sur ton appareil et de ton navigateur.';host.prepend(note);return;}
 const state={stopped:false,rate:1,repeats:1,loop:false};
 const controls=document.createElement('section');controls.className='quran-settings-bottom dua-audio-settings';
 controls.innerHTML='<h3>🎧 Lecture des douas et des Kalimas</h3><p class="muted">Écoute chaque invocation, toute la liste ou le texte arabe que tu surlignes avec ta souris.</p><div class="quran-audio-controls"><button type="button" class="primary" data-dua-play-all>▶ Tout écouter</button><button type="button" class="action" data-dua-play-selection>▶ Lire la sélection</button><button type="button" class="action" data-dua-stop>■ Arrêter</button><label>Répéter <select class="field" data-dua-repeat><option value="1">1 fois</option><option value="2">2 fois</option><option value="3">3 fois</option><option value="4">4 fois</option><option value="5">5 fois</option></select></label><label>Vitesse <select class="field" data-dua-speed><option value="0.5">0,5×</option><option value="0.75">0,75×</option><option value="1" selected>1×</option><option value="1.25">1,25×</option><option value="1.5">1,5×</option></select></label><label class="quran-translation-toggle"><input type="checkbox" data-dua-loop> Lecture en boucle</label></div><p class="muted" data-dua-status role="status">Sélectionne un texte arabe ou lance une invocation.</p>';
 host.parentElement.insertBefore(controls,host);
 const status=controls.querySelector('[data-dua-status]'),repeat=controls.querySelector('[data-dua-repeat]'),speed=controls.querySelector('[data-dua-speed]'),loop=controls.querySelector('[data-dua-loop]');
 const cards=hosts.flatMap(list=>[...list.querySelectorAll('details')]);
 cards.forEach((card,index)=>{const arabic=card.querySelector('.quran-arabic-verse');if(!arabic)return;const button=document.createElement('button');button.type='button';button.className='action dua-item-play';button.textContent='▶ Écouter cette invocation';button.addEventListener('click',()=>play([arabic.textContent],card.querySelector('summary')?.textContent||'Invocation'));card.insertBefore(button,arabic);});
 function speak(text){return new Promise((resolve,reject)=>{const utterance=new SpeechSynthesisUtterance(text);utterance.lang='ar-SA';utterance.rate=state.rate;utterance.onend=resolve;utterance.onerror=e=>e.error==='canceled'?resolve():reject(e);window.speechSynthesis.speak(utterance);});}
 async function play(texts,label){
  const clean=texts.map(x=>String(x||'').trim()).filter(Boolean);if(!clean.length){status.textContent='Aucun texte arabe à lire.';return;}
  window.speechSynthesis.cancel();state.stopped=false;state.rate=Number(speed.value)||1;state.repeats=Number(repeat.value)||1;state.loop=loop.checked;status.textContent='Lecture : '+label;
  try{do{for(let r=0;r<state.repeats;r++){for(const text of clean){if(state.stopped)return;await speak(text);}}}while(state.loop&&!state.stopped);status.textContent=state.stopped?'Lecture arrêtée.':'Lecture terminée.';}catch(e){status.textContent='La voix arabe n’est pas disponible sur cet appareil.';}
 }
 controls.querySelector('[data-dua-play-all]').addEventListener('click',()=>play(cards.map(card=>card.querySelector('.quran-arabic-verse')?.textContent),'toutes les douas et Kalimas'));
 controls.querySelector('[data-dua-play-selection]').addEventListener('click',()=>{const selection=window.getSelection();const text=selection&&!selection.isCollapsed?selection.toString().trim():'';if(!text){status.textContent='Surligne d’abord le texte arabe avec ta souris.';return;}play([text],'ta sélection');});
 controls.querySelector('[data-dua-stop]').addEventListener('click',()=>{state.stopped=true;state.loop=false;window.speechSynthesis.cancel();status.textContent='Lecture arrêtée.';});
}

function wireIslamicAssistant(){
 const root=document.querySelector('.islamic-assistant');if(!root||root.dataset.ready==='1')return;root.dataset.ready='1';
 const form=root.querySelector('#islamic-chat-form'),input=root.querySelector('#islamic-chat-input'),send=root.querySelector('#islamic-chat-send'),messages=root.querySelector('#islamic-chat-messages'),status=root.querySelector('#islamic-chat-status');
 const history=[];
 function addMessage(role,text,sources=[]){
  const article=document.createElement('article');article.className='islamic-chat-message '+role;
  const heading=document.createElement('b');heading.textContent=role==='user'?'Toi':'Assistant islamique';article.appendChild(heading);
  const paragraph=document.createElement('p');paragraph.textContent=text;article.appendChild(paragraph);
  if(role==='assistant'&&sources.length){const sourceBox=document.createElement('div');sourceBox.className='islamic-chat-sources';const label=document.createElement('b');label.textContent='Sources consultées';sourceBox.appendChild(label);sources.forEach(source=>{if(!source?.url||!/^https:\/\//i.test(source.url))return;const link=document.createElement('a');link.href=source.url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=source.title||source.url;sourceBox.appendChild(link);});if(sourceBox.querySelectorAll('a').length)article.appendChild(sourceBox);}
  messages.appendChild(article);messages.scrollTop=messages.scrollHeight;
 }
 function answerIslamic(question){
  const q=String(question||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
  const pillars=/(cinq.{0,12}piliers|5.{0,12}piliers|piliers.{0,12}islam|premier pilier|deuxieme pilier|troisieme pilier|quatrieme pilier|cinquieme pilier|approfondi.{0,20}pilier|explique.{0,20}pilier|detail.{0,20}pilier)/.test(q);
  if(pillars){
   if(/\b(salam|assalamu|alaykoum|bonjour|bonsoir)\b/.test(q))return {text:'Wa alaykoum salam wa rahmatoullahi wa barakatouh !'};
   if(/(combien|quels sont|liste|nomme|citer|enumere)/.test(q)&&!/(explique|detail|approfond|developpe|tout savoir)/.test(q))return {text:'Les cinq piliers de l’islam sont : 1) la shahada, attestation de foi ; 2) la salat, les cinq prières quotidiennes ; 3) la zakat, l’aumône obligatoire ; 4) le sawm, le jeûne de Ramadan ; 5) le Hajj, le pèlerinage à La Mecque pour celui qui en a la capacité. Ils sont décrits dans le hadith de Ibn Umar : Sahih al-Bukhari 8 et Sahih Muslim 16.'};
   return {text:`LES CINQ PILIERS DE L’ISLAM\n\nLes cinq piliers sont les principaux actes qui structurent la pratique de l’islam. Le Prophète Muhammad ﷺ les a comparés aux fondations sur lesquelles l’islam est bâti. Référence : hadith rapporté par Ibn Umar, Sahih al-Bukhari 8 et Sahih Muslim 16.\n\n1. LA SHAHADA — L’ATTESTATION DE FOI\n\nEn arabe : أشهد أن لا إله إلا الله وأشهد أن محمداً رسول الله\nTranslittération : Ash-hadu an lâ ilâha illa Allah, wa ash-hadu anna Muhammadan rasûlu Allah.\nSens : « J’atteste qu’aucune divinité ne mérite l’adoration sauf Allah, et j’atteste que Muhammad est le Messager d’Allah. »\nElle exprime le cœur de la foi musulmane : adorer Allah seul, sans rien Lui associer, et reconnaître Muhammad ﷺ comme Son messager. Ce n’est pas seulement une phrase à prononcer : elle doit être comprise, acceptée et vécue avec sincérité. La première partie affirme le tawhid (unicité d’Allah) ; la seconde implique de croire au message du Prophète et de suivre son enseignement.\n\n2. LA SALAT — LES CINQ PRIÈRES\n\nLe musulman accomplit cinq prières obligatoires chaque jour : Fajr (2 unités/rak‘at), Dhuhr (4), Asr (4), Maghrib (3) et Isha (4). Les horaires sont liés au mouvement du soleil. La prière comprend notamment la purification, l’orientation vers la Qibla, l’intention, la récitation, l’inclinaison (roukou‘) et la prosternation (soudjoud). La sourate Al-Fatiha occupe une place essentielle dans la prière. La prière rappelle Allah régulièrement et structure la journée. Le Coran ordonne d’accomplir la prière, notamment en 2:43 et 4:103. Les détails de certaines positions, récitations et règles peuvent varier entre écoles juridiques.\n\n3. LA ZAKAT — L’AUMÔNE OBLIGATOIRE\n\nLa zakat est un droit dû sur certains biens lorsque les conditions religieuses sont réunies. Elle purifie les biens et aide des catégories de bénéficiaires définies dans le Coran (9:60). Pour l’argent et l’épargne, on évoque souvent un taux de 2,5 % lorsque le nisab (seuil minimum) est atteint et que les conditions de durée (hawl) sont remplies. Attention : les règles ne sont pas identiques pour toutes les catégories de biens ; les récoltes, le bétail, les marchandises et certaines situations ont des règles propres. Le calcul du nisab dépend notamment de la référence à l’or ou à l’argent et des avis suivis. Il faut donc vérifier son cas auprès d’une personne compétente. La zakat n’est pas la même chose que la sadaqa, qui est une aumône volontaire.\n\n4. LE SAWM — LE JEÛNE DE RAMADAN\n\nPendant le mois de Ramadan, le musulman adulte et capable s’abstient, avec l’intention, de ce qui invalide le jeûne depuis l’aube véritable jusqu’au coucher du soleil. Le jeûne est aussi une école de patience, de maîtrise de soi, de gratitude et de piété. Le Coran présente son obligation en 2:183–185. Des dispenses et règles existent notamment pour la maladie, le voyage, les menstruations, la grossesse ou d’autres situations ; leurs conséquences (rattrapage, compensation, etc.) dépendent du cas et parfois des écoles. Il ne faut pas donner une règle personnelle sans connaître la situation : demander à un enseignant qualifié.\n\n5. LE HAJJ — LE PÈLERINAGE À LA MECQUE\n\nLe Hajj se déroule à des dates précises du mois de Dhul-Hijja, à La Mecque et dans ses lieux saints. Il est obligatoire une fois dans la vie pour le musulman qui en a la capacité physique et financière et dont la situation permet le voyage en sécurité. Parmi ses rites figurent l’ihram (état rituel et intention), la station à Arafat, le passage à Muzdalifa, les rites à Mina, le tawaf autour de la Kaaba et le sa‘i entre Safa et Marwa. L’ordre et les détails pratiques doivent être appris auprès d’un guide fiable. Le Coran mentionne le pèlerinage en 3:97 et 2:196–203. La ‘Umra (petit pèlerinage) est distincte du Hajj.\n\nCOMMENT LES CINQ PILIERS SE COMPLÈTENT\n\nLa shahada est le fondement de la foi ; la salat entretient le lien quotidien avec Allah ; la zakat fait vivre la solidarité et le partage ; le jeûne éduque la patience et la conscience d’Allah ; le Hajj rassemble les croyants dans un grand acte d’adoration. Les piliers ne résument pas toute la religion : la foi comprend aussi les croyances, le bon comportement, la justice, la miséricorde et les droits d’autrui.\n\nSOURCES PRINCIPALES À ÉTUDIER\n• Hadith des cinq piliers : Sahih al-Bukhari 8 ; Sahih Muslim 16.\n• Zakat et bénéficiaires : Coran 9:60.\n• Jeûne de Ramadan : Coran 2:183–185.\n• Hajj : Coran 3:97 et 2:196–203.\n• Prière : Coran 2:43 et 4:103.\n\nAPPROFONDISSEMENT : CE QU’IL FAUT AUSSI COMPRENDRE

A. LA SHAHADA : SES CONSÉQUENCES DANS LA VIE
La shahada est une parole de foi qui engage le cœur, la langue et les actes. Le tawhid signifie réserver à Allah l’adoration et reconnaître qu’Il est unique. Le musulman apprend à invoquer Allah, à placer sa confiance en Lui tout en prenant les moyens permis, à Lui demander pardon et à éviter l’ostentation. Reconnaître Muhammad ﷺ comme Messager signifie croire à ce qu’il a transmis de la révélation et respecter sa Sunna. Cela ne signifie pas que chaque musulman ne commet jamais de faute : la personne apprend, se repent et cherche à s’améliorer. Il faut éviter de juger la foi intérieure d’une personne ou de déclarer quelqu’un mécréant à la légère ; ces questions sont graves et relèvent de savants qualifiés.

B. LA SALAT : PRÉPARATION, PILIERS ET RECUEILLEMENT
La prière a des conditions avant de commencer et des éléments à accomplir pendant celle-ci. La purification peut se faire par le woudou lorsque celui-ci est requis ; le ghusl est requis dans certaines situations ; le tayammum existe lorsque l’eau ne peut pas être utilisée selon ses conditions. Le musulman vérifie l’entrée de l’horaire, s’oriente vers la Qibla et prie avec des vêtements et un endroit propres.
Pendant la prière, il se tient debout s’il le peut, récite, s’incline, se redresse et se prosterne avec tranquillité. Il apprend progressivement Al-Fatiha, les paroles du roukou‘ et du soudjoud, le tachahhoud et le salâm. La tranquillité dans les mouvements est importante : la prière n’est pas une course. Les règles détaillées concernant les actes obligatoires, recommandés, les oublis et la réparation de la prière varient selon les écoles. En cas d’erreur, il vaut mieux demander à son enseignant plutôt que recommencer sans cesse par doute.
Les cinq prières obligatoires sont distinctes des prières volontaires comme les rawatib, le witr ou le tahajjud. La prière du vendredi possède ses propres règles. Une personne malade prie selon ses capacités et les règles applicables.

C. LA ZAKAT : BIENS, CALCUL ET BONNE DISTRIBUTION
Il faut d’abord identifier la catégorie de richesse : argent liquide, compte bancaire, or, argent métal, marchandises destinées au commerce, récoltes ou bétail. Chaque catégorie peut avoir son propre seuil, taux et calendrier. Le taux de 2,5 % ne doit donc pas être appliqué mécaniquement à tout ce qu’une personne possède. Le nisab est le seuil minimum ; le hawl est une durée d’une année lunaire applicable à de nombreux biens, mais pas à tous. Les revenus, les dettes, les biens personnels utilisés au quotidien et les placements peuvent demander une analyse spécifique.
La zakat doit être donnée avec une intention correcte et remise à des bénéficiaires admissibles. On ne la confond pas avec un cadeau, une taxe ou une simple donation. Il est important de vérifier la fiabilité d'une association et de s'assurer que les fonds sont distribués conformément aux règles. Le Coran 9:60 énumère les catégories de bénéficiaires. Pour un calcul exact, utiliser un calculateur reconnu et demander conseil à une personne compétente, en indiquant clairement les biens concernés.

D. LE JEÛNE : CE QUI L’ANNULE ET LES OBJECTIFS
Le jeûne commence à l’aube véritable et se termine au coucher du soleil. Manger ou boire volontairement pendant la journée de jeûne invalide le jeûne selon les règles générales. Il existe d’autres questions plus techniques — médicaments, injections, vomissements, oubli, saignements ou situations médicales — pour lesquelles les avis peuvent différer. Une personne ne doit pas mettre sa santé en danger : elle demande conseil à un professionnel de santé et à un savant ou enseignant qualifié.
Le jeûne enseigne la taqwa, la patience, la gratitude et la maîtrise de soi. Il ne faut pas seulement éviter la nourriture : il faut aussi protéger sa langue, son regard et son comportement. Le suhur est un repas béni avant l’aube ; l’iftar est la rupture après le coucher du soleil. Ramadan est aussi le mois de la révélation du Coran. La nuit du Destin est meilleure que mille mois selon la sourate 97. Les personnes dispensées ne doivent pas être culpabilisées : elles suivent les règles adaptées à leur situation.

E. LE HAJJ : LES TROIS FORMES ET LA PRÉPARATION
Les trois formes connues du Hajj sont Ifrad (Hajj seul), Qiran (Hajj et ‘Umra réunis dans un même ihram) et Tamattu‘ (accomplir la ‘Umra puis sortir de l’ihram avant de reprendre l’ihram pour le Hajj, selon les conditions). Elles ont des règles différentes, notamment concernant le sacrifice.
Le pèlerin apprend les limites des lieux sacrés, les horaires des rites, les interdits de l’ihram et les obligations avant de voyager. Il prépare ses documents, sa santé, ses moyens financiers et son comportement. Il évite de gêner ou de pousser les autres, car préserver les personnes est essentiel. Le jour d’Arafat est un moment central du Hajj ; le pèlerin invoque Allah et se repent. Les rites ont un ordre et des règles détaillés : un guide qualifié est indispensable pour les apprendre correctement.

F. ERREURS FRÉQUENTES À ÉVITER
• Dire que les cinq piliers sont les six piliers de la foi : ce sont deux listes différentes.
• Croire que la sadaqa volontaire remplace automatiquement la zakat obligatoire : ce n’est pas le cas.
• Penser que le jeûne consiste uniquement à ne pas manger : le comportement et l’intention comptent aussi.
• Croire que le Hajj est obligatoire chaque année : il est obligatoire une fois dans la vie pour la personne qui en a la capacité.
• Appliquer un avis juridique trouvé en ligne à une situation personnelle sans vérifier son contexte.
• Inventer une parole du Prophète ﷺ ou attribuer un hadith à un recueil sans vérifier sa référence.

G. MINI-ÉVALUATION AVEC RÉPONSES
1. Quel est le sens du tawhid ? L’unicité d’Allah et le fait de Lui réserver l’adoration.
2. Combien de prières obligatoires y a-t-il ? Cinq : Fajr, Dhuhr, Asr, Maghrib et Isha.
3. Que signifie nisab ? Le seuil minimum de richesse à partir duquel la zakat peut devenir obligatoire lorsque les autres conditions sont réunies.
4. Quel est l’objectif mentionné en Coran 2:183 ? Développer la piété (taqwa).
5. Quel est le jour central du Hajj ? La station à Arafat, le 9 Dhul-Hijja.
6. La ‘Umra est-elle identique au Hajj ? Non, c’est un pèlerinage distinct avec des rites et un calendrier différents.

Pour approfondir encore, étudie chaque pilier séparément avec ton professeur, puis vérifie les versets dans le Coran et les hadiths dans des éditions fiables.\n\nCette réponse est un cours général, pas une fatwa. Des détails peuvent différer selon les écoles juridiques et les situations personnelles. Pour apprendre les rites correctement ou trancher un cas précis, demande à ton professeur ou à un imam qualifié.`};
  }
  if(/\b(salam|assalamu|alaykoum|bonjour|bonsoir)\b/.test(q))return {text:'Wa alaykoum salam wa rahmatoullahi wa barakatouh ! Je peux t’aider à apprendre les bases de l’islam.'};
  if(/(ablution|woudou|wudu|faire les ablutions)/.test(q))return {text:'Les grandes étapes des ablutions (woudou) sont : avoir l’intention, laver le visage, laver les bras jusqu’aux coudes, passer les mains mouillées sur la tête, laver les pieds jusqu’aux chevilles, en respectant l’ordre enseigné. Le verset de référence est le Coran, sourate Al-Ma’ida (5), verset 6. Pour les détails et les différences entre écoles, demande à ton professeur.'};
  if(/(fatiha|al fatihah|sourate 1)/.test(q))return {text:'Al-Fatiha est la première sourate du Coran. Elle comporte sept versets et est récitée dans chaque unité de prière. Elle commence par « Bismi-Llahi r-Rahmani r-Rahim » et loue Allah, le Seigneur des mondes, avant de demander à être guidé sur le droit chemin. Référence : Coran, sourate 1.'};
  if(/(coran|quran|hadith|islam|musulman|allah|muhammad|prophete|doua|invocation)/.test(q))return {text:'Je n’ai pas encore de réponse islamique suffisamment vérifiée pour cette question. Essaie une question sur les piliers de l’islam, les ablutions, la prière, Ramadan, la zakat ou le Hajj, ou demande à ton professeur.'};
  return {text:'Je ne peux pas répondre, je suis là uniquement pour des raisons islamiques.'};
 }
 async function ask(question){
  const clean=String(question||'').trim();if(!clean||send.disabled)return;
  addMessage('user',clean);input.value='';send.disabled=true;send.textContent='Réponse…';status.textContent='Recherche dans les réponses islamiques préparées…';
  await new Promise(resolve=>setTimeout(resolve,250));
  const result=answerIslamic(clean);addMessage('assistant',result.text);status.textContent='Assistant gratuit : réponses islamiques préparées. Pour une fatwa ou une situation personnelle, demande conseil à un imam ou à un enseignant qualifié.';
  send.disabled=false;send.textContent='Envoyer';input.focus();
 }
 form.addEventListener('submit',event=>{event.preventDefault();ask(input.value);});
 root.querySelectorAll('[data-islamic-prompt]').forEach(button=>button.addEventListener('click',()=>{input.value=button.dataset.islamicPrompt;ask(input.value);}));
 input.addEventListener('keydown',event=>{if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();form.requestSubmit();}});
}

function wireQuran(){
 const root=document.querySelector('.quran-reader-page');if(!root||root.dataset.ready==='1')return;root.dataset.ready='1';
 const $=id=>document.getElementById(id);
 const title=$('quran-surah-title'),meta=$('quran-surah-meta'),status=$('quran-reader-status'),verses=$('quran-verses');
 const font=$('quran-font-choice'),size=$('quran-font-size'),translation=$('quran-show-translation');
 const audio=$('quran-audio'),playAudio=$('quran-play-audio'),playSelection=$('quran-play-selection'),stopAudio=$('quran-stop-audio'),repeatCount=$('quran-repeat-count'),speedChoice=$('quran-audio-speed'),loopAudio=$('quran-loop-audio');
 const surahSelect=$('quran-surah-select');
 const pageNumber=$('quran-page-number'),locationLabel=$('quran-location-label');
 const prev=$('quran-prev'),next=$('quran-next');
 const pagePrev=$('quran-page-prev'),pageNext=$('quran-page-next');
 const cache=new Map();let surahs=[],currentSurah=1,currentPage=1,mode='all',currentItems=[];
 const savedFont=localStorage.getItem('madinaQuranFont');if(savedFont)font.value=savedFont;
 const savedSize=localStorage.getItem('madinaQuranFontSize');if(savedSize)size.value=savedSize;
 const savedTranslation=localStorage.getItem('madinaQuranTranslation');if(savedTranslation!==null)translation.checked=savedTranslation!=='false';
 function applyPreferences(){verses.style.setProperty('--quran-font',font.value);verses.style.setProperty('--quran-font-size',size.value+'px');root.classList.toggle('translation-hidden',!translation.checked);localStorage.setItem('madinaQuranFont',font.value);localStorage.setItem('madinaQuranFontSize',size.value);localStorage.setItem('madinaQuranTranslation',String(translation.checked));}
 font.addEventListener('change',applyPreferences);size.addEventListener('input',applyPreferences);translation.addEventListener('change',applyPreferences);
 async function api(path){const res=await fetch('https://api.alquran.cloud/v1/'+path);if(!res.ok)throw new Error('HTTP '+res.status);const json=await res.json();if(json.code!==200)throw new Error('Source response invalid');return json.data;}
 async function getSurah(n){if(cache.has('s'+n))return cache.get('s'+n);const data=await api('surah/'+n+'/editions/quran-uthmani,fr.hamidullah');const ar=data.find(x=>x.edition?.identifier==='quran-uthmani'),fr=data.find(x=>x.edition?.identifier==='fr.hamidullah');if(!ar?.ayahs||!fr?.ayahs)throw new Error('Éditions indisponibles');const out={ar,fr};cache.set('s'+n,out);return out;}
 function fillSurahSelect(select){select.replaceChildren();surahs.forEach(s=>{const o=document.createElement('option');o.value=s.number;o.textContent=s.number+'. '+s.englishName+' — '+s.name;select.appendChild(o);});}
 function render(items,continuous=false){verses.replaceChildren();currentItems=items;if(continuous){const page=document.createElement('article');page.className='quran-mushaf-page';const arabic=document.createElement('p');arabic.className='quran-mushaf-arabic';arabic.dir='rtl';arabic.lang='ar';items.forEach((item,index)=>{const word=document.createElement('span');word.className='quran-ayah-text';word.dataset.ayahNumber=String(item.number||'');word.textContent=item.ar;arabic.appendChild(word);const marker=document.createElement('span');marker.className='quran-ayah-marker';marker.setAttribute('aria-label','Verset '+(index+1));marker.textContent='۝'+String(index+1).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[Number(d)]);arabic.appendChild(marker);arabic.appendChild(document.createTextNode(' '));});page.appendChild(arabic);const translations=document.createElement('div');translations.className='quran-page-translations';items.forEach((item,index)=>{const line=document.createElement('p');line.className='quran-french-verse';line.lang='fr';const number=document.createElement('b');number.textContent=(index+1)+'. ';line.append(number,document.createTextNode(item.fr||'Traduction indisponible.'));translations.appendChild(line);});page.appendChild(translations);verses.appendChild(page);return;}items.forEach(item=>{const card=document.createElement('article');card.className='quran-ayah';card.dataset.ayahNumber=String(item.number||'');const label=document.createElement('div');label.className='quran-ayah-label';label.textContent=item.label;const ar=document.createElement('p');ar.className='quran-arabic-verse';ar.dataset.ayahNumber=String(item.number||'');ar.dir='rtl';ar.lang='ar';ar.textContent=item.ar;const fr=document.createElement('p');fr.className='quran-french-verse';fr.lang='fr';fr.textContent=item.fr||'Traduction indisponible.';card.append(label,ar,fr);verses.appendChild(card);});}
 function loading(message){status.hidden=false;status.textContent=message;}
 function done(){status.hidden=true;}
 function showError(err){console.error('[Madrassah] Quran error',err);loading('Impossible de charger ce contenu. Vérifie ta connexion puis réessaie.');}
 async function openSurah(n){if(!n||n<1||n>114)return;mode='surah';currentSurah=n;surahSelect.value=String(n);const info=surahs[n-1];title.textContent=info.englishName+' · '+info.name;meta.textContent=info.numberOfAyahs+' versets · '+(info.revelationType==='Meccan'?'Mecquoise':'Médinoise');locationLabel.textContent='Sourate '+n;loading('Chargement de la sourate…');try{const d=await getSurah(n);render(d.ar.ayahs.map((x,i)=>({label:'Sourate '+n+' · Verset '+x.numberInSurah,number:x.number,ar:x.text,fr:d.fr.ayahs[i]?.text})),true);done();prev.disabled=n===1;next.disabled=n===114;}catch(e){showError(e);}}
 async function openPage(n){if(!n||n<1||n>604){loading('Le numéro de page doit être compris entre 1 et 604.');return;}mode='all';currentPage=n;pageNumber.value=n;localStorage.setItem('madinaQuranLastPage',String(n));title.textContent='Page '+n+' / 604';meta.textContent='Mushaf · page '+n;locationLabel.textContent='Page '+n;loading('Chargement de la page…');pagePrev.disabled=n===1;pageNext.disabled=n===604;try{const [ar,fr]=await Promise.all([api('page/'+n+'/quran-uthmani'),api('page/'+n+'/fr.hamidullah')]);if(!ar?.ayahs?.length)throw new Error('Page indisponible');render(ar.ayahs.map((x,i)=>({label:'Page '+n+' · '+(surahs[x.surah?.number-1]?.englishName||'Sourate')+' · Verset '+x.numberInSurah,number:x.number,ar:x.text,fr:fr?.ayahs?.[i]?.text})),true);done();prev.disabled=n===1;next.disabled=n===604;}catch(e){showError(e);}}
 function setMode(nextMode){mode=nextMode;document.querySelectorAll('[data-quran-mode]').forEach(b=>b.classList.toggle('active',b.dataset.quranMode===nextMode));$('quran-all-controls').hidden=nextMode!=='all';$('quran-surah-controls').hidden=nextMode!=='surah';if(nextMode==='all')openPage(currentPage);if(nextMode==='surah')openSurah(currentSurah);}
 document.querySelectorAll('[data-quran-mode]').forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.quranMode)));
 $('quran-page-open').addEventListener('click',()=>openPage(Number(pageNumber.value)));pagePrev.addEventListener('click',()=>openPage(currentPage-1));pageNext.addEventListener('click',()=>openPage(currentPage+1));
 $('quran-surah-open').addEventListener('click',()=>openSurah(Number(surahSelect.value)));
 prev.addEventListener('click',()=>{if(mode==='surah')openSurah(currentSurah-1);else openPage(currentPage-1);});
 next.addEventListener('click',()=>{if(mode==='surah')openSurah(currentSurah+1);else openPage(currentPage+1);});
 let audioStopRequested=false;
 function selectedAyahs(){
  const selection=window.getSelection();
  if(!selection||selection.isCollapsed||!selection.rangeCount)return [];
  const range=selection.getRangeAt(0),numbers=new Set();
  verses.querySelectorAll('[data-ayah-number]').forEach(node=>{
   try{if(range.intersectsNode(node)){const n=Number(node.dataset.ayahNumber);if(n)numbers.add(n);}}catch(_){}
  });
  return currentItems.filter(item=>numbers.has(Number(item.number)));
 }
 async function playPassage(items=currentItems,button=playAudio){
  if(!items.length){loading(button===playSelection?'Sélectionne d’abord un ou plusieurs versets arabes avec la souris.':'Choisis d’abord une page ou une sourate.');return;}
  audioStopRequested=false;playAudio.disabled=true;playSelection.disabled=true;button.textContent='⏳ Chargement…';
  const repetitions=Number(repeatCount.value)||1, speed=Number(speedChoice.value)||1;
  try{
   do{
    for(let rep=0;rep<repetitions;rep++){
     for(const item of items){
      if(audioStopRequested)return;
      if(!item.number)continue;
      const data=await api('ayah/'+item.number+'/ar.alafasy');
      if(!data.audio)throw new Error('Audio indisponible');
      audio.src=data.audio;audio.playbackRate=speed;await audio.play();
      await new Promise((resolve,reject)=>{audio.onended=resolve;audio.onerror=()=>reject(new Error('Lecture audio impossible'));});
     }
    }
   }while(loopAudio.checked&&!audioStopRequested);
  }catch(e){console.error('[Madrassah] Quran audio',e);loading('La récitation audio est momentanément indisponible.');}
  finally{playAudio.disabled=false;playSelection.disabled=false;playAudio.textContent='▶ Écouter tout';playSelection.textContent='▶ Lire la sélection';}
 }
 playAudio.addEventListener('click',()=>playPassage(currentItems,playAudio));
 playSelection.addEventListener('click',()=>{const items=selectedAyahs();if(items.length)playPassage(items,playSelection);else loading('Surligne un ou plusieurs versets en arabe avec ta souris, puis clique sur « Lire la sélection ».');});
 stopAudio.addEventListener('click',()=>{audioStopRequested=true;audio.pause();audio.currentTime=0;playAudio.disabled=false;playAudio.textContent='▶ Écouter';});
 speedChoice.addEventListener('change',()=>{audio.playbackRate=Number(speedChoice.value);});
 applyPreferences();
 const lastPage=Number(localStorage.getItem('madinaQuranLastPage')||1);currentPage=Math.max(1,Math.min(604,lastPage));
 api('surah').then(data=>{surahs=data;fillSurahSelect(surahSelect);surahSelect.value=String(currentSurah);openPage(currentPage);}).catch(showError);
}
showPage('dashboard');

// Les mises à jour du service worker sont vérifiées dès le chargement de index.html.
