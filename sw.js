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
const BUILD = "20261129192807";
const A_GARDER = ["./","assets/abonnements-CMez4D6O.js","assets/Abonnements-DHYM-VHK.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-DYHi1SGA.js","assets/Acces-mKqpQ-rV.js","assets/accord-des-nouvelles-pur-BGTq65pJ.js","assets/afaire-B78HYXtk.js","assets/AFaire-DjCNK542.js","assets/Agents-BDB7pmtX.js","assets/agents-donnees-BC34Bozz.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Analytics-BlxOjhZ_.js","assets/App-WEGyUA6r.js","assets/Appels-DoSCfG62.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-Bz8xfQxV.js","assets/Assistants-D9i2Xwmg.css","assets/AtelierDesContenus-Bv7PJKyN.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-CiT8cvhW.js","assets/Aujourdhui-DQK8UYjm.js","assets/auth-MRa9NqEI.js","assets/avant-le-fauteuil-lecture-CCB16iEG.js","assets/AvantLeFauteuil-CXRYu0SO.js","assets/avis-fiches-CNdrLfT9.js","assets/avis-google-pont-Cskz4H26.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-DWEgN6Ke.js","assets/BadgeEssai-CMzHygVg.js","assets/BadgeSuggere-8z80hhqk.js","assets/besoins-CcNN_Nph.js","assets/BesoinsEtRegles-BAFGUCiA.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/bilan-B-bfPYR0.css","assets/bilan-YxVfZAfJ.js","assets/BilanMensuel-DkslQsZE.js","assets/Branches-C9bSAG5N.js","assets/bridges-JP2tAo9c.js","assets/browser-c3U3mMxj.js","assets/Caisse-BjKY-tnj.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-p7ao-CeQ.js","assets/caisse-du-soir-Yz3RMXEa.js","assets/caisse-fluide-pur-CpqPtQ3K.js","assets/Caisses-CMNiEYXs.js","assets/Calendrier-D6fRo_Xl.js","assets/campagnes-pur-B75PfY3c.js","assets/Carnet-BQs6fPCL.js","assets/carte-CpnRr0Z-.js","assets/carte-_W_-xBPj.css","assets/CarteModal-Dkd4bopK.js","assets/CartesCadeaux-CZRoDcaK.js","assets/Catalogue-DLnaMhCq.js","assets/CentreDeCommande-B1flO93j.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-zvwjtAVt.js","assets/certificat-DFMBsZQH.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-FZEBOI_s.js","assets/chiffre-du-jour-pur-Bqi_9xod.js","assets/ChiffreDesPrestations-BPBHAmtB.js","assets/classement-pur-DgNYRo7t.js","assets/Classement-T9x-HPwd.css","assets/Classement-tBwl5zqc.js","assets/classement-Ukv7pzq4.js","assets/client-DUls9Djk.js","assets/cloture-du-jour-BP8qo--U.js","assets/ClotureDuTiroir-BhZJ75Hh.js","assets/Coffre-vnS0V1g-.js","assets/components-pUIPvMYk.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-BpJo5Z7_.js","assets/Comptes-DqinPelL.js","assets/consultation-CRW6QcWf.css","assets/consultation-i49h-cNd.js","assets/Consultations-DiE-2_mG.css","assets/Consultations-Fr8FRs11.js","assets/consultNotes-b6pcU72F.js","assets/contexte-de-la-reponse-rzO2lPiM.js","assets/Conversations-CueNXxIU.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-DcOIww31.js","assets/currency-Cd0clE4P.js","assets/Customers-DNbb1Jw6.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-nN1dZTPp.js","assets/dates-Cht5MUVA.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-GR12hcJT.js","assets/Demandes-DzaiUWhq.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-DCsNgOu7.js","assets/Depenses-Ccp-7V-b.js","assets/depenses-saisie-nNr1jWc9.js","assets/devis-CdIRAvZk.css","assets/devis-CpHWFonP.js","assets/devis-remis-DabOrIuy.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-CKYXUYG4.js","assets/diagnostics-au-trone-D2HpsOh5.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-CrhiTCZZ.js","assets/dictee-pur-CRcWeuR0.js","assets/Discussions-CHYW8SFi.js","assets/dist-9vv0te18.js","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-D-BuTXaB.js","assets/Encaissements-B44OjzXA.js","assets/EnDirect-CzpaMR7n.js","assets/enfants-BYevYV9f.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-Bz14CMDt.js","assets/Engagements-C_bW46w0.js","assets/EntreDeuxSeances-BM6VgYuq.js","assets/es-ByRou1uh.js","assets/etoiles-pur-CgRPMSHm.js","assets/Evaluation-Cq3-fPY-.js","assets/facture-D1nrYUnE.js","assets/Factures-Bh_uDKFz.js","assets/FenetreDeLAgent-BjtyJfyb.js","assets/FenetreDesCivilites-B3u26WTy.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-rfI63VlM.js","assets/Fil-Bw-v_uEl.js","assets/finances-C8x7Mn4-.css","assets/fon-Cn1GJkM2.js","assets/fournisseurs-fTeObj5J.js","assets/Fournisseurs-zjW_A1dg.js","assets/foyer-Br3jRhTX.js","assets/Gerard-DdIbTQG0.js","assets/gerard-donnees-Cp_331yb.js","assets/Gerard-lGKehvgG.css","assets/gestes-conversation-B0dB9kGM.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-Bo0kTCVz.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-BopwFzM7.js","assets/ia-centre-6BK6ePs0.js","assets/ia-diagnostic-pur-qGnFEvys.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-p6UvREJe.js","assets/identite-D3H_Eey9.js","assets/index.es-Bh72BMnH.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-BXxdh15d.js","assets/jspdf.es.min-p30QSJMw.js","assets/JustePrix-Dn79y_6U.js","assets/kkiapay-Dia9aXNU.js","assets/kkiapay-widget-CaHBoBVm.js","assets/Laboratoire-C5EmdxtL.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-PuNBazSu.js","assets/le-caissier-pur-qDTdKXAX.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/LePoint-B_HurXA0.css","assets/LePoint-IscFJgQx.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-CVBn5lWf.js","assets/LettresAuDossier-BdN5dfyz.js","assets/LienMndPay-RElGU7-o.js","assets/Marketing-L2Dy4E2y.js","assets/MarketingBranche-tg_CBXBt.js","assets/Marque-DBJpgmSc.js","assets/MesPourboires-1SJBVoow.js","assets/MesPourboires-CENjelyb.css","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-DsV_xK95.js","assets/momo-C2ZVfV9J.js","assets/MonMois-CpR3_tTu.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DhPChTjM.js","assets/objectifs-BH02irF_.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/opale-DTAqKUIe.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-CiV6CFHk.js","assets/paie-du-5-DeJq-K_U.css","assets/paie-du-5-pur-CPiCK8fv.js","assets/paie-par-mtn-CzrOqkSI.js","assets/PaieParMtn-CW_pj_u_.js","assets/paliers-Cnlxd5O0.js","assets/Parametres-Du9cMIRI.js","assets/parcours-DZOkV6OC.js","assets/Parrainages-96qQyrXA.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-DGfjJymd.js","assets/pdf-BoMzQ-Ol.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-BUWqfwov.js","assets/Personas-DV5NW9yn.js","assets/Personnel-DlOedM-H.js","assets/photo-CAdPFG2A.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-DNZ4i76L.js","assets/Pourboires-ByjAGlQV.js","assets/Predictions-BtHFNKzc.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-C7mRByiV.js","assets/Prets-B5Z6OlLl.js","assets/PrevisionDuMois-B2PSz1gK.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-fTp52RpA.js","assets/previsions-pur-MSV3W8iz.js","assets/processus-pur-R6U5QcCi.js","assets/Projets-CbnUbCxr.js","assets/Projets-COO7WDEE.css","assets/projets-DJpcQJdA.js","assets/projets-pur-2ZEMRNDU.js","assets/protocoles-B9mgNNNr.js","assets/purify.es-BwoZCkIS.js","assets/qr-CwKjddos.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-BLIVoyyA.js","assets/quiz-5qMPWZVi.js","assets/Rapport-D4Rmnkw6.js","assets/Recommandations-DHWVOmy8.js","assets/regler-DEIB_sNr.js","assets/regler-DVB8DCRa.css","assets/regler-par-fedapay-pur-BZXYa_CD.js","assets/relances-pur-C9iUwl2e.js","assets/releve-des-avis-_fFbrzLd.js","assets/SalonFoyer-CRaS-Czx.js","assets/sceau-UskYSKYo.js","assets/secretariat-admin-CK3h6jlR.js","assets/Secretariat-CRcaeTYH.js","assets/Secretariat-Cy79Zw30.css","assets/Signatures-DxG1LFoM.js","assets/SignerUnPdf-MLkWow7l.js","assets/Synthese-BbzHPJc8.js","assets/SyntheseGraphes-DJaCdHdN.js","assets/systeme-TPy-pF7j.css","assets/Tableau-DpsQ0Ze2.js","assets/temps-CgGnArkS.js","assets/Textes-D9nMELAV.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-Jqx8aJj6.js","assets/tpe-BoyaY0Y7.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-pur-BE5B0FWf.js","assets/TpeDePoche-Cr_jGjic.js","assets/trone-C-IQzPXk.css","assets/trone-C99UbWHm.js","assets/useAudiences-DShz926O.js","assets/useClotureDuJour-CH9wm80I.js","assets/visios-CClhW9ug.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-DIAFcNfk.js","assets/_admin-482vIIYn.js","assets/_contrat-BB3Gj0vm.js","assets/_piece-uUlJUvlW.js","assets/_reuni-SJqTufe_.js","assets/_shared--1aIznO-.js","assets/_signature-BtbFbUJN.js","assets/_ui-BrUDlmuM.css","assets/_ui-Cw2Ga3TP.js"];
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
