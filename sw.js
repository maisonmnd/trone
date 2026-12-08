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
const BUILD = "20261208032449";
const A_GARDER = ["./","assets/Abonnements-CdedI4Ms.js","assets/abonnements-cgDTOgqP.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-BZ4uUitE.js","assets/Acces-P93biKE7.js","assets/accord-des-nouvelles-pur-A4j0BFep.js","assets/AFaire-BSS6RAeQ.js","assets/afaire-uSq-WAmq.js","assets/agenda-pur-BJ0g3izI.js","assets/Agents-B4lq1_BM.js","assets/agents-donnees-C8xYsxYC.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-M_lYPMHI.js","assets/AlbumDeLaTete-EhprMH-1.js","assets/Analytics-x4QssgGd.js","assets/App-DFHRMNCv.js","assets/Appels-Cgfw4VWw.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-C8S0BbY-.css","assets/Assistants-Q3GucQLo.js","assets/AtelierDesContenus-CJUTwvKM.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-B0lCxbc_.js","assets/Aujourdhui-DTkINqzA.js","assets/Aujourdhui-Dwm4ywAo.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-DpPQCzMR.js","assets/avant-le-fauteuil-lecture-BpM7R_tt.js","assets/AvantLeFauteuil-CcEKNxOI.js","assets/avis-fiches-C45loy5W.js","assets/avis-google-pont-DhAZzYcE.js","assets/AvisGoogle-CKW9LrGn.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-DiINdSep.js","assets/BadgeSuggere-BBrYFWU-.js","assets/besoins-DW2Buylt.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-De5B0W6C.js","assets/bilan-B-bfPYR0.css","assets/bilan-D6-BE_eA.js","assets/BilanMensuel-CkWd7gBN.js","assets/Branches-B8K5WmLQ.js","assets/bridges-CHlUhj2n.js","assets/browser-BzBbrBKd.js","assets/Caisse-CXy5OZHT.js","assets/caisse-du-jour-pur-C5J0C3FL.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-DTjIC-B_.js","assets/caisse-fluide-pur-uqGqfXvo.js","assets/Caisses-Cl9nU03c.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-DJePrLBn.js","assets/campagnes-pur-CsjegH1R.js","assets/Carnet-DBw7cdHi.js","assets/carte-DawOz1Hj.js","assets/carte-_W_-xBPj.css","assets/CarteModal-DP4bM7qD.js","assets/CartesCadeaux-CJQ0Fes0.js","assets/Catalogue-D2PNL8gp.js","assets/catalogue-pur-iba9InCO.js","assets/CentreDeCommande-BiGgnIAT.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-CjpbOPmW.js","assets/certificat-D4UlPyL1.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-B62AdFTY.js","assets/ChiffreDesPrestations-Bh7U3nlP.js","assets/classement-a8bGhWPz.js","assets/Classement-CAhIeKnz.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-BZ4jsegk.js","assets/cloture-du-jour-DikWqOUY.js","assets/ClotureDuTiroir-BpkU3fPP.js","assets/Coffre-CuwLFoTj.js","assets/components-Dl1Otcb5.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-BHKw3dit.js","assets/Comptes-DEWsiKWb.js","assets/compteur-des-remises-pur-BM8wDPlY.js","assets/consultation-CRW6QcWf.css","assets/consultation-iTswAXTw.js","assets/Consultations-iuKWRioi.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-DLI-zdN9.js","assets/consultNotes-C1SgNvU9.js","assets/contenu-Cdum_v-A.js","assets/contexte-de-la-reponse-7UuEKA6Z.js","assets/Conversations-CLDAe8y2.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-DTgaupue.js","assets/currency-Cd0clE4P.js","assets/Customers-BKfmbUli.js","assets/Dashboard-BHBujw7A.js","assets/Dashboard-BTJPE8sY.css","assets/dates-0FI7DLZ0.js","assets/DemanderAPerle-BaFsxZiK.js","assets/DemanderAPerle-BD5NgCRN.css","assets/Demandes-Dxru72cT.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-VHS-XO6G.js","assets/Depenses-CywKvyaV.js","assets/depenses-saisie-Cjmm--8v.js","assets/devis-Ce3oODQj.js","assets/devis-D-h_DLBj.css","assets/devis-remis-DDc31_-c.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-DChQs3vZ.js","assets/diagnostics-au-trone-B_PRZwQz.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-C0A0xvxm.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-DCshH5ie.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-CClvxyQ6.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-BkXwprQ6.js","assets/Encaissements-Cjqv7B13.js","assets/EnDirect-DZQygdmO.js","assets/enfants-CN3kXCQZ.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-D_CXTIvG.js","assets/Engagements-Drpbu7U-.js","assets/engagements-du-mois-RO2MOuiv.js","assets/EntreDeuxSeances-8Nde4ja_.js","assets/es-i6k5cALb.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-DWUokWxT.js","assets/facture-nc916pgf.js","assets/Factures-CfWFaypU.js","assets/FenetreDeLAgent-CkIeJ5iZ.js","assets/FenetreDesCivilites-DaUSL2Rc.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-CsHqxrOX.js","assets/Fil-DtB2Y0Wm.js","assets/finances-C8x7Mn4-.css","assets/fon-ogr6TVak.js","assets/Fournisseurs-DdWmvY8p.js","assets/fournisseurs-Q3HPP6Qr.js","assets/foyer-BEn243nY.js","assets/gerard-donnees-DCBUD7ZH.js","assets/Gerard-hzPHuEL_.js","assets/Gerard-jehyrU9_.css","assets/gestes-conversation-1FXchNLG.js","assets/gestes-du-dossier-kzJjok4X.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-DTpbCELy.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-CWD1VLaW.js","assets/ia-centre-SZLFvI_1.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-BDhM4kw6.js","assets/index.es-DB9Kovfy.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-crtIhg7U.js","assets/jspdf.es.min-Bmaw_D1j.js","assets/JustePrix-BrH13Lbx.js","assets/kkiapay-D6827dL4.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-BQeyg0e5.js","assets/Laboratoire-PjSJzSH4.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-Dp-vxLhQ.js","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-z1HUwO_Y.js","assets/le-caissier-pur-D5GbRUmf.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-FSoztYBY.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-BHOEbAbo.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-erzwykkq.js","assets/les-paiements-CFSx5X-d.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-Pp2MOxmF.js","assets/LettresAuDossier-DiylIlOT.js","assets/LienMndPay-yzv2svVM.js","assets/Marketing-_3pF0JoT.js","assets/MarketingBranche-l3cvX4z3.js","assets/Marque-BmJ4S72x.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-JPzcKkM-.js","assets/message-du-foyer-pur-BbJelDMR.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-CgGkDzXw.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-D05V1m6L.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-ByFbb4kz.js","assets/objectifs-DAkxtGt8.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-DIMZixLp.js","assets/Occupation-CRlX7dvQ.js","assets/Occupation-DN4LWQ5V.css","assets/opale-CNOQ_GEI.js","assets/opale-plafond-pur-DPt-pkqw.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-DwuKk2l3.js","assets/PaieParMtn-Qfm5kDN0.js","assets/paliers-DbxhkwQN.js","assets/Parametres-Bifsyog1.js","assets/parcours-icbOo7gx.js","assets/Parrainages-DlVOYwEg.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-pngVz2YZ.js","assets/pdf-Bi4wdOj1.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-CkW1Xdzn.js","assets/Personnel-C9imaeux.js","assets/photo-CqQbsNji.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-3uJ-AinK.js","assets/Pourboires-C4vCG_RB.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-Du26TZoq.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-Dci56BRO.js","assets/Prets-C1PPTvh3.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-CtrMNBQA.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-DDIH-2_r.js","assets/previsions-pur-CPQbZuJ2.js","assets/primes-de-seuil-pur-ChBgA0I2.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-COO7WDEE.css","assets/Projets-D45uRquH.js","assets/projets-DDJ6__HS.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-Cly1faKJ.js","assets/purify.es-BwoZCkIS.js","assets/qr-D0opOnv5.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-6gm2tHDt.js","assets/quiz-5qMPWZVi.js","assets/Rapport-DZ3UYFiH.js","assets/Recommandations-O04YtgnO.js","assets/regler-D6lVMcdf.css","assets/regler-DSIeuVuP.js","assets/regler-par-fedapay-pur-DKEHwvJC.js","assets/releve-des-avis-DkBLTr_w.js","assets/SalonFoyer-BPGhWy9L.js","assets/sceau-K7QfaELk.js","assets/secretariat-admin-DaYyf5YY.js","assets/Secretariat-CkheGvrS.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-BYeU5sVQ.js","assets/seuils-DeJq-K_U.css","assets/Signatures-BrTZuVL6.js","assets/SignerUnPdf-BIU1nsFK.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-9sbzZKJ7.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-DbNoFeee.js","assets/systeme-BT1eBXHN.css","assets/Tableau-Cc-zpE1r.js","assets/tableau-de-bord-donnees-RkX-ZZ1g.js","assets/temps-BapsS-JK.js","assets/Textes-CChAtihl.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-B56N1-gC.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-D56XyMY_.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/tpe-de-poche-umYgSX9z.js","assets/TpeDePoche-Dm4SylHW.js","assets/Tresorerie-DgO_MTqD.js","assets/Tresorerie-DZETscyM.css","assets/trone-C1YcMIAt.js","assets/trone-f6FSAwQL.css","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-DkfYeTX9.js","assets/useClotureDuJour-D9yHm80o.js","assets/visios-CwjKysAg.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-DGHnqco_.js","assets/_admin-Ct-sf9f0.js","assets/_contrat-BKAN24JY.js","assets/_piece-D7bANPJ-.js","assets/_reuni-BT0WfPH1.js","assets/_shared-D23Dhc3T.js","assets/_signature-3vYrM9up.js","assets/_ui-BrUDlmuM.css","assets/_ui-CG5mV8PI.js"];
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
