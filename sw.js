/* Service worker — Web Push (notifications téléphone) pour Ma Couronne & Le Trône,
   ET, depuis le 4 octobre 2026, l'application gardée sur le téléphone (maquette
   « Le Trône hors ligne », temps 2).

   CE QU'IL GARDE. `scripts/build-sites.mjs` remplace les deux repères
   ci-dessous à chaque construction : l'empreinte de la version, et la liste de
   ce qui fait l'application (la page, le code, les styles, les polices, les
   sceaux). Un `sw.js` qui change à chaque construction est ce qui installe la
   nouvelle version au téléphone. En développement, les repères restent tels
   quels et RIEN ne se garde : un poste de travail doit toujours voir le code
   frais.

   COMMENT IL SERT :
   · la page (navigation) : le réseau d'abord, quatre secondes au plus, puis
     la page gardée — en ligne on a toujours la dernière version, sans réseau
     le Trône s'ouvre quand même ;
   · le code et les styles (noms à empreinte, immuables) : ce qui est gardé
     d'abord, le réseau sinon ;
   · les images : gardées à mesure qu'on les voit ;
   · le reste — Supabase, les fonctions, version.json, un autre domaine — ne
     passe JAMAIS par lui : les données ont leur propre file d'attente.

   Uniquement la réception des notifications et le clic, pour le reste. */
