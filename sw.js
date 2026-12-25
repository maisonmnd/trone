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
const BUILD = "20261225131148";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/abonnements-CZibCPo6.js","assets/Abonnements-DTY7p2DH.css","assets/Abonnements-DyE1qO4n.js","assets/Academie-CaNnXfsH.js","assets/Acces-CEbhyNmj.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/afaire-BHwx92iu.js","assets/AFaire-DtTGuQha.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-B2oECDp7.js","assets/agents-donnees-C9FssONP.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-ozegajRT.js","assets/AlbumDeLaTete-C-nCVkrP.js","assets/Analytics-CL9c_pvU.js","assets/App-Bfd6verc.js","assets/Appels-D5C7_WWg.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-DaqoD8bx.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-ZmnQg2gD.js","assets/Audience-C7pVRblL.js","assets/Aujourdhui-CA814B87.css","assets/Aujourdhui-DprC1Bo9.js","assets/Aujourdhui-Dx4nnabO.js","assets/auth-Bujp8tzg.js","assets/avant-le-fauteuil-lecture-DuN5mbUV.js","assets/AvantLeFauteuil-Bcmlq11S.js","assets/avis-fiches-B0ZrrMvn.js","assets/avis-google-pont-BnOOI0b_.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-DcyjkAQt.js","assets/BadgeEssai-D-ziQDgp.js","assets/BadgeSuggere-DiYdb26Q.js","assets/besoins-Cw7xY2J4.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-CUUdJXsZ.js","assets/bilan-B-bfPYR0.css","assets/bilan-Cd0GhvML.js","assets/BilanMensuel-GvmaO3fX.js","assets/Branches-9zhfOc7i.js","assets/bridges-BGepF-Cc.js","assets/browser-BzBbrBKd.js","assets/BureauDOpale-Df15N-UW.js","assets/BureauDOpale-F5NjeJZf.css","assets/cagnotte-CEMQiE4P.js","assets/Caisse-2ApbLUhc.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DENeRiWZ.js","assets/caisse-du-soir-C-4z1gQE.js","assets/caisse-fluide-pur-DOQJiO4m.js","assets/Caisses-BE1AW9Ir.js","assets/Calendrier-4ugkVrxX.js","assets/Calendrier-BiJY9Wdf.css","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-BOei2-ZW.js","assets/Carnet-BgEEwT5L.js","assets/carte-Bt3_wWw2.js","assets/carte-j3mrFVrn.css","assets/CarteModal-oVuWCgGG.js","assets/CartesCadeaux-BgPrWjzP.js","assets/Catalogue-CtF1eUg9.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-LBh8JGij.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-d4y0NVNm.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-Cyn4xBEv.js","assets/certificat-C8Z_aV6i.css","assets/certificat-zWu-W6ea.js","assets/certificats-coffre-D2ZkUffx.js","assets/chiffre-du-jour-pur-CYZYEeNr.js","assets/ChiffreDesPrestations-CQ6NvC2c.js","assets/classement-4KlXod0S.js","assets/Classement-Crn5ltOV.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-Bv23asZD.js","assets/ClotureDuTiroir-CdrkfaPm.js","assets/Coffre-BMY35DR9.js","assets/collecte-mtn-xIzWRRhx.js","assets/components-CSKJnm3o.js","assets/compte-courant-ByzulCEN.js","assets/compte-soIAIaee.js","assets/CompteCourant-DX4d0yY3.js","assets/Comptes-8kNwz4i1.js","assets/compteur-des-remises-pur-febh6Q-Q.js","assets/Comptoir-CIgqY9JY.js","assets/consultation-DyMtnRqI.css","assets/consultation-s8QLa_p_.js","assets/Consultations-C0FJrxv-.js","assets/consultations-rubis-B9SYXAny.js","assets/ConsultationsVisios-BioIbN84.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-BDzmBPVg.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-DgFfaVI1.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-DqKdMJba.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-R87fcovO.js","assets/currency-Cd0clE4P.js","assets/Customers-BIRbr6ub.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DyijwxJy.js","assets/dates-Dha6d-RB.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-Tt5GeR_4.js","assets/Demandes-BSknpkHU.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-XjTXto6d.js","assets/depenses-saisie-CTN6HSQG.js","assets/Depenses-yoNLgrm3.js","assets/devis-7UTOxtO1.css","assets/devis-DB7mIddj.js","assets/devis-remis-0aGwmsg2.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-yecFbs_B.js","assets/diagnostic-locks-C6TvVqXX.js","assets/diagnostics-au-trone-Cd7hVC4R.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-gEwnSVKk.js","assets/dictee-pur-j0FjZVcE.js","assets/Discussions-CfxnOoqB.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-C42w0m6D.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-Dr0lMrWV.js","assets/Encaissements-BeNVL-3A.js","assets/EnDirect-dFcVCV1c.js","assets/enfants-CW-_C9Ze.js","assets/Engagements-Cj5S9MhG.css","assets/Engagements-CJSzR844.js","assets/engagements-coffre-D0iZuCX4.js","assets/engagements-du-mois-DBNFCxbg.js","assets/EntreDeuxSeances-BNVuM2Jx.js","assets/envoi-de-la-piece-DsWOcXMO.js","assets/Equilibre-CVKLMWNx.css","assets/Equilibre-DihR4yKv.js","assets/equilibre-du-dirigeant-CIU1lswa.js","assets/es-etG3wG4C.js","assets/EtoileDeLAvent-D8MQuQfg.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-Dq3sVXzv.js","assets/facture-DUCbwgYv.js","assets/Factures-7EqFyAqf.js","assets/FenetreDeLAgent-CHWG_3cc.js","assets/FenetreDesCivilites-tnI5wpW-.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-DpGclAk3.js","assets/Fil-CXJYJzYL.js","assets/finances-C8x7Mn4-.css","assets/fon-pur-CgVkbJ8O.js","assets/fon-rkYmRLIL.js","assets/fournisseurs-BeTwLsII.js","assets/Fournisseurs-BY0ElYqp.js","assets/foyer-CkME_oEP.js","assets/gamme-payee-0yiwmdmW.js","assets/Gerard-C7UGA778.js","assets/gerard-donnees-DtyElE98.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-CVOrnkbt.js","assets/gestes-du-dossier-yhdosEL2.js","assets/GestesDuRendezVous-CvjfAuxe.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-DZ_f1aC_.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-DF_UHcsj.js","assets/ia-centre-BnrCWbZN.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-kN3ouT4-.js","assets/index.es-lcmTZ_gd.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-w1d7o6LB.js","assets/jspdf.es.min-C8a2Cyme.js","assets/JustePrix-CSy9ONs9.js","assets/kkiapay-BqGfQoaN.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-CwIfBa_e.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-DKVSaX84.js","assets/Laboratoire-HIHmxzoo.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-CBX6SRyk.js","assets/LaFenetreDesPrix-BuF4obNk.css","assets/LaFenetreDesPrix-ETgyxuKR.js","assets/LaJournee-COZLYmko.js","assets/LaJournee-rDrhyzWJ.css","assets/LaMargeReelle-C2yGvDY5.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-BNcoo_MP.js","assets/le-paiement-pur-gOK24l3o.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-BAGQyInS.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-CwfER9vQ.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-CwqkEV-R.js","assets/les-paiements-CtaCIM99.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-GWm1CzA1.js","assets/LesRegles-Buqr4fz-.js","assets/LettresAuDossier-Cc-l7wkW.js","assets/Marketing-CJar5jZm.js","assets/MarketingBranche-CTBXhqYr.js","assets/Marque-Db2tFkng.js","assets/memoire-des-prix-BYDPh2XF.js","assets/MesPourboires-9HZon2kQ.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-PpMPEqBm.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-Q6Wi72Nq.js","assets/MonMois-BLe9pkni.css","assets/MonMois-DwhekEWM.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-CRIxZo6q.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-D2uaAGJw.js","assets/objectifs-qz1JfEqP.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-mpephydi.js","assets/opale-j3oLz9cg.js","assets/opale-plafond-pur-DZ713uUk.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-CRSSOVkm.js","assets/PaieParMtn-hRTTt6dg.js","assets/paliers-B9X8-KFO.js","assets/pannes-des-moyens-BWNEoypU.js","assets/Parametres-BF6y6SGP.js","assets/parcours-Cp-IChOv.js","assets/Parrainages-BE90C6JH.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-C9PNJj55.js","assets/pdf-CIKiWsy2.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-yh_Sm6_I.js","assets/Personnel-XiLo9-77.js","assets/photo-B8SbKU7h.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-Cn_vNUyc.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-wY8bo6Gh.js","assets/Predictions-BHP4p1mv.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-CiUCWJPl.js","assets/Prets-C5y5tEas.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DcpPe9WV.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-CK2YywOT.js","assets/previsions-pur-C_GAJesv.js","assets/primes-de-seuil-pur-DhVtY9aI.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-DlE3ywy6.js","assets/projets-Cj2pXtIX.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/Projets-Y_xd0-kU.js","assets/protocoles-B4sZbirw.js","assets/purify.es-BwoZCkIS.js","assets/qr-BcJQN2Wm.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-D5h48FfW.js","assets/quiz-5qMPWZVi.js","assets/Rapport-DxpHsoI4.js","assets/RattacherUneCarte-CFyFOGXV.js","assets/Recommandations-Csez-KyF.js","assets/reference-d-un-credit-CNI0MyhN.js","assets/reference-d-un-credit-pur-CsUdrXJo.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-CXaxq3L4.js","assets/regler-la-seance-serveur-ChScWbnA.js","assets/regler-Lsxll2Oi.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-DgkbcpY4.js","assets/Repas-1tNj3Ynu.js","assets/rubis-catalogue-pur-Dm_rKj0f.js","assets/rubis-effets-pur-YnAD-DdK.js","assets/rubis-fiches-pur-lKK0Wfg6.js","assets/SalonFoyer-XxDkwgKi.js","assets/sante-des-moyens-B1dtN9cP.js","assets/sceau-B6iN7Kma.js","assets/secretariat-admin-JOsPMS-r.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-lABkJEhq.js","assets/seuils-DeJq-K_U.css","assets/seuils-DV_4SO2R.js","assets/Signatures-Dc_-ykk_.js","assets/SignerUnPdf-lvbp8oJU.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProchainRituel-DNEU7dTA.js","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-Do_MU2y-.js","assets/supabase-Bwq_Z6ZK.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-BSbTTIrO.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-DY2momxs.js","assets/systeme-BT1eBXHN.css","assets/Tableau-DCMTHTsE.js","assets/tableau-de-bord-donnees-DZlGtaWP.js","assets/temps-CIe0-ICt.js","assets/Textes-cbeuQXaq.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-B_V2rpXD.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-CfjK2_rC.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-C1nFfATJ.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-COtowRLR.js","assets/tpe-kkiapay-pur-Cgi-qlre.js","assets/TpeDePoche-CJn_cQkX.js","assets/TraceDuMoyen-C23zB1CZ.js","assets/Tresorerie-DOutP-0b.js","assets/Tresorerie-DZETscyM.css","assets/trone-BNiM_odX.js","assets/trone-NrD5LcxW.css","assets/ui-DK2DK5n6.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-DXlPu47z.js","assets/useClotureDuJour-DUX9RQ-D.js","assets/vente-ByJp6BG0.css","assets/visios-CCSBWQS0.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-DNKdRqS0.js","assets/_admin-BR47Y217.js","assets/_contrat-BW_-QYJJ.js","assets/_piece-BlDpBiP4.js","assets/_reuni-BbnujMRy.js","assets/_shared-MOxAS04q.js","assets/_signature-DaygigCQ.js","assets/_ui-B1IsoQdc.js","assets/_ui-DArw8I-7.css"];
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
