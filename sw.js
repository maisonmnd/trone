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
const BUILD = "20261223175119";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/Abonnements-Cr-rG9Mh.js","assets/abonnements-D2zo379y.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-DLT_L5fz.js","assets/Acces-C50wjAIX.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/AFaire-fpdgFYC4.js","assets/afaire-kLIL9L8l.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-B-BBKpvA.js","assets/agents-donnees-CyH-cM_c.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-D7-Lxylt.js","assets/AlbumDeLaTete-Iof0IBYe.js","assets/Analytics-B0euwVCH.js","assets/App-CUdpIXFZ.js","assets/Appels-FdP-MPEr.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-BeKHQ2MN.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-xcyYvLtH.js","assets/Audience-D4H_QWKP.js","assets/Aujourdhui-CQ7WXXzH.js","assets/Aujourdhui-DSQxw2-5.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-BhaILB7l.js","assets/avant-le-fauteuil-lecture-Bm-miAVQ.js","assets/AvantLeFauteuil-BOAsj8G7.js","assets/avis-fiches-DQIp9mgw.js","assets/avis-google-pont-Dj8mgrUB.js","assets/AvisGoogle-CpNQU4x4.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-DxFIBkCt.js","assets/BadgeSuggere-Dc72Wvls.js","assets/besoins-q7C0h-7n.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-DBhY6UsI.js","assets/bilan-B-bfPYR0.css","assets/bilan-B6n4qFHH.js","assets/BilanMensuel-8E3uOlrx.js","assets/Branches-DcOtEO5-.js","assets/bridges-D6bqSR60.js","assets/browser-BzBbrBKd.js","assets/cagnotte-XiTjxzA3.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-C1HHy-ZN.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-BFXIlZZV.js","assets/caisse-fluide-pur-LEszp5I9.js","assets/Caisse-pcJkpKn-.js","assets/Caisses-BlFKreK-.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-DUrVkxan.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-DPtZqGjq.js","assets/Carnet-BuVyNlrg.js","assets/carte-BKXJo1L8.js","assets/carte-j3mrFVrn.css","assets/CarteModal-Cqp4FDfR.js","assets/CartesCadeaux-BatuaB9L.js","assets/Catalogue-C3300hvF.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-DF-8u9li.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-BCgR1t-t.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-CfqGnQQe.js","assets/certificat-C8Z_aV6i.css","assets/certificat-Djt7xDrQ.js","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-Ci7diHVx.js","assets/ChiffreDesPrestations-C3XuT443.js","assets/classement-B2iK4Xdw.js","assets/Classement-BixTk9HD.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-Rin1bZNM.js","assets/cloture-du-jour-BkEmZn9W.js","assets/ClotureDuTiroir-w95KmV79.js","assets/Coffre-CTRUSD8s.js","assets/collecte-mtn-BjjE2BSE.js","assets/components-Cqx5PwaC.js","assets/compte-BRfZW-Jj.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-DRoO5ckQ.js","assets/Comptes-CykWgNwH.js","assets/compteur-des-remises-pur-COlCsco4.js","assets/Comptoir-BLeM6L_D.js","assets/consultation-CHLl6cCY.js","assets/consultation-DyMtnRqI.css","assets/Consultations-DaZBz8vy.js","assets/consultations-rubis-rBk_-H5i.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-DLcmqUlV.js","assets/consultNotes-C7aaJawg.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-Bxs-UtcG.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-DFmuIBVL.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-AZWTxvom.js","assets/currency-Cd0clE4P.js","assets/Customers-CLaYLicG.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-ChtWCK1y.js","assets/dates-Bb-iA4uu.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-BHh_5YAc.js","assets/Demandes-BixSL58O.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-D6mKJa0s.js","assets/Depenses-6gR3v4uq.js","assets/depenses-saisie-DMIiGGdk.js","assets/devis-7UTOxtO1.css","assets/devis-DHAjlAlR.js","assets/devis-remis-Ce3dA2FE.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-CtwsHy-h.js","assets/diagnostic-locks-Dr7rbiY_.js","assets/diagnostics-au-trone-DABfdtkL.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-IY4PiU0T.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-sN6-tf9V.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-DO1uwGlp.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-BfdRT3jS.js","assets/Encaissements-DHTZDz5P.js","assets/EnDirect-C0vIcHwW.js","assets/enfants-5fSKJJkN.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-LMVo-a8W.js","assets/Engagements-CWzveF_M.js","assets/engagements-du-mois-Dt5APKon.js","assets/EntreDeuxSeances-DIlkUyEd.js","assets/envoi-de-la-piece-D8sTc9PU.js","assets/Equilibre-B-LIM9dD.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-CAn7SToA.js","assets/es-XbCJ24Tu.js","assets/EtoileDeLAvent-CXM_qxPe.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-DqnM6ZWH.js","assets/facture-BNyuUIl-.js","assets/Factures-CNDETrMo.js","assets/FenetreDeLAgent-1wWQa46_.js","assets/FenetreDesCivilites-DC8vfhio.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-Dm5_Zbmv.js","assets/Fil-DlRe1eVO.js","assets/finances-C8x7Mn4-.css","assets/fon-A6RjoSTP.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-CWFcL1ci.js","assets/Fournisseurs-D1XrKj3K.js","assets/foyer-CkDohQTB.js","assets/gamme-payee-t-MQq46N.js","assets/Gerard-c9kos6Kw.js","assets/gerard-donnees-BvIg8CYO.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-D4jkAjJ4.js","assets/gestes-du-dossier-jGicMtZP.js","assets/GestesDuRendezVous-BX918q-9.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-7q8wU2uu.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-B-hhU7YZ.js","assets/ia-centre-BbyBf827.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-_tssaJBk.js","assets/index.es-BSOjFa_A.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-CABNhiFi.js","assets/jspdf.es.min-Bh5d1I-i.js","assets/JustePrix-BcFb8q3n.js","assets/kkiapay-3zIxNKKc.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-sDHfiTmQ.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-Dod_cYtw.js","assets/Laboratoire-BwCrRwQF.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-dBuKpCB1.js","assets/LaFenetreDesPrix-BuF4obNk.css","assets/LaFenetreDesPrix-DcbH4nY0.js","assets/LaJournee-DAtBV3ml.js","assets/LaJournee-J2vOXOlf.css","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-DzvdvmKy.js","assets/le-caissier-pur-BqzLjw68.js","assets/le-paiement-pur-B9DUHbQr.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-zMq_apBu.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-CLJhdpO8.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-CnoMci-A.js","assets/les-paiements-B8DUHvIc.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-DN1g1x7r.js","assets/LesRegles-DOSqbEXP.js","assets/LettresAuDossier-CQ3phJoS.js","assets/Marketing-C2Zerv70.js","assets/MarketingBranche-CJCO2tX2.js","assets/Marque-D9RYLBP4.js","assets/MesPourboires-CD2EaA1O.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-KBfafQB4.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-DZhu7hEb.js","assets/MonMois-BLe9pkni.css","assets/MonMois-q5dVdZ78.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-BtaTK2_M.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-CuPAD_GR.js","assets/objectifs-GA593zhJ.js","assets/Occupation-DIRu9n8C.js","assets/Occupation-DN4LWQ5V.css","assets/opale-CQFLiB84.js","assets/opale-plafond-pur-BkZq2a4T.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-D5DoYDVv.js","assets/PaieParMtn-Dcljv6H7.js","assets/paliers-C2l6a690.js","assets/pannes-des-moyens-CwyFJKl2.js","assets/Parametres-CT81LNyv.js","assets/parcours-BKlQud-C.js","assets/Parrainages-B1AYpE1d.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-BOSGVUgM.js","assets/pdf-lBRcfB1k.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-HD7Y-bUy.js","assets/Personnel-udzjVGFQ.js","assets/photo-Zvh4Sl4r.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-zuvlxxc4.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-DsS7r9wn.js","assets/Predictions-DdmUEX82.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-BFV89nUC.js","assets/Prets-0Ds7YY2A.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-Bh93-ZIo.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-B5Mu1vHE.js","assets/previsions-pur-Tu9wsKIZ.js","assets/primes-de-seuil-pur-CVnufDkk.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-BuQzTASn.js","assets/projets-B66mRNFW.js","assets/Projets-BclU07f9.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/protocoles-xmrgEd83.js","assets/purify.es-BwoZCkIS.js","assets/qr-482zfW_v.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-8-w0s2vm.js","assets/quiz-5qMPWZVi.js","assets/Rapport-reKnTUCs.js","assets/RattacherUneCarte-hOlaogf0.js","assets/Recommandations-5RhcOevE.js","assets/regler-BbgH86UE.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-serveur-ChScWbnA.js","assets/regler-la-seance-ueevSzEy.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-LsfYbEiP.js","assets/Repas-BAKuD7y3.js","assets/rubis-effets-pur-m-HkiI2j.js","assets/SalonFoyer-DjxWDYR3.js","assets/sante-des-moyens-BfHJNV4h.js","assets/sceau-DBLhL1fS.js","assets/secretariat-admin-DiT_WSd7.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-D_54ewms.js","assets/seuils-DcZdvIWZ.js","assets/seuils-DeJq-K_U.css","assets/Signatures-6tYngZTf.js","assets/SignerUnPdf-CZ0JSdfk.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProchainRituel-zRsPm27H.js","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-DsgX9aZM.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-C4nsq2Gr.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-DWQZwBTT.js","assets/systeme-BT1eBXHN.css","assets/Tableau-CZ-5usft.js","assets/tableau-de-bord-donnees-CRivwz4g.js","assets/temps-CqIFx84I.js","assets/Textes-DLpOzRbT.css","assets/Textes-I9ig-0is.js","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-jIEWxV76.js","assets/tpe-BkGW8_Uc.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-DEcY_qXl.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-qdTrEpZA.js","assets/TraceDuMoyen-Dde9Qvc9.js","assets/Tresorerie-0qIZkmbb.js","assets/Tresorerie-DZETscyM.css","assets/trone-ClumI0Ot.js","assets/trone-DJCIglad.css","assets/ui-BGMCYSae.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-BSMww1Rg.js","assets/useClotureDuJour-CgJXtO3S.js","assets/vente-B273bM6r.css","assets/visios-n80NuJch.js","assets/Vitrine-B-suwA2n.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-Uu_fJ0u2.js","assets/_contrat-BULO48AM.js","assets/_piece-BxXFTp5S.js","assets/_reuni-O0Sj0t_A.js","assets/_shared-CiyjJ23W.js","assets/_signature-BO_64y2c.js","assets/_ui-4C6SKmDY.js","assets/_ui-DArw8I-7.css"];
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