const BUILD = "20261214181000";
const A_GARDER = ["./","assets/Abonnements-BHHitiBk.js","assets/abonnements-CfdsuxlJ.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-1F3ftyte.js","assets/Acces--7PYr38a.js","assets/accord-des-nouvelles-pur-CCJmVywg.js","assets/AFaire-BrSANOxg.js","assets/afaire-CobpVHM_.js","assets/agenda-pur-agrUOwFv.js","assets/agents-donnees-DZ5mWP8j.js","assets/Agents-KIFNyzB8.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-BxTjqVDk.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-CE0LdRB-.js","assets/Analytics-C1SiXQpk.js","assets/App-DSGI_Yfh.js","assets/Appels-pETvl9KK.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-C8S0BbY-.css","assets/Assistants-DPDfemQ6.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-mLgjuXPs.js","assets/Audience-D0B_glJk.js","assets/Aujourdhui-BHboMHM-.js","assets/Aujourdhui-DMKBe7wE.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-B-XGgsYz.js","assets/avant-le-fauteuil-lecture-Bh3HAyh1.js","assets/AvantLeFauteuil-DeXl2f_Q.js","assets/avis-fiches-BP1NOK0q.js","assets/avis-google-pont-DGAzu1tz.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-RIi-nCO2.js","assets/BadgeEssai-BjznbSof.js","assets/BadgeSuggere-BNBBgy2A.js","assets/besoins-Dm-7Mmre.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-lDCVIsy3.js","assets/bilan-B-bfPYR0.css","assets/bilan-LYRwWRG0.js","assets/BilanMensuel-2BhxVbNQ.js","assets/Branches-C6vEPtV4.js","assets/bridges-BuAZVZyH.js","assets/browser-BzBbrBKd.js","assets/Caisse-DnKLZDCU.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-CY_eYtXE.js","assets/caisse-du-soir-Rc7d7WoN.js","assets/caisse-fluide-pur-R_lxS7vH.js","assets/Caisses-BdsBNX4A.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-Comz_shq.js","assets/campagnes-pur-Cpk0rw9V.js","assets/Carnet-Dx1AN2F6.js","assets/carte-C_zYo8Ef.js","assets/carte-_W_-xBPj.css","assets/CarteModal-_KmCn9mT.js","assets/CartesCadeaux-DSXXW89o.js","assets/Catalogue-B72nOKVv.js","assets/catalogue-pur-iba9InCO.js","assets/CentreDeCommande-Bfp_Joq0.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-Dbt5m1n8.js","assets/certificat-DQ5MIhmw.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-DeDh-BPA.js","assets/ChiffreDesPrestations-BmiIs9fg.js","assets/Classement-CG6vBH4c.js","assets/classement-DvQcEJvf.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-CvP-kGaX.js","assets/cloture-du-jour-C3NpQBmz.js","assets/ClotureDuTiroir-M4NDDriv.js","assets/Coffre-4L-pQr5l.js","assets/components-BCgi2TBq.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-Bjny4Zf9.js","assets/Comptes-B6VvR7lY.js","assets/compteur-des-remises-pur-_Jw8YLG3.js","assets/consultation-CRW6QcWf.css","assets/consultation-DI3y_5mP.js","assets/Consultations-C4oidF06.js","assets/ConsultationsVisios-CSzITD6n.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-BFReQi98.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-CfOSLzsF.js","assets/Conversations-CHr2kpd_.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-o8jal4Ho.js","assets/currency-Cd0clE4P.js","assets/Customers-DKrYB5lP.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-BtKrnDEV.js","assets/dates-DAJ93dBo.js","assets/DemanderAPerle-1i_Dbof4.js","assets/DemanderAPerle-BD5NgCRN.css","assets/Demandes-BdV68ASp.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-DOVlxcAG.js","assets/Depenses-BmPmIHZk.js","assets/depenses-saisie-Cc5Kwxsl.js","assets/devis-D-h_DLBj.css","assets/devis-D38oQMH2.js","assets/devis-remis-B1cUxDoS.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-DZs-VCE8.js","assets/diagnostics-au-trone-dtoLkTbZ.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Dictee-usq6X5l-.js","assets/Discussions-DuJcGQoy.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-D6mrH_nj.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-BR99WmcY.js","assets/Encaissements-CHrCU7Iz.js","assets/EnDirect-dTc9CRsM.js","assets/enfants-CjgQuT5J.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-DHOWxkVp.js","assets/engagements-du-mois-B2WymShp.js","assets/Engagements-DwDl_v5t.js","assets/EntreDeuxSeances-CsdYKBqs.js","assets/es-BWMhz3VQ.js","assets/EtoileDeLAvent-CDvYaafI.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-Dwm600gy.js","assets/facture-C_eEC4pu.js","assets/Factures-CDKkQzRa.js","assets/FenetreDeLAgent-BL2oO_5K.js","assets/FenetreDesCivilites-DUwuPFP9.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-DN8s8Ppt.js","assets/Fil-BCPh0Vmm.js","assets/finances-C8x7Mn4-.css","assets/fon-V8JJPVhs.js","assets/fournisseurs-CqBVZi3G.js","assets/Fournisseurs-jyUsHmSF.js","assets/foyer-DwT0RCmq.js","assets/Gerard-BR1wNuj5.js","assets/gerard-donnees-CT3AOhFU.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-CffKWIJm.js","assets/gestes-du-dossier-D-dSPGHI.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-CT_43wVu.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-iuMid7O6.js","assets/ia-centre-CFaeqqnO.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-BKbN9Ez4.js","assets/index.es-B26cb4rV.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-CkS4EJwQ.js","assets/jspdf.es.min-DY2xlufD.js","assets/JustePrix-nzkIwxHD.js","assets/kkiapay-Dpu85usM.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-CNBS3xk9.js","assets/Laboratoire-B4RXX1M-.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-BU4jjMLt.js","assets/LaMargeReelle-Bbdzbq9e.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-BMH1O90_.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-CDyK7T_U.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LeDevisEnDirect-DvaRIKz1.js","assets/LePoint-B_HurXA0.css","assets/LePoint-nsf7khXi.js","assets/les-paiements-Bo1AW2Yn.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-DYxRmAqu.js","assets/LettresAuDossier-DSS0Qc7r.js","assets/LienMndPay-BALsPr85.js","assets/Marketing-B1xdnqhl.js","assets/MarketingBranche-DUTE8JvA.js","assets/Marque-DZVdkZk5.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-ZxRYAjkJ.js","assets/message-du-foyer-pur-3IOUnaHd.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-DWEY3ado.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-qha7YaQL.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-JhHVFMbC.js","assets/objectifs-Dami1cLY.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-Dk5QVUYa.js","assets/Occupation-CLNG6T6J.js","assets/Occupation-DN4LWQ5V.css","assets/opale-DLFRx1kV.js","assets/opale-plafond-pur-DX1HNP4A.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-Be0zbpoq.js","assets/PaieParMtn-1q2HwXLH.js","assets/paliers-LTGLXLtL.js","assets/Parametres-DaVxIE7c.js","assets/parcours-wlLqIkAl.js","assets/Parrainages-BVz3uPhE.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-D6qN4cMi.js","assets/pdf-2aWIaljf.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-CMrpNM0Q.js","assets/Personnel-D5F0yF-K.js","assets/photo-BBz5QpC4.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-Ca2_wBzk.js","assets/Pourboires-CLiGizr4.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-DnEXST4y.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-D2sbI6nS.js","assets/Prets-Bisuav_4.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-BrmR6F2t.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-Bn7eX6xF.js","assets/previsions-pur-_2tDm15s.js","assets/primes-de-seuil-pur-D7C0POCH.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-C5jjL0yX.js","assets/Projets-COO7WDEE.css","assets/projets-CrziNfnD.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-C-ZQJvRf.js","assets/purify.es-BwoZCkIS.js","assets/qr-BYZQKtAQ.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-ojQ2Vxnr.js","assets/quiz-5qMPWZVi.js","assets/Rapport-BQtznFcl.js","assets/Recommandations-DqgWhxu4.js","assets/regler-D6lVMcdf.css","assets/regler-DwkDC0FS.js","assets/regler-par-fedapay-pur-BJCX2Ju-.js","assets/releve-des-avis-DH9hoGE3.js","assets/SalonFoyer-Dv1-S8Jc.js","assets/sceau-5GHhauZJ.js","assets/secretariat-admin-Wtd-tUdx.js","assets/Secretariat-BA_-BHuA.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-BIJv1Rxz.js","assets/seuils-DeJq-K_U.css","assets/Signatures-CFOtlYXO.js","assets/SignerUnPdf-CeQ8Wdv2.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-DgfR-vfa.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-DlK2IXEt.js","assets/systeme-BT1eBXHN.css","assets/Tableau-BXa5aVyF.js","assets/tableau-de-bord-donnees-vbE6FGh4.js","assets/temps-BnCDd53R.js","assets/Textes-DLpOzRbT.css","assets/Textes-LsXHisr2.js","assets/tiroirs-C48jlVIr.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-BL4gzqwa.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-B_NNynz0.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/TpeDePoche-DP5SqRjd.js","assets/Tresorerie-BWAma5vV.js","assets/Tresorerie-DZETscyM.css","assets/trone-9DQBpNgy.js","assets/trone-Cr-mI8cV.css","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-DA21vFgS.js","assets/useClotureDuJour-C4j-Uh5B.js","assets/visios-89Cenf5K.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-CvjLKQd9.js","assets/_admin-Bdzn5SPk.js","assets/_contrat-C4typbjH.js","assets/_piece-D90BRHuN.js","assets/_reuni-DG3Q3O_k.js","assets/_shared-CvD_Rj2u.js","assets/_signature-DpbNWDCf.js","assets/_ui-DArw8I-7.css","assets/_ui-vjwQxl55.js"];
const ACTIF = !BUILD.startsWith('__');
const CACHE_APP = `mnd-app-${BUILD}`;
const CACHE_IMAGES = 'mnd-images';
const DELAI_PAGE_MS = 4000;

