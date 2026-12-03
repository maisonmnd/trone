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
const BUILD = "20261203201028";
const A_GARDER = ["./","assets/Abonnements-CYDk7f0_.js","assets/Abonnements-DTY7p2DH.css","assets/abonnements-Onal87sn.js","assets/Academie-n2ZPlgaI.js","assets/Acces-C7GWLQ38.js","assets/accord-des-nouvelles-pur-A4j0BFep.js","assets/AFaire-DdL1dneU.js","assets/afaire-DMHBkMO1.js","assets/agenda-pur-BJ0g3izI.js","assets/Agents-D06wkEFo.js","assets/agents-donnees-Cfm3_BYj.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-Dn7oLme1.js","assets/AlbumDeLaTete-Bxr2Nk8-.js","assets/Analytics-Qq_B0GB2.js","assets/App-ChPJ8X2b.js","assets/Appels-B1gCyp0D.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-C8S0BbY-.css","assets/Assistants-Dzu0Z0ZY.js","assets/AtelierDesContenus-CZMRp4Ir.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-ByT_7zhM.js","assets/Aujourdhui-BcCGykc5.js","assets/Aujourdhui-hBgyjSl3.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-OGiynn_r.js","assets/avant-le-fauteuil-lecture-SHqHiA4Z.js","assets/AvantLeFauteuil-CSQGnSDe.js","assets/avis-fiches-DZHoz5d_.js","assets/avis-google-pont-DgC_Kju_.js","assets/AvisGoogle-B9AG8dpQ.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-BBakJ5Jv.js","assets/BadgeSuggere-CItJDSLE.js","assets/besoins-NDtDDGpY.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-ClVPE-P2.js","assets/bilan-6aEZ4i1Y.js","assets/bilan-B-bfPYR0.css","assets/BilanMensuel-9KS8J1SR.js","assets/Branches-BqrVa_6i.js","assets/bridges-iV9IT9_q.js","assets/browser-BzBbrBKd.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DCeI752U.js","assets/caisse-du-soir-BLCBluXQ.js","assets/Caisse-e88Alf1s.js","assets/caisse-fluide-pur-CofbFjru.js","assets/Caisses-BKZp9Bgy.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-CI-5WTKJ.js","assets/campagnes-pur-D2XSJ3uP.js","assets/Carnet-DJHOd46x.js","assets/carte-DhC95dPG.js","assets/carte-_W_-xBPj.css","assets/CarteModal-CX-sfrT3.js","assets/CartesCadeaux-BP4XW-_z.js","assets/catalogue-pur-iba9InCO.js","assets/Catalogue-Z8suRRnt.js","assets/CentreDeCommande-DkkXPAwy.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-nnx5HWQS.js","assets/certificat-CfjPs0Pw.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-DApDR0X6.js","assets/ChiffreDesPrestations-DE5twV-j.js","assets/Classement-BX5QIFm0.js","assets/classement-DE20nTaE.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/client-8bes5fQS.js","assets/cloture-du-jour-BuPoMBgO.js","assets/ClotureDuTiroir-C-rDCNEM.js","assets/Coffre-BKk618Zk.js","assets/components-CGUDkNfo.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-BVQBZ-E5.js","assets/Comptes-ECDRcONS.js","assets/compteur-des-remises-pur-DUq9-rUq.js","assets/consultation-CJTyRxeG.js","assets/consultation-CRW6QcWf.css","assets/Consultations-l0bpG8jw.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-wIj6LM37.js","assets/consultNotes-CKPtu04x.js","assets/contenu-Cdum_v-A.js","assets/contexte-de-la-reponse-CKkmS2n_.js","assets/Conversations-B7rX6T-R.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-CydrQ4gG.js","assets/currency-Cd0clE4P.js","assets/Customers-D1unG5mz.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DZm1vXpV.js","assets/dates-CiJEg8Lx.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-DnDgnkgd.js","assets/Demandes-CYaa0gaU.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-BiWLlRuG.js","assets/Depenses-DjWZBOTV.js","assets/depenses-saisie-ChJ_L9d0.js","assets/devis-BQMVbfFZ.js","assets/devis-D-h_DLBj.css","assets/devis-remis-S4XdMYAt.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-3HNolJhW.js","assets/diagnostics-au-trone-C0P-4YLl.js","assets/Dictee-BaOYfQFy.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-cQkyYcPD.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-CSHusBjB.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-DrEqZVqO.js","assets/Encaissements-BiKGUjG-.js","assets/EnDirect-Fw8oMyKr.js","assets/enfants-rLS759wU.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-fUTKsUkL.js","assets/Engagements-DLOWUCdu.js","assets/engagements-du-mois-Cdfbt0wi.js","assets/EntreDeuxSeances-DK5JfP3_.js","assets/es-Brt-Vhnk.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-z3XO4x0E.js","assets/facture-CF_8YJ_z.js","assets/Factures-BnN_onfZ.js","assets/FenetreDeLAgent-CNRV7G8p.js","assets/FenetreDesCivilites-C9ppm55t.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-BHc11SUB.js","assets/Fil-BgFMMQBp.js","assets/finances-C8x7Mn4-.css","assets/fon-BTIr9xqy.js","assets/Fournisseurs-Ba3JqagF.js","assets/fournisseurs-Cs7MqdbZ.js","assets/foyer-CDAQSXFO.js","assets/gerard-donnees-DmB3lheo.js","assets/Gerard-jehyrU9_.css","assets/Gerard-uynJFAw5.js","assets/gestes-conversation-CkSeEXZW.js","assets/gestes-du-dossier-Dfnkw_vM.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-BD8VvKUU.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-9WFzxhNT.js","assets/ia-centre-CA6zYKsh.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-DNWQcWJu.js","assets/index.es-4qpvBYrQ.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-B453sSzn.js","assets/jspdf.es.min-BE9DS0VZ.js","assets/JustePrix-D9sH-mAv.js","assets/kkiapay-BLUdmxI0.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-CJ9GXzo2.js","assets/Laboratoire-CB_PIfLf.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-BoYBPlws.js","assets/LaMargeReelle-Bb7bzeCR.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-CHfJ5H6q.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-BeAzfmXc.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LeDevisEnDirect-DUXDcqmn.js","assets/LePoint-aWOjMkb6.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-DScf-lwo.js","assets/LesPaiements-C2RBtzei.js","assets/LesPaiements-C9cEZlne.css","assets/LettresAuDossier-DL_nGmCH.js","assets/LienMndPay-iiuBtLXa.js","assets/Marketing-BHl6ECng.js","assets/MarketingBranche-CYgIXtd1.js","assets/Marque-B8dkfd9D.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-CuBTch7O.js","assets/message-du-foyer-pur-B9qMn4Ni.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-ssS_4ub8.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-DiYIJmmC.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-JpLmEx3x.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-DivQo6C5.js","assets/objectifs-du-mois-j908k2I6.js","assets/Occupation-5uKcAmMB.js","assets/Occupation-DN4LWQ5V.css","assets/opale-Bgm60qQ_.js","assets/opale-plafond-pur-KvKC4jfE.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-DhLxqZ3I.js","assets/PaieParMtn-C1oI3V1w.js","assets/paliers-DiTPc5Fm.js","assets/Parametres-Dv6wdo2F.js","assets/parcours-Bn-lcax5.js","assets/Parrainages-Bjabdh_l.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-I7kkF-yS.js","assets/pdf-DuFIsooj.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-DuzjbvyV.js","assets/Personnel-DkMrfKqb.js","assets/photo-BMaoIKsv.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-NDzaiLFx.js","assets/Pourboires-BU15lI5p.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-BKm67RWH.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-CgBKKdyZ.js","assets/Prets-D05kkMWO.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-DUmRJ_OZ.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-CW5V2-1p.js","assets/previsions-pur-00fHkcnB.js","assets/primes-de-seuil-pur-BdghJcS0.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-COO7WDEE.css","assets/Projets-COqRSR-x.js","assets/projets-DMNy3Jqz.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-CIg7cyWH.js","assets/purify.es-BwoZCkIS.js","assets/qr-DqF6pBCJ.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-ClBEzrYc.js","assets/quiz-5qMPWZVi.js","assets/Rapport-BPp8_VII.js","assets/Recommandations-B4-mamRV.js","assets/regler-D6lVMcdf.css","assets/regler-DWcDNA0A.js","assets/regler-par-fedapay-pur-DKEHwvJC.js","assets/releve-des-avis-DIGQn5Hv.js","assets/SalonFoyer-CALRMgUR.js","assets/sceau-ChMhm_vS.js","assets/Secretariat-1jbPUQcN.js","assets/secretariat-admin-pTY1kefW.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-AdOXXX9S.js","assets/seuils-DeJq-K_U.css","assets/Signatures-DCSl9rm6.js","assets/SignerUnPdf-CLKv-ERk.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-BUUTWAkZ.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-DfueXYM1.js","assets/systeme-BT1eBXHN.css","assets/Tableau-DCJobo8d.js","assets/tableau-de-bord-donnees-tJh2TnBM.js","assets/temps-D-3en-pF.js","assets/Textes-COFijWHa.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-Dx0Sxrrt.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-BduU4-bi.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/tpe-LGYODFjw.js","assets/TpeDePoche-CXsG0ej1.js","assets/Tresorerie-DZETscyM.css","assets/Tresorerie-TgryXa3E.js","assets/trone-DikbPouj.js","assets/trone-f6FSAwQL.css","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-BfJEP_6x.js","assets/useClotureDuJour-3ZGrDR94.js","assets/visios-CBtvvzcs.js","assets/Vitrine-BCWq-Aly.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-3VoDCoNv.js","assets/_contrat-cbEVA8-A.js","assets/_piece-ClToqmp7.js","assets/_reuni-BU7W7VUl.js","assets/_shared-CDRv5ZLG.js","assets/_signature-C70xEX7v.js","assets/_ui-BrUDlmuM.css","assets/_ui-BX_ZoVft.js"];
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
