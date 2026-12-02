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
const BUILD = "20261202144519";
const A_GARDER = ["./","assets/Abonnements-Bzu4__w1.js","assets/abonnements-CarZWTjC.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-KKEq6cXE.js","assets/Acces-DMuKOPvf.js","assets/accord-des-nouvelles-pur-HRxvl4zI.js","assets/AFaire-DM5LfGmT.js","assets/afaire-Dsy-iE5_.js","assets/Agents-BRI2-UiX.js","assets/agents-donnees-DudeRL1p.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Analytics-CZcSRNvG.js","assets/App-aBA1s_Nr.js","assets/Appels-sqxhpcdl.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-D9i2Xwmg.css","assets/Assistants-DFmfzutM.js","assets/AtelierDesContenus-Cv2DoiBy.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-B1FP6J_n.js","assets/Aujourdhui--ZluLZ87.js","assets/Aujourdhui-D-vG4Mgc.css","assets/Aujourdhui-Fmny-Q9y.js","assets/auth-BFmS32aX.js","assets/avant-le-fauteuil-lecture-Bkfb_-dG.js","assets/AvantLeFauteuil-S3gOJFyT.js","assets/avis-fiches-CoiUoiBY.js","assets/avis-google-pont-CityR-ip.js","assets/AvisGoogle-BPy5sdjf.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-Do0yvoyM.js","assets/BadgeSuggere-CiqpAyHg.js","assets/besoins-DhcJkaCF.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-ED2WCBVm.js","assets/bilan-B-bfPYR0.css","assets/bilan-CNfO45FQ.js","assets/BilanMensuel-BEyZzv8i.js","assets/Branches-CP-CRFjN.js","assets/bridges-D130WVDK.js","assets/browser-c3U3mMxj.js","assets/Caisse-CvKUxjB9.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-mADBXmxp.js","assets/caisse-du-soir-BVitgvE5.js","assets/caisse-fluide-pur-BPr5wJJs.js","assets/Caisses-BQXeaDW8.js","assets/calendrier-BdB9P_Ft.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-BvVF3O7R.js","assets/campagnes-pur-NOqhZEMi.js","assets/Carnet-BRAedGE2.js","assets/carte-xof_a6xV.js","assets/carte-_W_-xBPj.css","assets/CarteModal-DpJskXwf.js","assets/CartesCadeaux-B5BVS67u.js","assets/Catalogue-C_GYCnFx.js","assets/CentreDeCommande-DQSrwCK_.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-Dc7JD6_x.js","assets/certificat-BWuBLu2Q.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-BY32E7eC.js","assets/chiffre-du-jour-pur-Cb1sAkXd.js","assets/ChiffreDesPrestations-CzmNofUM.js","assets/Classement-BTMkp7Y1.js","assets/classement-C5w_oyiL.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-BgaIeeFE.js","assets/cloture-du-jour-flTwLlim.js","assets/ClotureDuTiroir-DUm__abI.js","assets/Coffre-bFFn1CY4.js","assets/components-DT2vk14E.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-BIsUrFZo.js","assets/Comptes-ifBzrd3T.js","assets/compteur-des-remises-pur-C9EaNfcp.js","assets/consultation-CRW6QcWf.css","assets/consultation-D7xUkfh7.js","assets/Consultations-Cw4QThGb.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-DIWxotW2.js","assets/consultNotes-B5LYrSVq.js","assets/contexte-de-la-reponse-CQ0xHyAZ.js","assets/Conversations-Bs0gMTG5.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-DOcYTSYh.js","assets/currency-pjFG2Qn4.js","assets/Customers-ylgVf6fS.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-D2cOxCH3.js","assets/dates-DAYsiE8l.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-DS9sKfDA.js","assets/Demandes-B5iQItu2.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-ZDL7jJnW.js","assets/Depenses-CtD-rSuD.js","assets/depenses-saisie-yWdpgm-Y.js","assets/devis-CCb5hUDH.js","assets/devis-CdIRAvZk.css","assets/devis-remis-DsQhP1Yc.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-BGwCnh2G.js","assets/diagnostics-au-trone-Dst0tuzC.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-CZM_0teI.js","assets/dictee-pur-IBJi4xWF.js","assets/Discussions-CLU3l6EG.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-CHyhWx8d.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-BUff5gjH.js","assets/Encaissements-C7EvgqET.js","assets/EnDirect-DnCIoPLK.js","assets/enfants-Be5C9Mt-.js","assets/Engagements-B73RYbKq.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-BQVb9llA.js","assets/engagements-du-mois-B9YbQFXz.js","assets/EntreDeuxSeances-C__6gX2y.js","assets/es-C5LalNzy.js","assets/etoiles-pur-CgRPMSHm.js","assets/Evaluation-DhNLClJs.js","assets/facture-BTB9kdvN.js","assets/Factures-D8TTwx1Y.js","assets/FenetreDeLAgent-GCa_PZzt.js","assets/FenetreDesCivilites-DG8roz_W.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-CGn-mrh4.js","assets/Fil-Bf0IkK7b.js","assets/finances-C8x7Mn4-.css","assets/fon-BZPMfPC8.js","assets/Fournisseurs-BMryTj3q.js","assets/fournisseurs-g0DC6vhJ.js","assets/foyer-B_w5dJmP.js","assets/Gerard-Bnv6rIij.css","assets/Gerard-cGpznm6C.js","assets/gerard-donnees-KFuOBHYy.js","assets/gestes-conversation-Gg2TxA5F.js","assets/gestes-du-dossier-DmWUQImj.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-xpHuNieh.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-BSlEqMNA.js","assets/ia-centre-CX7JyKQd.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-Bp8CiqCH.js","assets/index.es-DQr796Cf.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-CNUffpLL.js","assets/jspdf.es.min-BhAi1-Rk.js","assets/JustePrix-CsHXaJyZ.js","assets/kkiapay-B560wh7H.js","assets/kkiapay-widget-CaHBoBVm.js","assets/Laboratoire-ByTbKCYn.js","assets/LaJournee-Bnfao3Ei.js","assets/LaJournee-Bn_G0HCt.css","assets/le-caissier-pur-BHLHU7dn.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/LePoint-B_HurXA0.css","assets/LePoint-CApn1GKF.js","assets/les-paiements-DJhNg4we.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-CMC6r5in.js","assets/LettresAuDossier-BnLfxp7w.js","assets/LienMndPay-DguJXcCL.js","assets/maison-intelligente-pur-C3Xyeobm.js","assets/Marketing-DsyNP4X6.js","assets/MarketingBranche-Cbwm_Qg3.js","assets/Marque-C7anoalg.js","assets/MesPourboires-Bshb2u-Z.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-wGbKNIUL.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-DSnPP_H8.js","assets/momo-C2ZVfV9J.js","assets/MonMois-Cs_k0chl.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-D1QR7rp5.js","assets/objectifs-D69Syw2T.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/Occupation-CC8lPybh.js","assets/Occupation-DN4LWQ5V.css","assets/opale-ogt7zAD6.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-CTvDWj6C.js","assets/paie-du-5-DeJq-K_U.css","assets/paie-du-5-pur-DcpZnEIF.js","assets/paie-par-mtn-BJrCmrfe.js","assets/PaieParMtn-C6uwtwww.js","assets/paliers-BfoVDJQM.js","assets/Parametres-Cy7ubsuV.js","assets/parcours-C_J7-E-k.js","assets/Parrainages-Dy7SQ-D3.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-Ba8F_DOm.js","assets/pdf-BoD4EquS.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-BE3B4ZfI.js","assets/Personnel-ChQE0Jr0.js","assets/photo-Bv5qNSno.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-D9U5s7o0.js","assets/Pourboires-C2TnkTCO.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-D3z19Z3z.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-D-wmsGsA.js","assets/Prets-oq99lfl3.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-D_31rHPJ.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-BG4f58-_.js","assets/previsions-pur-CxllqH-V.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-BM_--cDB.js","assets/projets-C4dkxmse.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2ZEMRNDU.js","assets/protocoles-BR78DZnB.js","assets/purify.es-BwoZCkIS.js","assets/qr-DhOMnWIW.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-C6Zy9Udn.js","assets/quiz-5qMPWZVi.js","assets/Rapport-CRvFOr9G.js","assets/Recommandations-B5bSupJa.js","assets/regler-DcmqHcid.js","assets/regler-DVB8DCRa.css","assets/regler-par-fedapay-pur-BQHBzj2U.js","assets/releve-des-avis-DCYhBCZr.js","assets/SalonFoyer-Da3IB9w4.js","assets/sceau-CKVCOmNo.js","assets/secretariat-admin-DowSCUI7.js","assets/Secretariat-CSIuSrW4.js","assets/Secretariat-Cy79Zw30.css","assets/Signatures-D1sLpGTE.js","assets/SignerUnPdf-D2sriplv.js","assets/Synthese-CBPt-raD.js","assets/SyntheseGraphes-DwiWvNUp.js","assets/systeme-BT1eBXHN.css","assets/Tableau-CPXA8N1N.js","assets/tableau-de-bord-donnees-E0Um1qPr.js","assets/temps-BD7HBtVS.js","assets/Textes-BCR6aaAD.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-CRfbzzLS.js","assets/tpe-BQvyznFq.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-DRoekewN.js","assets/tpe-de-poche-pur-BE5B0FWf.js","assets/TpeDePoche-BxrA-uX0.js","assets/Tresorerie-DZETscyM.css","assets/Tresorerie-thWsEhL9.js","assets/trone-63CX3zEx.js","assets/trone-BqkBMkRs.css","assets/useAudiences-C5M-bIKc.js","assets/useClotureDuJour-q3xmQxHh.js","assets/visios-RW-yihNy.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-C4qKKJjE.js","assets/_admin-CJblWVpN.js","assets/_contrat-laa649gP.js","assets/_piece-BpCoGF2k.js","assets/_reuni-DAz3dS7F.js","assets/_shared-Dn8Gz6K0.js","assets/_signature-DvnW5wUl.js","assets/_ui-BrUDlmuM.css","assets/_ui-wDsT4Krm.js"];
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
