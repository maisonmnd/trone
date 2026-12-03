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
const BUILD = "20261203130426";
const A_GARDER = ["./","assets/abonnements-cn3Bamvv.js","assets/Abonnements-DjorrwrA.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-BSzSgIeN.js","assets/Acces-BKPqHRVv.js","assets/accord-des-nouvelles-pur-DUrO6KFs.js","assets/afaire-B4AZD9q6.js","assets/AFaire-f-ticZbW.js","assets/Agents-BXVKsDgd.js","assets/agents-donnees-Bu-CIwBl.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Be0y-Kzs.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-Bbm7brV3.js","assets/Analytics-Dv5RMo_F.js","assets/App-D6XwU-yn.js","assets/Appels-BtSIOyYn.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-C8S0BbY-.css","assets/Assistants-dLSlwQGd.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-DnV8-aS7.js","assets/Audience-Bk12GVkE.js","assets/Aujourdhui-4CxFKm1p.js","assets/Aujourdhui-C5m9I_Hn.js","assets/Aujourdhui-D-vG4Mgc.css","assets/auth-BvY5DpY1.js","assets/avant-le-fauteuil-lecture-BzMmhiVQ.js","assets/AvantLeFauteuil-DYDjRqJc.js","assets/avis-fiches-DcEl1XiO.js","assets/avis-google-pont-DAtHj7xx.js","assets/AvisGoogle-BLtBptQe.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-POqDFa63.js","assets/BadgeSuggere-DIWRiGWG.js","assets/besoins-D5At_ZvO.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-BpDGyAi8.js","assets/bilan-B-bfPYR0.css","assets/bilan-Dlrcuwra.js","assets/BilanMensuel-DjFKP_Uk.js","assets/Branches-D3lVg6MX.js","assets/bridges-BU7XLi-Y.js","assets/browser-BzBbrBKd.js","assets/caisse-du-jour-pur-BTE3TWf3.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-C7kIPXTc.js","assets/Caisse-DxyR20nq.js","assets/caisse-fluide-pur-CuLCsz6S.js","assets/Caisses-CyH4YtRO.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-B9shwExY.js","assets/Calendrier-BiJY9Wdf.css","assets/campagnes-pur-DQH9WIZR.js","assets/Carnet-CCEWA2io.js","assets/carte-B_Def0HV.js","assets/carte-_W_-xBPj.css","assets/CarteModal-DOuou9MJ.js","assets/CartesCadeaux-CzWDfXRH.js","assets/Catalogue-C40_YtBJ.js","assets/CentreDeCommande-BCLje3s3.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-4GHTztlB.js","assets/certificat-BBNV7qk6.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-C84kWjil.js","assets/chiffre-du-jour-pur-CwE4wEUm.js","assets/ChiffreDesPrestations-BkqvxSpK.js","assets/Classement-Cu_W35jE.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/classement-_SnelsmY.js","assets/client-2Z2MdBLi.js","assets/cloture-du-jour-Bs5gN3U6.js","assets/ClotureDuTiroir-myVakfE-.js","assets/Coffre-DyqlXNzh.js","assets/components-BxC8E2Qh.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-h63u6XM-.js","assets/Comptes-DDjYDS6L.js","assets/compteur-des-remises-pur-zMkLM-aB.js","assets/consultation-C-YcZBGO.js","assets/consultation-CRW6QcWf.css","assets/Consultations-CwIldXXm.js","assets/ConsultationsVisios-CkqZiwHH.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-CkAt_MYC.js","assets/contexte-de-la-reponse-CPLmbLjm.js","assets/Conversations-CCqWFfgI.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-BM6n9xcH.js","assets/currency-Cd0clE4P.js","assets/Customers-DBmug46f.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-CFJ06URN.js","assets/dates-CRQz9Hcy.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-CPRn8ZA8.js","assets/Demandes-CW0c1xKp.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-Crl1NnUH.js","assets/Depenses-BCzSBE-4.js","assets/depenses-saisie-pHwKAWPn.js","assets/devis-BgLMlkxz.js","assets/devis-CdIRAvZk.css","assets/devis-remis-COhcYEx-.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-BRlwbDzQ.js","assets/diagnostics-au-trone-DdDGDIWs.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-CTVKQ7eC.js","assets/dictee-pur-CVzM6flP.js","assets/Discussions-DV8l9Fn9.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-CudnCadO.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-ENN_74dc.js","assets/Encaissements-CYCICdy-.js","assets/EnDirect-D9D3D4SD.js","assets/enfants-DB7KZtMG.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-tHrp2R1B.js","assets/Engagements-DK-gmoT8.js","assets/engagements-du-mois-kojgL84Q.js","assets/EntreDeuxSeances-BQVKqXkb.js","assets/es-Bp564yq2.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-C1KYoOxg.js","assets/facture-D0ddANNc.js","assets/Factures-B2OieaNm.js","assets/FenetreDeLAgent-CKDsql-j.js","assets/FenetreDesCivilites-DhlqKFPd.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-CE97lXbt.js","assets/Fil-4PivO0NW.js","assets/finances-C8x7Mn4-.css","assets/fon-DKjKjIbe.js","assets/Fournisseurs-BpxXdaCI.js","assets/fournisseurs-DZ19oYn0.js","assets/foyer-B_iseC4H.js","assets/gerard-donnees-BPiX-1wl.js","assets/Gerard-HY0qib6J.js","assets/Gerard-jehyrU9_.css","assets/gestes-conversation-C_l_h45X.js","assets/gestes-du-dossier-DbqeaJ3g.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-C-2-Absm.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-nGu7suG9.js","assets/ia-centre-BY3K6MCn.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-l43Ew0-x.js","assets/index.es-BRePAUx4.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-Du7vNz4r.js","assets/jspdf.es.min-CXEwI_62.js","assets/JustePrix-DDE6pby0.js","assets/kkiapay-CDj9Ivf7.js","assets/kkiapay-widget-CaHBoBVm.js","assets/l-equipe-voit-son-mois-pur-mevhN1iM.js","assets/Laboratoire-CW-aqd70.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-DiqyMEfb.js","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-_TO8av8H.js","assets/le-caissier-pur-BF0uEnqX.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-syBa9r8O.js","assets/LeDevisEnDirect-CZOeWaJU.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-v9TjnK16.js","assets/les-paiements--lFxq6BD.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-DEJtA8X0.js","assets/LettresAuDossier-DdBQTgjc.js","assets/LienMndPay-BYLkQJZq.js","assets/Marketing-DMnVg5JH.js","assets/MarketingBranche-0d-65RqT.js","assets/Marque-DMW8Wu8S.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-DZVC9Tux.js","assets/message-du-foyer-pur-BM1kDao8.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-CgP_n9Py.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-KiMKFe_N.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-l6aa1jhT.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-DHTDCnPp.js","assets/objectifs-du-mois-BWfOOsKl.js","assets/Occupation-BzLvO7me.js","assets/Occupation-DN4LWQ5V.css","assets/opale-BNglHsu0.js","assets/opale-plafond-pur-DNy-oTYU.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-DRvMmZq5.js","assets/PaieParMtn-EM8QKcO8.js","assets/paliers-DdVDogR-.js","assets/Parametres-DUG2lkyu.js","assets/parcours-DubX7Ck3.js","assets/Parrainages-C81XHe5x.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-CrTQqxzd.js","assets/pdf-CtEXQfID.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-wy-e8fOm.js","assets/Personnel-CAbIDxVo.js","assets/photo-Cu2vq1g1.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-Ct49t7ht.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-DQocCW2M.js","assets/Predictions-CVQjsZ9D.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-CFl4aGhM.js","assets/Prets-C2wbiPi4.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-C296WCs7.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-DgnEXBls.js","assets/previsions-pur-BFJvvC-p.js","assets/primes-de-seuil-pur-DuQT9N1-.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-COO7WDEE.css","assets/Projets-Dz42F_95.js","assets/projets-pur-2fUYbQuM.js","assets/projets-vhODjw7W.js","assets/protocoles-BmSEgEpy.js","assets/purify.es-BwoZCkIS.js","assets/qr-DbhhE9qj.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-DmXarOmb.js","assets/quiz-5qMPWZVi.js","assets/Rapport-ldYFOZ-i.js","assets/Recommandations-PwKbkuoO.js","assets/regler-D6lVMcdf.css","assets/regler-imX-TxHa.js","assets/regler-par-fedapay-pur-o5lwQYQW.js","assets/releve-des-avis-C5VLrYuP.js","assets/SalonFoyer-0ZWf82YI.js","assets/sceau-Ba_9AHE4.js","assets/secretariat-admin-QYYU46Tn.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-zbuEpjS4.js","assets/seuils-D77pLvs4.js","assets/seuils-DeJq-K_U.css","assets/Signatures-DMDtN2me.js","assets/SignerUnPdf-BkAoSRFd.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-CSWy1N1q.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-CMivZ5hZ.js","assets/systeme-BT1eBXHN.css","assets/Tableau-Dd91opix.js","assets/tableau-de-bord-donnees-CoRWJMjQ.js","assets/temps-Cxj94CqW.js","assets/Textes-CzlLWF9s.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-BjmT-lff.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-BBJ7kW1e.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/tpe-gZ6EtnXo.js","assets/TpeDePoche-CtK5-M3Z.js","assets/Tresorerie-D2ICd76u.js","assets/Tresorerie-DZETscyM.css","assets/trone-Cg-y2AC0.js","assets/trone-CSN2k7vr.css","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-DN8Olken.js","assets/useClotureDuJour-jesQnISZ.js","assets/visios-4GMrqOM1.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-CFBoJiCv.js","assets/_admin-qnoGH-5x.js","assets/_contrat-CbllTj7O.js","assets/_piece-CnhQP7B4.js","assets/_reuni-B2IHAjip.js","assets/_shared-DP7F5aXv.js","assets/_signature-D5UrWD4K.js","assets/_ui-B3166lkB.js","assets/_ui-BrUDlmuM.css"];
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
