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
const BUILD = "20261201154452";
const A_GARDER = ["./","assets/Abonnements-BeHYWQP3.js","assets/abonnements-BiuVTAM5.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-1D_44z8C.js","assets/Acces-a3nPJT8X.js","assets/accord-des-nouvelles-pur-DLTo_ru2.js","assets/AFaire-BzT_xV6W.js","assets/afaire-j5XbcSMj.js","assets/Agents-CvJ1F5xl.js","assets/agents-donnees-zzvzjkDF.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Analytics-DVNr0NJo.js","assets/App-CDhHiJik.js","assets/Appels-CfA_eTKN.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CnI60byi.js","assets/Assistants-D9i2Xwmg.css","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-DaUJcMlL.js","assets/Audience-cjAo8azd.js","assets/Aujourdhui-cEUB3nEV.js","assets/auth-DXfOgCq8.js","assets/avant-le-fauteuil-lecture-CFPBgSfv.js","assets/AvantLeFauteuil-BKDQNEuG.js","assets/avis-fiches-CpIuTqR8.js","assets/avis-google-pont-BSR-FZVk.js","assets/AvisGoogle-cALpBydG.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-9vh5hBjc.js","assets/BadgeSuggere-CvJTl3Yz.js","assets/besoins-BDpEf8un.js","assets/BesoinsEtRegles-B1U47LDL.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/bilan-B-bfPYR0.css","assets/bilan-C4X6XKx3.js","assets/BilanMensuel-ChIrTEQf.js","assets/Branches-DtveNoQG.js","assets/bridges-WpkuVoCK.js","assets/browser-c3U3mMxj.js","assets/Caisse-Co5Mxekr.js","assets/caisse-du-jour-pur-Bkl0yQgk.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-D69bkyeU.js","assets/caisse-fluide-pur-vCFgAtV2.js","assets/Caisses-C7O9dN6z.js","assets/calendrier-BdB9P_Ft.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-e9HfJ9x5.js","assets/campagnes-pur-BPtMauYn.js","assets/Carnet-Dm96C8XB.js","assets/carte-BzYR6qLS.js","assets/carte-_W_-xBPj.css","assets/CarteModal-7WFveYjY.js","assets/CartesCadeaux-CkMMGTOf.js","assets/Catalogue-fxts9JNf.js","assets/CentreDeCommande-B_f1Ci2F.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-wooMUm3f.js","assets/certificat-t0jEuFcG.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CSRlsCVR.js","assets/chiffre-du-jour-pur-DDX28UnI.js","assets/ChiffreDesPrestations-C-ovP18C.js","assets/Classement-Cav6KCho.js","assets/classement-CIDnp0Dh.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-C6Ww4OqJ.js","assets/cloture-du-jour-CmBEB-ez.js","assets/ClotureDuTiroir-qNT7LO2K.js","assets/Coffre-Dh2efTDj.js","assets/components-Dw2AJqtR.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-DVEy4lgM.js","assets/Comptes-CMyDgvG7.js","assets/consultation-B1CBSvbg.js","assets/consultation-CRW6QcWf.css","assets/Consultations-C46JwwTR.js","assets/Consultations-DiE-2_mG.css","assets/consultNotes-BwUTdyF_.js","assets/contexte-de-la-reponse-CxwbhFpD.js","assets/Conversations-BSloX-8f.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-AGO37o5N.js","assets/currency-Cd0clE4P.js","assets/Customers-3tR14Lrq.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-N6ZdWRmh.js","assets/dates-D5L0Wlgh.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-dYBiFgUK.js","assets/Demandes-a8jSIvjK.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-CY65qkJS.js","assets/Depenses-Cr4kvRRG.js","assets/depenses-saisie-cmHWY-2Z.js","assets/devis-CdIRAvZk.css","assets/devis-GHEc8Agp.js","assets/devis-remis-C_WsP4sE.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-yVcWx77w.js","assets/diagnostics-au-trone-D0QjlT0J.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-DHOqHsiM.js","assets/dictee-pur-DbLdyD-U.js","assets/Discussions-D8htywnk.js","assets/dist-9vv0te18.js","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-BgrWCIFb.js","assets/Encaissements-BmBEFH15.js","assets/EnDirect-CLmtamB3.js","assets/enfants--SmOFmQk.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-C8XDOqM_.js","assets/Engagements-XH1WrWvB.js","assets/EntreDeuxSeances-yRV12UDr.js","assets/es-D0Igzrua.js","assets/etoiles-pur-CgRPMSHm.js","assets/Evaluation-B-2yZErI.js","assets/facture-DJmi5VPs.js","assets/Factures-DFekEm8d.js","assets/FenetreDeLAgent-CFztdy4v.js","assets/FenetreDesCivilites-WX0HXAEM.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-BB0kJuPX.js","assets/Fil-ujuyzZBO.js","assets/finances-C8x7Mn4-.css","assets/fon-DIM9cGHr.js","assets/Fournisseurs-Df49YVyG.js","assets/fournisseurs-DOOevvW_.js","assets/foyer-4xbZZ7FU.js","assets/Gerard-Bnv6rIij.css","assets/Gerard-DK0NPuRT.js","assets/gerard-donnees-DVNA7EpS.js","assets/gestes-conversation-C7F_FvHW.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-CtbZh8JD.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-C7eyhGY3.js","assets/ia-centre-CFswX78p.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-p6UvREJe.js","assets/identite-DSvOCxpR.js","assets/index.es-Ach8oNp8.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-DHOLP4Rt.js","assets/jspdf.es.min-DZnrstBc.js","assets/JustePrix-Cd3aOxeM.js","assets/kkiapay-m96T5-Bf.js","assets/kkiapay-widget-CaHBoBVm.js","assets/Laboratoire-BGkrRM_V.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-D8SPZDRN.js","assets/le-caissier-pur-DjjzX0vV.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/LePoint-B_HurXA0.css","assets/LePoint-LR4Tauno.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-CIpk61-b.js","assets/LettresAuDossier-Ia6l5lSi.js","assets/LienMndPay-COHXjYN-.js","assets/Marketing-B6UthT4u.js","assets/MarketingBranche-CenNGeai.js","assets/Marque-00W8Kw2F.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-geZir42g.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-DtPKGxqc.js","assets/momo-C2ZVfV9J.js","assets/MonMois-C6D7sYHQ.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-C8pb-rJP.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-DJWpiCo0.js","assets/Occupation-CBDbEgOw.js","assets/Occupation-DN4LWQ5V.css","assets/opale-BrWa-piX.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-BbdWIC9H.js","assets/paie-du-5-DeJq-K_U.css","assets/paie-du-5-pur-CPiCK8fv.js","assets/paie-par-mtn-_g8PQ10J.js","assets/PaieParMtn-CO8g3Uz_.js","assets/paliers-BCR_Q8Ed.js","assets/Parametres-DI3mxy1Y.js","assets/parcours-zf9bC5Pz.js","assets/Parrainages-CwlRwo2t.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-2YPau2-Z.js","assets/pdf-DR7vwElm.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-BUWqfwov.js","assets/Personas-CaY4YYZe.js","assets/Personnel-5WuEYiFx.js","assets/photo-CP7-L9Vd.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-B12CZl9c.js","assets/Pourboires-CG5Jsovw.js","assets/Predictions-Bwhpa9cl.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-DgQRNy08.js","assets/Prets-DzAwuPBj.js","assets/PrevisionDuMois-BkDNujgl.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/previsions-pur-T7pD71eo.js","assets/Previsions-tCOs8m0I.js","assets/processus-pur-R6U5QcCi.js","assets/Projets-CLUCkPca.js","assets/projets-Cnp_K1DV.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2ZEMRNDU.js","assets/protocoles-Cri2LieQ.js","assets/purify.es-BwoZCkIS.js","assets/qr-BEhQ8Slh.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes--n_AYYU_.js","assets/quiz-5qMPWZVi.js","assets/Rapport-BQ5Ze90_.js","assets/Recommandations-Bev7yOo1.js","assets/regler-DnDZqh1i.js","assets/regler-DVB8DCRa.css","assets/regler-par-fedapay-pur-DNOeqR07.js","assets/relances-pur-D2y8qSQM.js","assets/releve-des-avis-DDw-Vhoc.js","assets/SalonFoyer-BxiV4GWx.js","assets/sceau-BFj4uIiQ.js","assets/secretariat-admin-DZ-QFzxH.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-dgPCzk_P.js","assets/Signatures-BFRqZ3A2.js","assets/SignerUnPdf-DGLmXbjj.js","assets/Synthese-CpyVxMpc.js","assets/SyntheseGraphes-BgmpUVZ_.js","assets/systeme-BT1eBXHN.css","assets/Tableau-UQiZ_hzk.js","assets/temps-BLXgoaG5.js","assets/Textes-5wiXSS9_.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-CN3sXEnT.js","assets/tpe-Cnj9g24r.css","assets/tpe-CYixQNoI.js","assets/tpe-de-poche-pur-BE5B0FWf.js","assets/TpeDePoche-DwSSfUfe.js","assets/trone-20H9dRye.css","assets/trone-DjsULLSk.js","assets/useAudiences-BNMTjO1z.js","assets/useClotureDuJour-DMw0xAmj.js","assets/visios-amKbOe2H.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-CykACdlY.js","assets/_admin-nfYG1Ggm.js","assets/_contrat-BSqq4I2T.js","assets/_piece-Bb9ip6y_.js","assets/_reuni-B9VKAn7v.js","assets/_shared-DPZ-vNBD.js","assets/_signature-CL4qDCM5.js","assets/_ui-BrUDlmuM.css","assets/_ui-CFtjRnAS.js"];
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
