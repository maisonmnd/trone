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
const BUILD = "20261203121826";
const A_GARDER = ["./","assets/abonnements-BBT1R3Nf.js","assets/Abonnements-BJyH1Rva.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-CeA44dy4.js","assets/Acces-CI73NdDu.js","assets/accord-des-nouvelles-pur-3IvSMxJV.js","assets/AFaire-BC9CQbnK.js","assets/afaire-DXd_28H6.js","assets/Agents-CHHefMlY.js","assets/agents-donnees-CEf2VSSc.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-DJM7te5x.js","assets/AlbumDeLaTete-BUfsUGhn.js","assets/Analytics-CkuNywEe.js","assets/App-CGnWXV7e.js","assets/Appels-tA6-xXa9.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-C8S0BbY-.css","assets/Assistants-DSGRVfHq.js","assets/AtelierDesContenus-CYWWB0om.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-f0xz0HVh.js","assets/Aujourdhui-BOYHNqUz.js","assets/Aujourdhui-C-o_K2JZ.js","assets/Aujourdhui-D-vG4Mgc.css","assets/auth-BGB1Yz8w.js","assets/avant-le-fauteuil-lecture-CDIdX8ip.js","assets/AvantLeFauteuil-DGAW2pad.js","assets/avis-fiches-DmbTi5ea.js","assets/avis-google-pont-D7L6Ofyr.js","assets/AvisGoogle-BnpYqTSH.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-COFRCqAL.js","assets/BadgeSuggere-CPqqkSWi.js","assets/besoins-BCoJGmYE.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-CDay_pJ9.js","assets/bilan-B-bfPYR0.css","assets/bilan-DE_lfvep.js","assets/BilanMensuel-CbAOtRTE.js","assets/Branches-CASfPml_.js","assets/bridges-LefIsBam.js","assets/browser-BzBbrBKd.js","assets/Caisse-Cpvqi4Lr.js","assets/caisse-du-jour-pur-57Gp4hTR.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-B1wd81jD.js","assets/caisse-fluide-pur-DfxnR4Wq.js","assets/Caisses-DTOA-TAg.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-Bm_FTyAh.js","assets/campagnes-pur-ChqdcC8m.js","assets/Carnet-Cn5YWF0c.js","assets/carte-jjE1yawH.js","assets/carte-_W_-xBPj.css","assets/CarteModal-hXeEQNRL.js","assets/CartesCadeaux-BQbPF1JE.js","assets/Catalogue-BzIqvrhm.js","assets/CentreDeCommande-CCFtdi_J.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-DlK07qt-.js","assets/certificat-DGbSA1qz.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-xEM61UlC.js","assets/chiffre-du-jour-pur-CAPbtoNE.js","assets/ChiffreDesPrestations-Ar2L_4jB.js","assets/Classement-Bn3WzFR9.js","assets/classement-CLTWl06Q.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-BlnagPo3.js","assets/cloture-du-jour-B9CguFyw.js","assets/ClotureDuTiroir-CIFYgMAq.js","assets/Coffre-B-rLBIJZ.js","assets/components-BHXpusL2.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-Dm6anxdZ.js","assets/Comptes-DIgapn9d.js","assets/compteur-des-remises-pur-C-WPt6Ni.js","assets/consultation-B6ia58r0.js","assets/consultation-CRW6QcWf.css","assets/Consultations-6ZGu9w8l.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-zxKAn6vT.js","assets/consultNotes-46d_JNST.js","assets/contexte-de-la-reponse-CsNUCQAT.js","assets/Conversations-Bvxji-VS.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-DiXOzI8g.js","assets/currency-Cd0clE4P.js","assets/Customers-DL_inolB.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DA9J6vMW.js","assets/dates-D5vi_rnl.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-CQa08GZd.js","assets/Demandes-_YyCUvmh.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-C4EYZLhm.js","assets/Depenses-Di10DaRs.js","assets/depenses-saisie-D6UuA4gG.js","assets/devis-CdIRAvZk.css","assets/devis-DlUfOZ-v.js","assets/devis-remis-ChlP28xa.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-B6RNkae8.js","assets/diagnostics-au-trone-BKHtivk4.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-DTIuDeY8.js","assets/dictee-pur-CinN-nVa.js","assets/Discussions-CVNFojv3.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-S2ZqYtzs.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-Dut4r1mV.js","assets/Encaissements-BmLgxWcz.js","assets/EnDirect-DweN9BP6.js","assets/enfants-BZLyLcUc.js","assets/Engagements-C27dmdtL.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-B_5OzzFF.js","assets/engagements-du-mois-BgoIYZZD.js","assets/EntreDeuxSeances-Bl0wUFdd.js","assets/es-CowmAiSe.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-CwBDIZ3b.js","assets/facture-CJro2yep.js","assets/Factures-BAjaBo2l.js","assets/FenetreDeLAgent-C5205eRG.js","assets/FenetreDesCivilites-Bn1ggR62.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-BN2_3F2d.js","assets/Fil-Dj3nysQI.js","assets/finances-C8x7Mn4-.css","assets/fon-B9FQCDc_.js","assets/Fournisseurs-CR8Fsu7b.js","assets/fournisseurs-inpp086E.js","assets/foyer-DefdHO-0.js","assets/Gerard-DjSBmkUt.js","assets/gerard-donnees-BINXhCxB.js","assets/Gerard-jehyrU9_.css","assets/gestes-conversation-C6ZSCKKf.js","assets/gestes-du-dossier-Gsffl_oB.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-Cm2YUK7c.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-DPY4yGNA.js","assets/ia-centre-CHMQSdvu.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-CaMK1IXE.js","assets/index.es-DCbzz2W5.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-BWv9GgCS.js","assets/jspdf.es.min-DRFtsaNU.js","assets/JustePrix-BgCNigW0.js","assets/kkiapay-DyNNCFDs.js","assets/kkiapay-widget-CaHBoBVm.js","assets/Laboratoire-Dm21H-Co.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-BuGeGUO9.js","assets/LaMargeReelle-CJGEAG0f.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-Drg-fdNo.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-DfFx8Mfo.js","assets/LePoint-BGj1ZaYr.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-DTzXIe7q.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-CIolgo9v.js","assets/LettresAuDossier-D-wdOoJc.js","assets/LienMndPay-CQoE4Wdi.js","assets/Marketing-BwRq2KEe.js","assets/MarketingBranche-BDwpH8p6.js","assets/Marque-BYH7N1Zl.js","assets/MesPourboires-C0AbMu55.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-tzELQSP_.js","assets/MesTaches-B_-ZtK9V.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-DTQ523Dm.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-CdpEe-zb.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-U3XCfgf4.js","assets/Occupation-Cq5yAVf2.js","assets/Occupation-DN4LWQ5V.css","assets/opale-lwCDWUQl.js","assets/opale-plafond-pur-DC7o41fN.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-6P9xnmVi.js","assets/paie-du-5-DeJq-K_U.css","assets/paie-du-5-pur-DcpZnEIF.js","assets/paie-par-mtn-CobLqr9m.js","assets/PaieParMtn-CC_4IB0W.js","assets/paliers-DWSfTU6I.js","assets/Parametres-DRwIhvhw.js","assets/parcours-Cvxq7M7D.js","assets/Parrainages-CtJJyAFW.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-CNC6cn7G.js","assets/pdf-B5VyHNAQ.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-CFl71Z09.js","assets/Personnel-CKjONwmg.js","assets/photo-D5eHbtvW.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-DQ-avdUR.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-TQz3exDZ.js","assets/Predictions-DyDI-SiY.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-DeVKPxtb.js","assets/Prets-C4--OveW.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-cL1-sP_M.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-ibFa7yMR.js","assets/previsions-pur-LOt9-2Ek.js","assets/processus-pur-BQfB0v1T.js","assets/Projets--glOpct2.js","assets/projets-BS5fVayx.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2ZEMRNDU.js","assets/protocoles-BDWv8Lrs.js","assets/purify.es-BwoZCkIS.js","assets/qr-BduZJK7C.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-Dpb3NgKZ.js","assets/quiz-5qMPWZVi.js","assets/Rapport-BkX8DXhM.js","assets/Recommandations-BJBiw5t7.js","assets/regler-BgOhZMuD.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-BKq9TiPD.js","assets/releve-des-avis-D7w9YCj8.js","assets/SalonFoyer-CckU7d_p.js","assets/sceau-CIcQ18Pq.js","assets/secretariat-admin-DuXrc4qc.js","assets/Secretariat-B_9wWc9-.js","assets/Secretariat-Cy79Zw30.css","assets/Signatures-C34Mdeou.js","assets/SignerUnPdf-C1ih3GIx.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-f3mbiqel.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-z3xTipvQ.js","assets/systeme-BT1eBXHN.css","assets/Tableau-CElyFD3s.js","assets/tableau-de-bord-donnees-C1APKpDq.js","assets/temps-ClgFTkVC.js","assets/Textes-BHkCJnrU.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-DQCSLNKK.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-Bw_BlelW.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/tpe-Dgpm5Vxn.js","assets/TpeDePoche-Cd_8F6_E.js","assets/Tresorerie-DseOGQne.js","assets/Tresorerie-DZETscyM.css","assets/trone-CSN2k7vr.css","assets/trone-DfKAezbF.js","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-DCq2Cmka.js","assets/useClotureDuJour-B1R8_tTo.js","assets/visios-BkxJGveM.js","assets/Vitrine-BTfAP2c2.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-C6FuhkG9.js","assets/_contrat-Cd1ybaHh.js","assets/_piece-FymSaD0b.js","assets/_reuni-CT6qVTcv.js","assets/_shared-C4RK8upY.js","assets/_signature-BtXHgYYJ.js","assets/_ui-BrUDlmuM.css","assets/_ui-DeoBpMXS.js"];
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
