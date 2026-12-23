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
const BUILD = "20261223123546";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/Abonnements-BLNJMjd7.js","assets/Abonnements-DTY7p2DH.css","assets/abonnements-WCNO8xzD.js","assets/Academie-DCRxLDDY.js","assets/Acces-DJI8kTUW.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/AFaire-BMUwSoMI.js","assets/afaire-DX9hkYpf.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-BxaobtIl.js","assets/agents-donnees-CL_qSe4B.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-DTFM1W2c.js","assets/AlbumDeLaTete-DjobNibH.js","assets/Analytics-94eIg-fZ.js","assets/App-Dk1Z3e7d.js","assets/Appels-DFajo6No.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-DNKmnfIH.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-D62ucWj_.js","assets/Audience-Au_5ZYS9.js","assets/Aujourdhui-CA1WZCIu.js","assets/Aujourdhui-Dk8jFbxN.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-Cvaf5DH8.js","assets/avant-le-fauteuil-lecture-CAnAqpH3.js","assets/AvantLeFauteuil-r5ImbN74.js","assets/avis-fiches-Botv7qR0.js","assets/avis-google-pont-CitRHBxm.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-D_88kJfW.js","assets/BadgeEssai-Ddt4DmvE.js","assets/BadgeSuggere-DK0nZoOc.js","assets/besoins-BCa4UibL.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-CdDaF6tM.js","assets/bilan-B-bfPYR0.css","assets/bilan-R4l7KPWM.js","assets/BilanMensuel-DHEHZMw5.js","assets/Branches-i7V4TQu0.js","assets/bridges-COBxYZa9.js","assets/browser-BzBbrBKd.js","assets/cagnotte-C08dqjGk.js","assets/Caisse-BmaS815d.css","assets/Caisse-Dcczw7gv.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-zmOGaeHq.js","assets/caisse-du-soir-2l58OXAF.js","assets/caisse-fluide-pur-DfaVZGhh.js","assets/Caisses-HA6M2DHf.js","assets/Calendrier-BGWj5q7N.js","assets/Calendrier-BiJY9Wdf.css","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-i3oE6p8X.js","assets/Carnet-D0pSLYZv.js","assets/carte-D_tKuh4d.js","assets/carte-j3mrFVrn.css","assets/CarteModal-CuUcf-oA.js","assets/CartesCadeaux-DfNf7_Y2.js","assets/Catalogue-D5_zL0Uy.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-YaPNC_oF.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-BeNMI1Fs.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-C8uhmxbC.js","assets/certificat-C8Z_aV6i.css","assets/certificat-MrXtSWEo.js","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-B225w-Ic.js","assets/ChiffreDesPrestations-BVPWAO-1.js","assets/classement-cm6n4DUB.js","assets/Classement-DOAR28aA.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-D8lE87-C.js","assets/cloture-du-jour-CAYTUszk.js","assets/ClotureDuTiroir-ClsRETCS.js","assets/Coffre-Csr1YXni.js","assets/collecte-mtn-e16J_xXI.js","assets/components-qoVt-3xt.js","assets/compte-BSriKw2L.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-D8URQpfs.js","assets/Comptes-CFjDwPBD.js","assets/compteur-des-remises-pur-DHZgg02P.js","assets/Comptoir-CPui82rD.js","assets/consultation-DyMtnRqI.css","assets/consultation-qec0gKA2.js","assets/Consultations-DXZg1mjF.js","assets/consultations-rubis-BOxVK-Yw.js","assets/ConsultationsVisios-DdqEE2vY.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-C9poLaWa.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-B36Ceykd.js","assets/Conversations-3ZLWceuH.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-BlHeiKba.js","assets/currency-Cd0clE4P.js","assets/Customers-fnb0C2HV.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-cIiE5Xxv.js","assets/dates-Bj1UdvXb.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-CcISfm8Z.js","assets/Demandes-DmcEUUfo.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-CYSPE-eE.js","assets/Depenses-CWrQPNKU.js","assets/depenses-saisie-CWvXjGLg.js","assets/devis-7UTOxtO1.css","assets/devis-B7KfTa7J.js","assets/devis-remis-d7nhXVmw.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-DYFU02Q8.js","assets/diagnostic-locks-DkaWfQW_.js","assets/diagnostics-au-trone-DL2zNzZo.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-Di4ziXtR.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-DEF7K6JZ.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-Buvc_uGY.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-CIoLYHBQ.js","assets/Encaissements-CVJ5HGaf.js","assets/EnDirect-D8fRmUGa.js","assets/enfants-7jdnfMYY.js","assets/Engagements-BFr_qr5T.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-B0iu10Gk.js","assets/engagements-du-mois-Cso1nojZ.js","assets/EntreDeuxSeances-CUKtrmgG.js","assets/envoi-de-la-piece-BkrosU5E.js","assets/Equilibre-CVKLMWNx.css","assets/Equilibre-DtYyBzk9.js","assets/equilibre-du-dirigeant-BOCeidnp.js","assets/es-B4_1q5Ki.js","assets/EtoileDeLAvent-BsgTxLVR.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-dM_RU6ll.js","assets/facture-DB_LRTJ-.js","assets/Factures-CFtZf2XU.js","assets/FenetreDeLAgent-3gdOX2xs.js","assets/FenetreDesCivilites-B_kUmuP0.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-Bh3bitm4.js","assets/Fil-CYegevGq.js","assets/finances-C8x7Mn4-.css","assets/fon-4bhJDwpX.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-BRcDRPy_.js","assets/Fournisseurs-v-aHBl69.js","assets/foyer-CbLFY31T.js","assets/gamme-payee-Cnmsa0pk.js","assets/gerard-donnees-DUNwzSFG.js","assets/Gerard-J5hH_En1.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-BZfFjxDt.js","assets/gestes-du-dossier-DROJv8iE.js","assets/GestesDuRendezVous-BXKZIE3W.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-C0gq1Vdj.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-CPvdAI1Z.js","assets/ia-centre-CCi480H8.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-DAMB5aep.js","assets/index.es-DfVosD6k.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-CZ72RMlC.js","assets/jspdf.es.min-IrdWL4My.js","assets/JustePrix-mGq8Owwh.js","assets/kkiapay-C_teuhSB.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-od-KtVfG.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-BzDdd9sU.js","assets/Laboratoire-CfKeU9L7.js","assets/LaConsultation-Blk1m5s9.js","assets/LaConsultation-BT8xleRw.css","assets/LaFenetreDesPrix-BuF4obNk.css","assets/LaFenetreDesPrix-C5601rmW.js","assets/LaJournee-CtyScZm2.js","assets/LaJournee-J2vOXOlf.css","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-jCgmTvqO.js","assets/le-caissier-pur-DR2NzGDn.js","assets/le-paiement-pur-Bc7Dshap.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-DCrHhk75.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LeDevisEnDirect-RneeGITC.js","assets/LePoint-0ztUUZL9.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-DtjOrtql.js","assets/LesPaiements-BM_WVFLp.js","assets/LesPaiements-C9cEZlne.css","assets/LesRegles-DRqGJFO7.js","assets/LettresAuDossier-D-h1kfcE.js","assets/Marketing-CB5uE8kG.js","assets/MarketingBranche-jL0j2Igy.js","assets/Marque-CGE4ztPx.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-DEOWI_Mo.js","assets/message-du-foyer-pur-Ba5nmC5K.js","assets/MesTaches-BjLhEKde.js","assets/MesTaches-Cc4XUDf6.css","assets/MonMois-BLe9pkni.css","assets/MonMois-DJbSrMer.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-TvYRIwZw.js","assets/objectifs-Cj_0LiGx.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-e_YmPKs6.js","assets/Occupation-d5-i4rsE.js","assets/Occupation-DN4LWQ5V.css","assets/opale-BXDgQHmW.js","assets/opale-plafond-pur-BV_RVcZf.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-Dmp3sZAV.js","assets/PaieParMtn-DPB14ePD.js","assets/paliers-B6AlB7Ha.js","assets/pannes-des-moyens-bolw6aMN.js","assets/Parametres-BY6jiEeh.js","assets/parcours-baE_MW_o.js","assets/Parrainages-Cx0xGPIu.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-CzqYz81F.js","assets/pdf-DpfgYUx5.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-BznL7oB9.js","assets/Personnel-Bcz7Jyao.js","assets/photo-CfEnUXkv.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-D6EiN-GZ.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-D_vb7WDc.js","assets/Predictions-BHjhXvOP.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-D72TJ7Yk.js","assets/Prets-Idd2Zo1V.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-B3rY6kFH.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-DrvZolpA.js","assets/previsions-pur-DTNZ2KE7.js","assets/primes-de-seuil-pur-BDaO5QmJ.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-CQGjDmrI.js","assets/projets-BMat5DmC.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/Projets-uYuKNKIw.js","assets/protocoles-009UtQTU.js","assets/purify.es-BwoZCkIS.js","assets/qr-CYv04Qjz.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-BWt46H68.js","assets/quiz-5qMPWZVi.js","assets/Rapport-C4e61ORn.js","assets/RattacherUneCarte-CLiz8jQL.js","assets/Recommandations-FOQP8LXR.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-RBMOvMif.js","assets/regler-la-seance-serveur-ChScWbnA.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/regler-RMhYc0R_.js","assets/releve-des-avis-BZHigVR0.js","assets/Repas-Dzpv8kD3.js","assets/rubis-effets-pur-BpqYwzgs.js","assets/SalonFoyer-ASte0_k1.js","assets/sante-des-moyens-DZRTkR9d.js","assets/sceau-ZEzb7eVn.js","assets/secretariat-admin-CC-ekmr2.js","assets/Secretariat-CuwGCTne.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-DeJq-K_U.css","assets/seuils-DVPIh72o.js","assets/Signatures-BVUd58P-.js","assets/SignerUnPdf-Cpz_EcW8.js","assets/SonProchainRituel-BomunUzi.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProgramme-BfPKSVlh.js","assets/SonProgramme-BjVt4RRB.css","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-Db65-lol.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-Dj3EDTaC.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-BGn7-za7.js","assets/Tableau-Dw5eBi37.js","assets/temps-CpETJjwP.js","assets/Textes-76R4kJCf.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-vNUK_m1f.js","assets/tpe-BoyeXjQN.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-de-poche-w5Ddfxo6.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-DItp5QtK.js","assets/TraceDuMoyen-DAEWpzGy.js","assets/Tresorerie-Bti05200.js","assets/Tresorerie-DZETscyM.css","assets/trone-BrDGPv95.js","assets/trone-DJCIglad.css","assets/ui-CWwMjyYM.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-CRvtpVQ1.js","assets/useClotureDuJour-B7xLLlUo.js","assets/vente-B273bM6r.css","assets/visios-DbHtUo9y.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-Dcso7vxu.js","assets/_admin-lfl8pC0p.js","assets/_contrat-qzSCAs1K.js","assets/_piece-nztu0kwC.js","assets/_reuni-7_-edLAX.js","assets/_shared-DKedCUeU.js","assets/_signature-CyPMDayq.js","assets/_ui-DArw8I-7.css","assets/_ui-wqkvqlm9.js"];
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
