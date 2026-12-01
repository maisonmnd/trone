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
const BUILD = "20261201102823";
const A_GARDER = ["./","assets/abonnements-B3ENt5nq.js","assets/Abonnements-BlYaVM7N.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-DTUrvWjs.js","assets/Acces-B0Am6o-E.js","assets/accord-des-nouvelles-pur-DLTo_ru2.js","assets/AFaire-CuwfKit4.js","assets/afaire-NvlJ2oJE.js","assets/Agents-BTOwQrhQ.js","assets/agents-donnees-V3e6t8tF.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Analytics-DU08QhOE.js","assets/App-KeCpnc2P.js","assets/Appels-_3t58z5R.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CGH76Ri8.js","assets/Assistants-D9i2Xwmg.css","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-DDPvW5_1.js","assets/Audience-DLIjoLgn.js","assets/Aujourdhui-B7YW-lMh.js","assets/auth-DEQSI627.js","assets/avant-le-fauteuil-lecture-o-JiDV80.js","assets/AvantLeFauteuil-DtNkqboK.js","assets/avis-fiches-B06kzZ7h.js","assets/avis-google-pont-BK_a9Tlh.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-DMei4Q0Q.js","assets/BadgeEssai-BJo73bly.js","assets/BadgeSuggere-0oNkvinr.js","assets/besoins-BETBjsBL.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-O5oZETu1.js","assets/bilan-B-bfPYR0.css","assets/bilan-B-ouNIbO.js","assets/BilanMensuel-4IpiMqpO.js","assets/Branches-Bhs6eOng.js","assets/bridges-Cyil_mMG.js","assets/browser-c3U3mMxj.js","assets/Caisse-Dpkay7aX.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-CpsLsia7.js","assets/caisse-du-soir-DandrOPk.js","assets/caisse-fluide-pur-q8YHoLNZ.js","assets/Caisses-CFEclN6C.js","assets/calendrier-BdB9P_Ft.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-D0AKSmt7.js","assets/campagnes-pur-DvCYYQW9.js","assets/Carnet-C7mmbWmx.js","assets/carte-DEsaDQEX.js","assets/carte-_W_-xBPj.css","assets/CarteModal-Dt8kNT_s.js","assets/CartesCadeaux-B_9y0C07.js","assets/Catalogue-TmsrbQgu.js","assets/CentreDeCommande-DS6_NzIU.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-BNsOtqbl.js","assets/certificat-Ceocbp0b.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-zSVqkKUz.js","assets/chiffre-du-jour-pur-CDObrGRr.js","assets/ChiffreDesPrestations-rVCzC7bz.js","assets/Classement-B1w2MCff.js","assets/classement-BCQaR6fB.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-B-ayJw3b.js","assets/cloture-du-jour-CpSFuHo3.js","assets/ClotureDuTiroir-yHKHzZrt.js","assets/Coffre-C9EFejml.js","assets/components-C9j-RI1p.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-CTYmWiE7.js","assets/Comptes-BdMvfZ8W.js","assets/consultation-CRW6QcWf.css","assets/consultation-CSx9eOWs.js","assets/Consultations-DiE-2_mG.css","assets/Consultations-Dmrf2kMy.js","assets/consultNotes-DxAuWP2S.js","assets/contexte-de-la-reponse-CH2cuoqg.js","assets/Conversations-B1lUv0eI.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-cnRHnMV6.js","assets/currency-Cd0clE4P.js","assets/Customers-WyXqvnio.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-Bx0UGhIe.js","assets/dates-D6qSKsQX.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-C6vTZV6Y.js","assets/Demandes-BLJZD24W.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-D6MoF5dX.js","assets/Depenses-CqfcnzxY.js","assets/depenses-saisie-zUkdhfvH.js","assets/devis-CBPrlVJy.js","assets/devis-CdIRAvZk.css","assets/devis-remis-DthAqNXN.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-DumrV74D.js","assets/diagnostics-au-trone-C0TYSgrM.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-DqJ1Ckzk.js","assets/Dictee-zUIjiess.js","assets/Discussions-CPd2fQ0m.js","assets/dist-9vv0te18.js","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-Cbc2wLzo.js","assets/Encaissements-_xGwtbYj.js","assets/EnDirect-B_4wcKLN.js","assets/enfants-BdIfnuGe.js","assets/Engagements-ByVYNS4A.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-DCrYfZjn.js","assets/EntreDeuxSeances-BGQUXynm.js","assets/es-BNaPUXmx.js","assets/etoiles-pur-CgRPMSHm.js","assets/Evaluation-Cti2Jsqc.js","assets/facture-D7hxC3j4.js","assets/Factures-DOgVFLlX.js","assets/FenetreDeLAgent-BPWI84gb.js","assets/FenetreDesCivilites-DX7cJhEN.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-D34WlqBt.js","assets/Fil-fGCgbLbl.js","assets/finances-C8x7Mn4-.css","assets/fon-Cn9eePgO.js","assets/Fournisseurs-CHtLMXrd.js","assets/fournisseurs-CuSCrh-E.js","assets/foyer-C-2r0v2d.js","assets/Gerard-BBZhoTCY.js","assets/Gerard-Bnv6rIij.css","assets/gerard-donnees-D68hAgN5.js","assets/gestes-conversation-DhpOJN4A.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-CgrKXAyH.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-DbxQHT8e.js","assets/ia-centre-CEWRhF2M.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-p6UvREJe.js","assets/identite-CCDcx_tA.js","assets/index.es-_sGaYDUs.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-cLl9NRGE.js","assets/jspdf.es.min-98rSkhbD.js","assets/JustePrix-B_1upkmJ.js","assets/kkiapay-DBoYOrkJ.js","assets/kkiapay-widget-CaHBoBVm.js","assets/Laboratoire-B0Atl0zE.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-Bo1_MtHp.js","assets/le-caissier-pur-Q6Ya7A-7.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/LePoint-B2dW4_3Z.js","assets/LePoint-B_HurXA0.css","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-QbZ3XYYv.js","assets/LettresAuDossier-MgrSABb5.js","assets/LienMndPay-__nuO2-f.js","assets/Marketing-CXZTLOtH.js","assets/MarketingBranche-CKsoO1f6.js","assets/Marque-kYM9Yf3e.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-CLytuFph.js","assets/MesTaches-B6-rgONP.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-D1BgfqR9.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-CSIpQ5ZT.js","assets/objectifs-Ckbfp-wo.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/Occupation-CPdRUJ6g.js","assets/Occupation-DN4LWQ5V.css","assets/opale-Bl8hWuhj.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-DeJq-K_U.css","assets/paie-du-5-jj2PYIM_.js","assets/paie-du-5-pur-CPiCK8fv.js","assets/paie-par-mtn-BZ5nS82u.js","assets/PaieParMtn-CEG8pBAK.js","assets/paliers-Dr76ey4P.js","assets/Parametres-BzupqZvA.js","assets/parcours-j18k-5Qd.js","assets/Parrainages-BNmqEJnD.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-G3l6KYMV.js","assets/pdf-DKHqWt7B.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-BUWqfwov.js","assets/Personas-C4VYySdW.js","assets/Personnel-DojXKS0o.js","assets/photo-ExgmogtX.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-BbPtkC0R.js","assets/Pourboires-gSIDgXBR.js","assets/Predictions-DAoMeGo6.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-DxvkW2Rg.js","assets/Prets-jNA1t_iI.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-DV-egrkz.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-DTEHeaLx.js","assets/previsions-pur-DJ3fcZfW.js","assets/processus-pur-R6U5QcCi.js","assets/projets-BVuU1TCz.js","assets/Projets-COO7WDEE.css","assets/Projets-Devr0fNK.js","assets/projets-pur-2ZEMRNDU.js","assets/protocoles-yVYn9p0p.js","assets/purify.es-BwoZCkIS.js","assets/qr-ZcBrpsRn.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-Dqf_G7V_.js","assets/quiz-5qMPWZVi.js","assets/Rapport-Dcx_rzmT.js","assets/Recommandations-CQvPoBE6.js","assets/regler-5C39SOxt.js","assets/regler-DVB8DCRa.css","assets/regler-par-fedapay-pur-DNOeqR07.js","assets/relances-pur-C9iUwl2e.js","assets/releve-des-avis-BTXXNFcb.js","assets/SalonFoyer-CjdBkEKN.js","assets/sceau-BV6Y0goq.js","assets/secretariat-admin-BBNL7JAH.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-DhoaoSxA.js","assets/Signatures-CsP7i2Wz.js","assets/SignerUnPdf-BOfhrbdM.js","assets/Synthese-vhDONQTm.js","assets/SyntheseGraphes-Deyn7KX_.js","assets/systeme-TPy-pF7j.css","assets/Tableau-BuO8GpKp.js","assets/temps-9GmZWmnT.js","assets/Textes-DLpOzRbT.css","assets/Textes-MbcU-wCB.js","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-k8uTx4yz.js","assets/tpe-Cnj9g24r.css","assets/tpe-CsoD7lri.js","assets/tpe-de-poche-pur-BE5B0FWf.js","assets/TpeDePoche-DGV2FXL-.js","assets/trone-DxSYFLkY.css","assets/trone-EaDipAkH.js","assets/useAudiences-B-Swh9iW.js","assets/useClotureDuJour-BVvI4nMw.js","assets/visios-CbjxFOyB.js","assets/Vitrine-B2j3nLdi.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-C_bvY6s-.js","assets/_contrat-QA_7HS_Q.js","assets/_piece-DhIsatMA.js","assets/_reuni-BOvVkv51.js","assets/_shared-D8aSh4W9.js","assets/_signature-BQ2JgZGL.js","assets/_ui-BrUDlmuM.css","assets/_ui-DFmhX6O9.js"];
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
