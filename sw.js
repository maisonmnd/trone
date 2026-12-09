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
const BUILD = "20261209073712";
const A_GARDER = ["./","assets/abonnements-BkEAVrfj.js","assets/Abonnements-Dretosrq.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-C7QeSaMA.js","assets/Acces-BMK51ZpT.js","assets/accord-des-nouvelles-pur-Bu2ENP2J.js","assets/AFaire-CaIPjmcC.js","assets/afaire-DvCfS_ZD.js","assets/agenda-pur-BJ0g3izI.js","assets/Agents-DKlSx6Wc.js","assets/agents-donnees-Bx8PAnnJ.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-w9e1CUGE.js","assets/AlbumDeLaTete-B1zyBlRg.js","assets/Analytics-D4ipFd2_.js","assets/App-zkrANDUR.js","assets/Appels-CTL6j-xl.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-aqYk4ZPu.js","assets/Assistants-C8S0BbY-.css","assets/AtelierDesContenus-CR0e_kmZ.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-DYD3dtkF.js","assets/Aujourdhui-8kdLjiZt.js","assets/Aujourdhui-COdApll9.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-B8vNM93S.js","assets/avant-le-fauteuil-lecture-Dk8PLAPd.js","assets/AvantLeFauteuil-CfT6ieBD.js","assets/avis-fiches-Ck8NcIDB.js","assets/avis-google-pont-s47syecI.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-DBfAuHxG.js","assets/BadgeEssai-CT5f5zxw.js","assets/BadgeSuggere-Cyh3V-rD.js","assets/besoins-7H_StOhp.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-D7pdGpfr.js","assets/bilan-B-bfPYR0.css","assets/bilan-Tgrsid42.js","assets/BilanMensuel-CxN6UMUf.js","assets/Branches-XAc81DDg.js","assets/bridges-BrD4LBU7.js","assets/browser-BzBbrBKd.js","assets/Caisse-Cn1GmQFo.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-CGh_4vwl.js","assets/caisse-du-soir-DkLXALd1.js","assets/caisse-fluide-pur-DTSEXCn9.js","assets/Caisses-DbuyM7TH.js","assets/calendrier-79MvbSf2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-CAH7RoBe.js","assets/campagnes-pur-CSDFpCGz.js","assets/Carnet-BDGIFw1l.js","assets/carte-B46K35-F.js","assets/carte-_W_-xBPj.css","assets/CarteModal-DUileEF3.js","assets/CartesCadeaux-CjqzBudY.js","assets/Catalogue-COM7Hyeo.js","assets/catalogue-pur-iba9InCO.js","assets/CentreDeCommande-Bz86qIRS.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-B83UW2_c.js","assets/certificat-DeC_OiOJ.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-Dd7nmzkw.js","assets/ChiffreDesPrestations-DcPz2OLX.js","assets/Classement-CH6ehsR7.js","assets/classement-pur-s0dz7K5-.js","assets/Classement-T9x-HPwd.css","assets/classement-vtcjWyEX.js","assets/client-Buwv7l58.js","assets/cloture-du-jour-B9jcEwYY.js","assets/ClotureDuTiroir-DnxmG1yH.js","assets/Coffre-B1unw9v7.js","assets/components-pxGcJ0S-.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-BkdBW9qO.js","assets/Comptes-llf7PjVi.js","assets/compteur-des-remises-pur-DB3nGqkt.js","assets/consultation--G3a9eF9.js","assets/consultation-CRW6QcWf.css","assets/Consultations-u2TSHOZH.js","assets/ConsultationsVisios-Co7CphdW.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-CGNdlNst.js","assets/contenu-Cdum_v-A.js","assets/contexte-de-la-reponse-bXUIynNO.js","assets/Conversations-CT9a2tZO.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-FEqAyVda.js","assets/currency-Cd0clE4P.js","assets/Customers-AgIYv7TZ.js","assets/Dashboard-BrmKljyv.js","assets/Dashboard-BTJPE8sY.css","assets/dates-CeQhMsJ1.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-BL0ghAB-.js","assets/Demandes-BzhYJwki.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-Cvnv1Yg8.js","assets/Depenses-BSRvVX9g.js","assets/depenses-saisie-DRQhnGMC.js","assets/devis-D-h_DLBj.css","assets/devis-h4YvntbN.js","assets/devis-remis-B_32fMYX.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-D16wSydW.js","assets/diagnostics-au-trone-CmTjUmn6.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-Cd9jpwQ_.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-CQUsJsNT.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-BaqNKZSH.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-BiwXbBFP.js","assets/Encaissements-Di5G1bkU.js","assets/EnDirect-DSj9Rkfg.js","assets/enfants-D1lWSvNd.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-BiNeJLRn.js","assets/Engagements-DBDn7xTD.js","assets/engagements-du-mois-nHQ1J9Ts.js","assets/EntreDeuxSeances-CTJfcAED.js","assets/es-BJ4YWhPE.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-CofycCjb.js","assets/facture-DHvLZAcJ.js","assets/Factures-C6v-fvt0.js","assets/FenetreDeLAgent-CLn6QqbU.js","assets/FenetreDesCivilites-BaEmKfo1.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-fDg2iPXn.js","assets/Fil-BthnH-lH.js","assets/finances-C8x7Mn4-.css","assets/fon-CpzyIu1z.js","assets/fournisseurs-AgF1nUhX.js","assets/Fournisseurs-DHXHzj72.js","assets/foyer-D-tm_5a-.js","assets/gerard-donnees-WeoBJewl.js","assets/Gerard-jehyrU9_.css","assets/Gerard-sKn6pgGw.js","assets/gestes-conversation-k1ONT-Di.js","assets/gestes-du-dossier-CwB476S2.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-DByvFfpZ.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-B_R0aESy.js","assets/ia-centre-DgGh9TJ9.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-Ck7IWJZD.js","assets/index.es-DL2OQOCU.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-C6YfZczz.js","assets/jspdf.es.min-BhMx-3z9.js","assets/JustePrix-DFLFtNTB.js","assets/kkiapay-CcPHK_Ob.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-BwDLMk-y.js","assets/Laboratoire-Dqhcexkg.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-ldiHrt2g.js","assets/LaMargeReelle-DR7UMgk-.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-Cnh8i4JB.js","assets/le-sceau-pur-Dv-IZ_M2.js","assets/le-stock-pur-DkRNXl2x.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-BOdBejUY.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-zfouNobi.js","assets/les-paiements-CJcgoU3i.js","assets/LesPaiements--qIuol8d.js","assets/LesPaiements-C9cEZlne.css","assets/LettresAuDossier-CRz9Tci2.js","assets/LienMndPay-YDrRkPBG.js","assets/Marketing-DLmaDsco.js","assets/MarketingBranche-BLXiaMHE.js","assets/Marque-DdTsLiBP.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-m32qaFHv.js","assets/message-du-foyer-pur-ImQOnshc.js","assets/MesTaches-BUtzC7jp.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-BwYugrAI.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-C9T_XNQz.js","assets/objectifs-Dbcecvny.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-B72zhaOv.js","assets/Occupation-C_Xa8eC2.js","assets/Occupation-DN4LWQ5V.css","assets/opale-D0_41YJx.js","assets/opale-plafond-pur-BdcY9LcO.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-CDhQxQvd.js","assets/PaieParMtn-r9SOhFp2.js","assets/paliers-CmVe6tpc.js","assets/Parametres-BHxOP4RF.js","assets/parcours-D_Vt3JNt.js","assets/Parrainages-DA8L_uUZ.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-Bc6zSAt5.js","assets/pdf-CqQ23EvY.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-BYCrWsKU.js","assets/Personnel-DPTYxVoT.js","assets/photo-Ziy7Ityz.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-BHWP4j0f.js","assets/Pourboires-C9ONAcAW.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-DHNSBR1U.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-_-BHQDV8.js","assets/Prets-CGQYy7er.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-S8wLi3kT.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-d0PkBxRE.js","assets/previsions-pur-D9QAKsUX.js","assets/primes-de-seuil-pur-Bnr2jpDu.js","assets/processus-pur-BQfB0v1T.js","assets/projets-BOuv-MS7.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/Projets-qIWn45AF.js","assets/protocoles-CepTzxhE.js","assets/purify.es-BwoZCkIS.js","assets/qr-BscloAcP.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-ibfkzjIG.js","assets/quiz-5qMPWZVi.js","assets/Rapport-Cx_aLedV.js","assets/Recommandations-Dv_ntvdw.js","assets/regler-BQqflxyL.js","assets/regler-D6lVMcdf.css","assets/regler-par-fedapay-pur-ReD1W1WB.js","assets/releve-des-avis-B_mdxtdS.js","assets/SalonFoyer-BgtbBfQk.js","assets/sceau-DD3mV4xC.js","assets/secretariat-admin-BYN9xOh_.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-DNPOXk6D.js","assets/seuils--CHHh5XC.js","assets/seuils-DeJq-K_U.css","assets/Signatures-Brc9WmIA.js","assets/SignerUnPdf-BY6x92nE.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-D-6yzjGl.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-1HTGA3kM.js","assets/systeme-BT1eBXHN.css","assets/Tableau-CDeNSzts.js","assets/tableau-de-bord-donnees-CofyFEku.js","assets/temps-BNnRHrZt.js","assets/Textes-DLpOzRbT.css","assets/Textes-dvJSL9Yc.js","assets/tiroirs-CGSm36WD.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-BeNDD7pi.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-bXON09kW.js","assets/tpe-de-poche-pur-DhNW6dtF.js","assets/TpeDePoche-Dk-DPlma.js","assets/Tresorerie-C_rUz6G_.js","assets/Tresorerie-DZETscyM.css","assets/trone-71bu014M.css","assets/trone-ALVrTXmU.js","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-Ivl6XoJv.js","assets/useClotureDuJour-C7MrO_yY.js","assets/visios-BNB-TY-k.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-DyNEP6x_.js","assets/_admin-sLcUiiyy.js","assets/_contrat-DnnW7cL5.js","assets/_piece-Br2ubEUJ.js","assets/_reuni-7Exf_Eq0.js","assets/_shared-BL2rJqbw.js","assets/_signature-zg5213Sj.js","assets/_ui-BrUDlmuM.css","assets/_ui-FjJtW4YG.js"];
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
