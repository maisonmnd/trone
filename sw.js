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
const BUILD = "20261201084928";
const A_GARDER = ["./","assets/abonnements-B9q2bWYj.js","assets/Abonnements-BJgJktOw.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-BafAMFoA.js","assets/Acces-CFmcRjW_.js","assets/accord-des-nouvelles-pur-BGTq65pJ.js","assets/AFaire-7A4A9YSo.js","assets/afaire-vqhcI_H8.js","assets/Agents-CEWnvDME.js","assets/agents-donnees-D4HmpSD6.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Analytics-VH5-54ox.js","assets/App-DEHggZQ_.js","assets/Appels-2G6KHJar.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-D9i2Xwmg.css","assets/Assistants-DGdpdx88.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-Qxfo1dXI.js","assets/Audience-DfsDbON4.js","assets/Aujourdhui-D9gR3R7o.js","assets/auth-0kvh-TdF.js","assets/avant-le-fauteuil-lecture-DH4n-Q4X.js","assets/AvantLeFauteuil-C0fur9hw.js","assets/avis-fiches-CXi6kXCt.js","assets/avis-google-pont-BSjR2MOL.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-G6PPLuuk.js","assets/BadgeEssai-xoJ-0OJX.js","assets/BadgeSuggere-C0xNqTxz.js","assets/besoins-DsHO2rnw.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-C2X0MPq6.js","assets/bilan-B-bfPYR0.css","assets/bilan-YIUFbRdX.js","assets/BilanMensuel-DPBz9o6e.js","assets/Branches-BRTN9o8l.js","assets/bridges-DejAqSGM.js","assets/browser-c3U3mMxj.js","assets/Caisse-CiUMdCji.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DdNMK82-.js","assets/caisse-du-soir-0a7mGGd2.js","assets/caisse-fluide-pur-BGbAT_mf.js","assets/Caisses-Ccg4PmcJ.js","assets/calendrier-BdB9P_Ft.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-BILbY1_R.js","assets/campagnes-pur-SZ_8UK69.js","assets/Carnet-DPY-sUEc.js","assets/carte-BlVL-kSh.js","assets/carte-_W_-xBPj.css","assets/CarteModal-C6FQBiCV.js","assets/CartesCadeaux-pz3LvYi8.js","assets/Catalogue-AOLyReHI.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-D_oP6k63.js","assets/Cercle-BnGrOgXs.js","assets/certificat-OpPB1Clt.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-BimQloUF.js","assets/chiffre-du-jour-pur-BBoiZ4HC.js","assets/ChiffreDesPrestations--uwq2Iw9.js","assets/Classement-B8fX0tA7.js","assets/classement-Gqw890L6.js","assets/classement-pur-DgNYRo7t.js","assets/Classement-T9x-HPwd.css","assets/client-CvlEaked.js","assets/cloture-du-jour-D1bnSR8L.js","assets/ClotureDuTiroir-DuOGfHCE.js","assets/Coffre-pow7ykaV.js","assets/components-Cxqm3Npf.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-qswvr4zf.js","assets/Comptes-CEkmQ3pJ.js","assets/consultation-CRW6QcWf.css","assets/consultation-DCoggrKY.js","assets/Consultations-DiE-2_mG.css","assets/Consultations-DrJYDeVT.js","assets/consultNotes-mLGZq9XG.js","assets/contexte-de-la-reponse-DWeSOV7-.js","assets/Conversations-C--VXltM.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-BnG2U_1t.js","assets/currency-Cd0clE4P.js","assets/Customers-BKv--f9N.js","assets/Dashboard-B5-X7rGW.js","assets/Dashboard-BTJPE8sY.css","assets/dates-BLCf58a-.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-CPG2KEWc.js","assets/Demandes-DkTi9gih.js","assets/DepenseEnUnePhrase-1GkmRk2f.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/Depenses-cGV2jang.js","assets/depenses-saisie-DtAyfz0w.js","assets/devis-CdIRAvZk.css","assets/devis-Dn9RBqj6.js","assets/devis-remis-BC5IYiRU.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-BvxDcOUQ.js","assets/diagnostics-au-trone-f5lYUpfp.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-DrJEx6jK.js","assets/dictee-pur-CZyR0kTs.js","assets/Discussions-BvUs3LUQ.js","assets/dist-9vv0te18.js","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-Tb3ipzTC.js","assets/Encaissements-DU72THGF.js","assets/EnDirect-DgXOuhUg.js","assets/enfants-dXosKGPW.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-CE84qpUa.js","assets/Engagements-DIdtt6CA.js","assets/EntreDeuxSeances-D6ZSA8ck.js","assets/es-DcZ9dRsO.js","assets/etoiles-pur-CgRPMSHm.js","assets/Evaluation-C6xU7yuu.js","assets/facture-Derop3JB.js","assets/Factures-BMJvIpqm.js","assets/FenetreDeLAgent-DbtYXglE.js","assets/FenetreDesCivilites-CgM9Ewwe.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-Cw79DHHM.js","assets/Fil-C-poy-zS.js","assets/finances-C8x7Mn4-.css","assets/fon-C_8Z2fbp.js","assets/fournisseurs-BhjUf1-S.js","assets/Fournisseurs-Brg4D4gG.js","assets/foyer-DyAluC0_.js","assets/Gerard-Bnv6rIij.css","assets/gerard-donnees-A2ZZsVJi.js","assets/Gerard-I8r0QBwR.js","assets/gestes-conversation-Bt3Pv5kD.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-D5MaFJLA.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-XE-WP5bq.js","assets/ia-centre-Lm8A1Mj2.js","assets/ia-diagnostic-pur-qGnFEvys.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-p6UvREJe.js","assets/identite-CqX81JIq.js","assets/index.es-C9Z2LdHn.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-CUyPBnxw.js","assets/jspdf.es.min-DvDwWBiT.js","assets/JustePrix-BKRBIQ6e.js","assets/kkiapay-CkqR0Iqk.js","assets/kkiapay-widget-CaHBoBVm.js","assets/Laboratoire-Cox0F9yl.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-Bpjcz0rf.js","assets/le-caissier-pur-MnH9wtTM.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/LePoint-Bz2TLGOY.js","assets/LePoint-B_HurXA0.css","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-Rv7JC_Lm.js","assets/LettresAuDossier-B8XFkYbM.js","assets/LienMndPay-CJ5L3Xce.js","assets/Marketing-hSGUAH-6.js","assets/MarketingBranche-Cg_CTLGJ.js","assets/Marque-BjmkohmZ.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-Dk0XSZ6N.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-DIemWJX9.js","assets/momo-C2ZVfV9J.js","assets/MonMois-Cwpqq3ym.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DSpB7LM-.js","assets/objectifs-Czx7LhmE.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-l5Rvw9CA.js","assets/opale-f-xyB063.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-DeJq-K_U.css","assets/paie-du-5-pur-CPiCK8fv.js","assets/paie-du-5-S0yHGwuY.js","assets/paie-par-mtn-COfAalxP.js","assets/PaieParMtn-BD2jKQ5i.js","assets/paliers-CZQneiC3.js","assets/Parametres-OARIQJDK.js","assets/parcours-CEge-Wzv.js","assets/Parrainages-DqUo1TEc.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-CJdxJ1Ro.js","assets/pdf-D3AYMiI5.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-BUWqfwov.js","assets/Personas-3Ey5WnfL.js","assets/Personnel-BFmpoQRT.js","assets/photo-46aTxukA.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-JvZsnfe2.js","assets/Pourboires-BXx3D3O2.js","assets/Predictions-DCGXYFaj.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-B_d4gV5C.js","assets/Prets-CQ_f1314.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-Dm4Yas_E.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-Dxgdez51.js","assets/previsions-pur-DOZrQ6Vx.js","assets/processus-pur-R6U5QcCi.js","assets/Projets-BWys98wj.js","assets/Projets-COO7WDEE.css","assets/projets-Dy_i-xMN.js","assets/projets-pur-2ZEMRNDU.js","assets/protocoles-DRJ5M4ct.js","assets/purify.es-BwoZCkIS.js","assets/qr-DB-BSV_v.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-DW3P4PcO.js","assets/quiz-5qMPWZVi.js","assets/Rapport-JKPV-_vF.js","assets/Recommandations-DI3GZFqn.js","assets/regler-DVB8DCRa.css","assets/regler-par-fedapay-pur-BZXYa_CD.js","assets/regler-RhY9dFac.js","assets/relances-pur-C9iUwl2e.js","assets/releve-des-avis-Ck7r6CbX.js","assets/SalonFoyer-ZhHtrE6g.js","assets/sceau-DzI_-ckO.js","assets/secretariat-admin-CtbjVZVF.js","assets/Secretariat-BCOxIA11.js","assets/Secretariat-Cy79Zw30.css","assets/Signatures-DMzHNgXE.js","assets/SignerUnPdf-BcEengv_.js","assets/Synthese-CdJ6Gchw.js","assets/SyntheseGraphes-CbHw-D2d.js","assets/systeme-TPy-pF7j.css","assets/Tableau-BNDp4PXM.js","assets/temps-P4l7MeD3.js","assets/Textes-DLpOzRbT.css","assets/Textes-Dyq4o2cb.js","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-DaLoX3pG.js","assets/tpe-CeclhaIX.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-pur-BE5B0FWf.js","assets/TpeDePoche-CTOwoR7O.js","assets/trone-DGbwNaxO.js","assets/trone-DxSYFLkY.css","assets/useAudiences-Be9piYqr.js","assets/useClotureDuJour-BVcVGupn.js","assets/visios-Du6sVWrL.js","assets/Vitrine-A7SvtxqX.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-D5iSJl9t.js","assets/_contrat-B3zojIiJ.js","assets/_piece-B_inZFtH.js","assets/_reuni-B7QSj5-t.js","assets/_shared-DgG3uLNf.js","assets/_signature-BKIAg9zt.js","assets/_ui-BrUDlmuM.css","assets/_ui-CvQVjyKJ.js"];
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
