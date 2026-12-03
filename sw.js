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
const BUILD = "20261203110417";
const A_GARDER = ["./","assets/Abonnements-DTY7p2DH.css","assets/Abonnements-DZBdotbW.js","assets/abonnements-PQ-2lmpy.js","assets/Academie-BUjUbU51.js","assets/Acces-t5d_8Mzj.js","assets/accord-des-nouvelles-pur-BjhTQSqG.js","assets/AFaire-BHB6anwU.js","assets/afaire-BQzZvC0Q.js","assets/agents-donnees-BAOjdI4z.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Agents-tA7FT6ek.js","assets/Analytics-DzipfRhu.js","assets/App-C2jov81i.js","assets/Appels-BN3i8Bd-.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-C8S0BbY-.css","assets/Assistants-DmXF_u6o.js","assets/AtelierDesContenus-BK_lg3Nc.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-CqVTG0sx.js","assets/Aujourdhui-Cae22kX2.js","assets/Aujourdhui-D-vG4Mgc.css","assets/Aujourdhui-Dxifn1Fb.js","assets/auth-CPwg5fkV.js","assets/avant-le-fauteuil-lecture-upnxJ2Yo.js","assets/AvantLeFauteuil-C45xUhgL.js","assets/avis-fiches-DVWEQwq5.js","assets/avis-google-pont-CxNp-wVo.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-mu0n1aQe.js","assets/BadgeEssai-C-Otovo_.js","assets/BadgeSuggere-BOWub0Xr.js","assets/besoins-9IiZcpx7.js","assets/BesoinsEtRegles-BKx12vLk.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/bilan-B-bfPYR0.css","assets/bilan-CR3kdUDd.js","assets/BilanMensuel--7lpxVwn.js","assets/Branches-DY4rJnql.js","assets/bridges-DnZefgRo.js","assets/browser-c3U3mMxj.js","assets/Caisse-9b_2n_I3.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-CnpQ9ZEk.js","assets/caisse-du-soir-BhSGh75M.js","assets/caisse-fluide-pur-d_RJyYth.js","assets/Caisses-DdLCbcQV.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-DpXpP7nJ.js","assets/campagnes-pur-gy4eREnj.js","assets/Carnet-DBgdBRa5.js","assets/carte-CFQFa-6e.js","assets/carte-_W_-xBPj.css","assets/CarteModal-DgH7q69t.js","assets/CartesCadeaux-BKS9DrD7.js","assets/Catalogue-CGvMM_Uw.js","assets/CentreDeCommande-CAXCQ54H.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-D2fowtlr.js","assets/certificat-Wp_QOE0q.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-DXEQfg-K.js","assets/chiffre-du-jour-pur-BwUWehL5.js","assets/ChiffreDesPrestations-Z2D3YPZp.js","assets/Classement-DJnpMvwC.js","assets/classement-Dq7h-xsL.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-QVF8_T8q.js","assets/cloture-du-jour-fgWyAJfY.js","assets/ClotureDuTiroir-BuhOLKPr.js","assets/Coffre-BIWIdChM.js","assets/components-7MWeNXb_.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-Dm_eeP8z.js","assets/Comptes-PBbGNepa.js","assets/compteur-des-remises-pur-BFr1MlxP.js","assets/consultation-CmiZgaC0.js","assets/consultation-CRW6QcWf.css","assets/Consultations-D3h68Bis.js","assets/ConsultationsVisios-CviGNFDX.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-CcUkvCtb.js","assets/contexte-de-la-reponse-vFfvQ1um.js","assets/Conversations-38eiPn9J.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-fvUiip4O.js","assets/currency-Cd0clE4P.js","assets/Customers-BpBBiq_J.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DvZhkvGf.js","assets/dates-n8X7BYRK.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-CgalYGxz.js","assets/Demandes-zXMQTymQ.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-BUPNryGi.js","assets/Depenses-DQOv6ekc.js","assets/depenses-saisie-0j5C-7oi.js","assets/devis-CdIRAvZk.css","assets/devis-D2yKqsAv.js","assets/devis-remis-C94Mopk7.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-HdvdVg2L.js","assets/diagnostics-au-trone-CdL1MDNo.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-CNG7_Y8O.js","assets/dictee-pur-CCtbvK0a.js","assets/Discussions-jGWFMA4g.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-BrRmBuyK.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-YwSlcmwn.js","assets/Encaissements-DyUqnUZs.js","assets/EnDirect-DMIsMH_n.js","assets/enfants-DRVS1xMP.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-B1uMRygK.js","assets/engagements-du-mois-CPzR0VYp.js","assets/Engagements-gPYHzh0k.js","assets/EntreDeuxSeances-EDA6lBIW.js","assets/es-DFVRe8Uu.js","assets/etoiles-pur-CgRPMSHm.js","assets/Evaluation-B7I5Te9h.js","assets/facture-BNahbCVC.js","assets/Factures-DFRl0ujx.js","assets/FenetreDeLAgent-BBZlhDcj.js","assets/FenetreDesCivilites-CK1Iluqs.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-jb67KMDo.js","assets/Fil-DPsotn2W.js","assets/finances-C8x7Mn4-.css","assets/fon-BZRNMGjR.js","assets/Fournisseurs-C5GvNZpv.js","assets/fournisseurs-rsl9XiV8.js","assets/foyer-Cpsf7Xgn.js","assets/Gerard-D49Rwbys.js","assets/gerard-donnees-BywOQuw0.js","assets/Gerard-jehyrU9_.css","assets/gestes-conversation-MJlawQIA.js","assets/gestes-du-dossier-Bvac2vOn.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-sA-i26D9.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-C2CvzlIF.js","assets/ia-centre-CWnsUCDj.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-BGQc4UWr.js","assets/index.es-CIUyYWbQ.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-Dx2JBzmI.js","assets/jspdf.es.min-0kKb1tEn.js","assets/JustePrix-CQCk7W30.js","assets/kkiapay-j09Q86Mv.js","assets/kkiapay-widget-CaHBoBVm.js","assets/Laboratoire-Ct3EvI-J.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-pnHLiE2B.js","assets/LaMargeReelle-B58fLZH2.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-YrmEb_WN.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-CcepWrZO.js","assets/LePoint-B_HurXA0.css","assets/LePoint-C2FxTa0g.js","assets/les-paiements-CfH_nWqV.js","assets/LesPaiements-BXv8LCs8.js","assets/LesPaiements-C9cEZlne.css","assets/LettresAuDossier-CAVLhiR9.js","assets/LienMndPay-CiJnNTas.js","assets/Marketing-BCIqBh0o.js","assets/MarketingBranche-BbRZL_Fb.js","assets/Marque-BtYDUHiU.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-DV0R77Yq.js","assets/message-du-foyer-pur-DvgA8W-L.js","assets/MesTaches-BwlY7_z1.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-Co7I-pOn.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-C_1SZr8Q.js","assets/objectifs-BP2DEahh.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/Occupation-Co0Bo9NR.js","assets/Occupation-DN4LWQ5V.css","assets/opale-BUGSjmE3.js","assets/opale-plafond-pur-BUeuajnX.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-DeJq-K_U.css","assets/paie-du-5-DVEtwl3j.js","assets/paie-du-5-pur-DcpZnEIF.js","assets/paie-par-mtn-CzMwrAlQ.js","assets/PaieParMtn-DikSxMi6.js","assets/paliers-BuA_p80L.js","assets/Parametres-B-qp3iNI.js","assets/parcours-BQLb38kj.js","assets/Parrainages-C6y_mFE5.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-Cob8VJB-.js","assets/pdf-DjyTH1_U.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-DayGdcm1.js","assets/Personnel-t5sKquOW.js","assets/photo-D9YsB_Da.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-Ckvq4tT1.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-DkWgJYWj.js","assets/Predictions-mWJC070X.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-BdKUs3y4.js","assets/Prets-CmqKqQ-O.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DiQztG5q.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-azkQU0mS.js","assets/previsions-pur-BRC-UzPb.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-COO7WDEE.css","assets/Projets-DdAFJq9u.js","assets/projets-DGTr_czN.js","assets/projets-pur-2ZEMRNDU.js","assets/protocoles-DixWb0GG.js","assets/purify.es-BwoZCkIS.js","assets/qr-DKxq9J7v.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-DEHHfmkH.js","assets/quiz-5qMPWZVi.js","assets/Rapport-uqi1QrCn.js","assets/Recommandations-DUG6pHAN.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-B6CwxrF1.js","assets/regler-uIgsUtz5.js","assets/releve-des-avis-BgPvPRGW.js","assets/SalonFoyer-5s5CC1XL.js","assets/sceau-DzO4v67M.js","assets/secretariat-admin-Bp6tdW0z.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-DMkADnPr.js","assets/Signatures-CwRDIakQ.js","assets/SignerUnPdf-HvC-Dw2j.js","assets/Synthese-DGjyFTJ6.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-fh5uRHiR.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-95s68zve.js","assets/Tableau-DoDpHmBq.js","assets/temps-BSG8nJQF.js","assets/Textes-DKvp-K8h.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-2LK-burJ.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-C2zwsxe9.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-Bqc_yY2K.js","assets/tpe-de-poche-pur-BE5B0FWf.js","assets/TpeDePoche-BsDEYj0Z.js","assets/Tresorerie-DZETscyM.css","assets/Tresorerie-oZIiSRXF.js","assets/trone-3R-Hob-p.js","assets/trone-CSN2k7vr.css","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-B7kBo7CG.js","assets/useClotureDuJour-IXwC7hDn.js","assets/visios-Bhkt3h0H.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-BxkZYFcu.js","assets/_admin-CjvY5JvD.js","assets/_contrat-05vcmD51.js","assets/_piece-Iy6ruHUQ.js","assets/_reuni-BvCHQsbj.js","assets/_shared-DNTpUUM0.js","assets/_signature-CMQATV2d.js","assets/_ui-BrUDlmuM.css","assets/_ui-D2xBYFr_.js"];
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