const portee = () => self.registration.scope;

self.addEventListener('install', (event) => {
  self.skipWaiting();
  if (!ACTIF) return;
  /* UNE VERSION ENTIÈRE OU PAS DU TOUT — 4 octobre 2026. « Analytics ne
     s'ouvre pas hors ligne » (Yéman) : une copie à trous ne doit jamais
     remplacer une copie entière. Un seul fichier manqué (réseau coupé pendant
     l'installation) et cette version renonce ; l'ancienne reste en service,
     le navigateur réessaiera à la prochaine ouverture. */
  event.waitUntil((async () => {
    const c = await caches.open(CACHE_APP);
    const r = await Promise.allSettled(
      A_GARDER.map((u) => c.add(new Request(new URL(u, portee()).href, { cache: 'reload' }))),
    );
    if (r.some((x) => x.status === 'rejected')) {
      await caches.delete(CACHE_APP);
      throw new Error('copie incomplète, la version en place reste');
    }
  })());
});

/* LES DEUX VERSIONS D'AVANT RESTENT — 4 octobre 2026. Un Trône ouvert AVANT
   une mise en ligne continue de demander les fichiers de SA version pour les
   écrans qu'il n'a pas encore ouverts (Analytics) ; les effacer à l'instant où
   la nouvelle s'installe le laissait, hors ligne, sur « Unexpected error ».
   `caches.match` cherche dans toutes les copies : on garde les deux plus
   récentes en plus de celle-ci, les plus anciennes s'effacent. */
