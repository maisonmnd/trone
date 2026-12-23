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
const BUILD = "20261223173027";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/abonnements-CUOUtc3y.js","assets/Abonnements-DTY7p2DH.css","assets/Abonnements-DWR55fuy.js","assets/Academie-lnXd5oYw.js","assets/Acces-S4Z3hF5H.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/afaire-Bhihojba.js","assets/AFaire-CgkoGop5.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-C7rJbEE8.js","assets/agents-donnees-B9DIacJT.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-CEr8_OJ4.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-Cl0WeaJ7.js","assets/Analytics-C3Ar1OiW.js","assets/App-CVCAOpw9.js","assets/Appels-DzOIUN4U.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-DKQQJYvE.js","assets/AtelierDesContenus-CHtcBtqi.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-DKhZQ3yF.js","assets/Aujourdhui-CldJHEXA.js","assets/Aujourdhui-DGcqe6T8.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-BM0SI61P.js","assets/avant-le-fauteuil-lecture-C-Lnblyr.js","assets/AvantLeFauteuil-D_3z9ogQ.js","assets/avis-fiches-_3C8lHUw.js","assets/avis-google-pont-xKqKshWB.js","assets/AvisGoogle-Cfha585D.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-bsDceIQ6.js","assets/BadgeSuggere-jtGcq-4H.js","assets/besoins-rVHdiGJU.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-DO9uUUJ4.js","assets/bilan-B-bfPYR0.css","assets/bilan-BJvnEjow.js","assets/BilanMensuel-BtHumvlp.js","assets/Branches-DZznU6Ym.js","assets/bridges-CoipDbOD.js","assets/browser-BzBbrBKd.js","assets/cagnotte-C7YaCR-Z.js","assets/Caisse-6FrWAVxs.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-s3cgKXs6.js","assets/caisse-du-soir-B4c7ktGh.js","assets/caisse-fluide-pur-DqhfHkLV.js","assets/Caisses-DcYMtXIm.js","assets/Calendrier-B7OA6UY-.js","assets/Calendrier-BiJY9Wdf.css","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-BEIdAMcx.js","assets/Carnet-B_281DW5.js","assets/carte-BTKH5ei5.js","assets/carte-j3mrFVrn.css","assets/CarteModal-C5KYwoy3.js","assets/CartesCadeaux-CvxOj55j.js","assets/Catalogue-BSuMeQ7C.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-BHNuPPxq.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-BLKn-_0p.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-KwFGF9lp.js","assets/certificat-63ni-7sD.js","assets/certificat-C8Z_aV6i.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-CjA7yOK7.js","assets/ChiffreDesPrestations-D8GBnq95.js","assets/classement-BK2tNjMP.js","assets/Classement-ncz6gGu5.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-rLs4B7Oe.js","assets/cloture-du-jour-CCMvjyOb.js","assets/ClotureDuTiroir-DwyQDJER.js","assets/Coffre-Ez5EVsSk.js","assets/collecte-mtn--FHZRd-O.js","assets/components-bgZemK_7.js","assets/compte-Bg9ZUVSb.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-wZT90OSe.js","assets/Comptes-DoRyKQ6D.js","assets/compteur-des-remises-pur-YWJPV5K3.js","assets/Comptoir-BPLPtfa6.js","assets/consultation-CRE5ZF0K.js","assets/consultation-DyMtnRqI.css","assets/Consultations-BrAhZL0t.js","assets/consultations-rubis-pBqr0UKw.js","assets/ConsultationsVisios-9OyOGD4v.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-DFYtqBgs.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-oBQPpXYB.js","assets/Conversations-C4Y012qL.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-BVRs36s_.js","assets/currency-Cd0clE4P.js","assets/Customers-DtOTd12-.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-ByIRMPre.js","assets/dates-B4e191ED.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-kA2a95Nw.js","assets/Demandes-B3axM_tI.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-CND_jqgS.js","assets/Depenses-CKKPhLNs.js","assets/depenses-saisie-B3uhZtjS.js","assets/devis-7UTOxtO1.css","assets/devis-oG0G8_q1.js","assets/devis-remis-BirkYVJz.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-B89YSHOf.js","assets/diagnostic-locks-CB_h2oQo.js","assets/diagnostics-au-trone-BcpHC99s.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-C-V78A1g.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-BOFozRmu.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-lFA97NdR.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-Cp0sJhFY.js","assets/Encaissements-BA25nlix.js","assets/EnDirect-DfWpn4gr.js","assets/enfants-DOcag0J1.js","assets/Engagements-BvVa9uMC.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-COyCDmvS.js","assets/engagements-du-mois-S2DdLxHg.js","assets/EntreDeuxSeances-m7RvTDrY.js","assets/envoi-de-la-piece-BTj_CMy-.js","assets/Equilibre-CHELBvrq.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-BexLfzwA.js","assets/es-DE2hjAPb.js","assets/EtoileDeLAvent-B5ijRSpZ.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-DQUYSKUh.js","assets/facture-Cf7FH9ve.js","assets/Factures-DXJZ1vRT.js","assets/FenetreDeLAgent-B2DTNDUf.js","assets/FenetreDesCivilites-FOMZzeon.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-DoCwWiu6.js","assets/Fil-Cea_YhWC.js","assets/finances-C8x7Mn4-.css","assets/fon-pur-CgVkbJ8O.js","assets/fon-TtPfu8DT.js","assets/fournisseurs-CDcVq26b.js","assets/Fournisseurs-Cp-7pRwc.js","assets/foyer-DteQPlv9.js","assets/gamme-payee-lalGFHtg.js","assets/Gerard-DdPjj1kv.js","assets/gerard-donnees-DZDUPvVf.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-BbN5CIi3.js","assets/gestes-du-dossier-DTzFMY8i.js","assets/GestesDuRendezVous-DyFaboNF.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-BUpQZSNU.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-fM1CYfHf.js","assets/ia-centre-7YITisEA.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-9-WeLlk2.js","assets/index.es-kQwxI9b_.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-CbMtm6zO.js","assets/jspdf.es.min-B_U95FiM.js","assets/JustePrix-DR4IxjZn.js","assets/kkiapay-DPE01DdN.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-oO9OHZcw.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-D7eZg2zu.js","assets/Laboratoire-CRfOXjhl.js","assets/LaConsultation-BPOz_RCh.js","assets/LaConsultation-BT8xleRw.css","assets/LaFenetreDesPrix-BuF4obNk.css","assets/LaFenetreDesPrix-D2sf75cE.js","assets/LaJournee-BB-M4P68.js","assets/LaJournee-J2vOXOlf.css","assets/LaMargeReelle-BgTipScR.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-Bv3-h-cX.js","assets/le-paiement-pur-Dahc5VPG.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-DhFXbsLE.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Cew4ztEC.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-C-dfReAk.js","assets/les-paiements-Cnm_5PG4.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-rw96Qgyw.js","assets/LesRegles-EPK4tPy2.js","assets/LettresAuDossier-CU5VeXcv.js","assets/Marketing-7-5QKRTE.js","assets/MarketingBranche-Bb3spqwE.js","assets/Marque-IZLHz9CI.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-CMBuuzJw.js","assets/message-du-foyer-pur-BR0Bo_lB.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-CPkv99fE.js","assets/MonMois-BLe9pkni.css","assets/MonMois-Cdw6PsCn.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-CLo2yQoc.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-DjfNPQ05.js","assets/objectifs-DW3eMVWa.js","assets/Occupation-B3QXmvF2.js","assets/Occupation-DN4LWQ5V.css","assets/opale-DxAAZfBJ.js","assets/opale-plafond-pur-CnmQJoaJ.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-BecxcTvt.js","assets/PaieParMtn-DXG4Oeo_.js","assets/paliers-DzBdYLPP.js","assets/pannes-des-moyens-BH-R5nh2.js","assets/Parametres-CFEv-a5y.js","assets/parcours-Ck7p4Kcd.js","assets/Parrainages-CCu3Hqpl.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-CO0smfYf.js","assets/pdf-BInczF3c.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-wJgjuNSE.js","assets/Personnel-B73gm8Du.js","assets/photo-BqOGDBIp.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-KydRZoHM.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-MGUZs_2L.js","assets/Predictions-CJdzJ2sK.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-QrT9F2U-.js","assets/Prets-BxK7lsKI.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-uf041R2x.js","assets/Previsions-36Qt3Suc.js","assets/Previsions-9BU2Vg1T.css","assets/previsions-pur-CO4DJqNv.js","assets/primes-de-seuil-pur-BJx0iJmU.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-Bl-hjfGg.js","assets/Projets-C8Rc-IoU.js","assets/Projets-COO7WDEE.css","assets/projets-DGpUtm1v.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-lkex8ufV.js","assets/purify.es-BwoZCkIS.js","assets/qr-DD0s7HFL.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-C52H9hEZ.js","assets/quiz-5qMPWZVi.js","assets/Rapport-HJLzqXMK.js","assets/RattacherUneCarte-xa1XoMu4.js","assets/Recommandations-qnBL18x3.js","assets/regler-B0cZNh0e.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-DpvsMMVx.js","assets/regler-la-seance-serveur-ChScWbnA.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-BilUALrz.js","assets/Repas-BjJw9Zr-.js","assets/rubis-effets-pur-CtIdPOk-.js","assets/SalonFoyer-Bhbuvj6N.js","assets/sante-des-moyens-CEsQ5r2x.js","assets/sceau-DglPH3aq.js","assets/secretariat-admin-Bp_2OZCO.js","assets/Secretariat-BynWIMX6.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-DeJq-K_U.css","assets/seuils-DeOyNiON.js","assets/Signatures-ZiFLST06.js","assets/SignerUnPdf-B5qOb-8d.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProchainRituel-DpKleRSY.js","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-C8a3WZPs.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-BzoHHx_T.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-Dkh9YiKJ.js","assets/systeme-BT1eBXHN.css","assets/Tableau-BjU9F-ne.js","assets/tableau-de-bord-donnees-CRVA_Hbu.js","assets/temps-DpnQsdlw.js","assets/Textes-DLpOzRbT.css","assets/Textes-DQoPvLrA.js","assets/tiroirs-9ocMLJ-m.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Bn8QRuT4.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-CljYJ60g.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-BtxfWwnG.js","assets/TraceDuMoyen-BAzX7mxQ.js","assets/Tresorerie-DsSDpfLU.js","assets/Tresorerie-DZETscyM.css","assets/trone-CUamVlcL.js","assets/trone-DJCIglad.css","assets/ui-DrvehPt6.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-CFMSDVWh.js","assets/useClotureDuJour-BSaS9i_G.js","assets/vente-B273bM6r.css","assets/visios-Bj2Pj-_j.js","assets/Vitrine-BjmbV9P2.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-CtNCkKjT.js","assets/_contrat-BPOpTx6V.js","assets/_piece-bC2LoK1P.js","assets/_reuni-aJ5k1zNr.js","assets/_shared-CZDwV_2N.js","assets/_signature-Drkd_8pv.js","assets/_ui-CI_z3GUK.js","assets/_ui-DArw8I-7.css"];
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