const VERSIONS_GARDEES = 2;
self.addEventListener('activate', (event) => event.waitUntil((async () => {
  if (ACTIF) {
    const autres = (await caches.keys())
      .filter((n) => n.startsWith('mnd-app-') && n !== CACHE_APP)
      .sort()
      .reverse();
    await Promise.all(autres.slice(VERSIONS_GARDEES).map((n) => caches.delete(n)));
  }
  await self.clients.claim();
})()));

const avecDelai = (promesse, ms) => new Promise((ok, ko) => {
  const t = setTimeout(() => ko(new Error('délai')), ms);
  promesse.then((r) => { clearTimeout(t); ok(r); }, (e) => { clearTimeout(t); ko(e); });
});

self.addEventListener('fetch', (event) => {
  if (!ACTIF) return;
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !req.url.startsWith(portee())) return;
  if (/\/(version\.json|sw\.js)$/.test(url.pathname)) return;

  if (req.mode === 'navigate') {
    const page = new URL('./', portee()).href;
    event.respondWith((async () => {
      try {
        const r = await avecDelai(fetch(req), DELAI_PAGE_MS);
        if (r.ok && url.pathname === new URL(page).pathname) {
          /* LA PAGE NE SE GARDE QU'AVEC SON CODE (4 octobre 2026). Une page
             d'une version plus neuve que ce service appelle des fichiers
             qu'il n'a pas : la garder, c'était rouvrir hors ligne une page
             sans ses écrans. On la reconnaît à son script d'entrée. */
          const copie = r.clone();
          void copie.text().then(async (html) => {
            const entree = html.match(/assets\/[^"'?#\s]+\.js/);
            if (entree && !A_GARDER.includes(entree[0])) return;
            const c = await caches.open(CACHE_APP);
            await c.put(page, new Response(html, { headers: copie.headers }));
          }).catch(() => {});
        }
        return r;
      } catch (_e) {
        return (await caches.match(req)) || (await caches.match(page)) || Response.error();
      }
    })());
    return;
  }

  if (/\.(js|css|woff2)$/.test(url.pathname)) {
    event.respondWith((async () => {
      const gardee = await caches.match(req);
      if (gardee) return gardee;
      const r = await fetch(req);
      if (r.ok) { const c = await caches.open(CACHE_APP); void c.put(req, r.clone()); }
      return r;
    })());
    return;
  }

  /* LE PLAN POUR VENIR, LE RÉSEAU D'ABORD (20 novembre 2026). Il part chez les
     clientes : gardé comme les autres images, le plan d'avant une correction
     (l'adresse du 20 novembre) repartait une fois de plus de chaque appareil.
     En ligne, toujours le dernier, sans le cache du navigateur ; sans réseau,
     celui qu'on a. */
  if (url.pathname.includes('/assets/itineraire/')) {
    event.respondWith((async () => {
      const c = await caches.open(CACHE_IMAGES);
      try {
        const r = await avecDelai(fetch(req, { cache: 'no-cache' }), DELAI_PAGE_MS);
        if (r.ok) { void c.put(req, r.clone()); return r; }
        return (await c.match(req)) || r;
      } catch (_e) {
        return (await c.match(req)) || Response.error();
      }
    })());
    return;
  }

  if (/\.(png|jpe?g|webp|svg|gif|ico)$/.test(url.pathname)) {
    event.respondWith((async () => {
      const c = await caches.open(CACHE_IMAGES);
      const gardee = await c.match(req);
      const frais = fetch(req).then((r) => { if (r.ok) void c.put(req, r.clone()); return r; }).catch(() => null);
      return gardee || (await frais) || Response.error();
    })());
  }
});

/* ── LES NOTIFICATIONS ──
   Badge d'icône (Android/Samsung) : le SYSTÈME le dessine d'après le nombre de
   notifications encore dans le tiroir (l'API Badging n'existe pas sur Chrome Android).
   Stratégie : UNE seule notification à la fois (tag constant) → le badge ne dépasse
   jamais 1 ; on ne l'empile pas quand l'app est ouverte ; et on vide le tiroir à
   chaque reprise de l'app. */

const NOTI_TAG = 'mnd';


/* Referme toutes les notifications + efface le badge (desktop/iOS ; no-op Android). */
async function clearAll() {
  try {
    const notifs = await self.registration.getNotifications();
    for (const n of notifs) n.close();
  } catch (_e) { /* ignore */ }
  try { if (self.navigator && self.navigator.clearAppBadge) await self.navigator.clearAppBadge(); } catch (_e) { /* ignore */ }
}

/* Demande de nettoyage émise par l'app (ouverture / focus / reprise). */
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'mnd-clear') event.waitUntil(clearAll());
});

self.addEventListener('push', (event) => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (_e) { data = { body: event.data && event.data.text() }; }
  event.waitUntil((async () => {
    /* App ouverte/visible : ne pas empiler de notification (le badge ne monte pas) —
       juste nettoyer ; l'app affiche déjà l'événement dans sa cloche. */
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (wins.some((w) => w.visibilityState === 'visible')) { await clearAll(); return; }

    const title = data.title || 'Maison MND';
    await self.registration.showNotification(title, {
      body: data.body || '',
      icon: data.icon || '/couronne/assets/monograms/mono-copper.png',
      badge: data.badge || '/couronne/assets/monograms/mono-copper.png',
      tag: NOTI_TAG,      // tag constant → une seule notification dans le tiroir
      renotify: true,
      data: { url: data.url || '/couronne/' },
    });
  })());
});

/* L'URL du clic ne quitte JAMAIS notre origine — défense en profondeur. Un push
   ne s'émet qu'avec la clé VAPID privée (serveur), donc `data.url` n'est pas
   atteignable par un tiers ; mais on ne navigue quand même que vers une adresse
   de même origine, et l'on retombe sinon sur l'accueil de Ma Couronne. */
function urlSure(brut) {
  try {
    const u = new URL(brut, self.location.origin);
    return u.origin === self.location.origin ? u.href : '/couronne/';
  } catch (_e) { return '/couronne/'; }
}

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = urlSure((event.notification.data && event.notification.data.url) || '/couronne/');
  event.waitUntil((async () => {
    await clearAll();
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const w of wins) {
      if ('focus' in w) { try { w.navigate(url); } catch (_e) { /* ignore */ } return w.focus(); }
    }
    if (self.clients.openWindow) return self.clients.openWindow(url);
  })());
});
