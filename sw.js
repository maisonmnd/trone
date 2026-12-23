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
const BUILD = "20261223040458";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/abonnements-C3ncVffb.js","assets/Abonnements-CF8s3cRV.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-DRn3V1qC.js","assets/Acces-C5OIpTLl.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/AFaire-BlT3007e.js","assets/afaire-CtgXJPC2.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-Cide9SY_.js","assets/agents-donnees-Dzbig93v.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-2-OJ8YcO.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-BTFzszJb.js","assets/Analytics-DFg5ymXw.js","assets/App-BUbUdqfj.js","assets/Appels-BMOFI5jk.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKA_FWM7.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-BWZzZcFs.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-CA5mm-r1.js","assets/Aujourdhui-BJsd3fdN.js","assets/Aujourdhui-DfSkWTeF.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-BOped7EC.js","assets/avant-le-fauteuil-lecture-BfRcjd0f.js","assets/AvantLeFauteuil-UFouVtVV.js","assets/avis-fiches-C6fx-zZg.js","assets/avis-google-pont-Q5oCANrG.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-DUic0_33.js","assets/BadgeEssai-7YMRAo1d.js","assets/BadgeSuggere-fEkVYKk5.js","assets/besoins-BjY-UJ90.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-DzXbed1n.js","assets/bilan-B-bfPYR0.css","assets/bilan-Bh_4vlv_.js","assets/BilanMensuel-7PLwRn1x.js","assets/Branches-CQOSW3IS.js","assets/bridges-TP3CMPFG.js","assets/browser-BzBbrBKd.js","assets/cagnotte-BuqAuO-R.js","assets/Caisse-B2KRvMKq.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DxShwg-9.js","assets/caisse-du-soir-uxEljzW2.js","assets/caisse-fluide-pur-BWSntYJa.js","assets/Caisses-DDOGW-XL.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-nxLk7M5L.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-CgYYd8cb.js","assets/Carnet-DLL6k2OI.js","assets/carte-amB_VClx.js","assets/carte-j3mrFVrn.css","assets/CarteModal-tsEh86WT.js","assets/CartesCadeaux-BpcnBYL_.js","assets/Catalogue-B-3qLZbR.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-CAwtcBib.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-eg4Hqapt.js","assets/Cercle-CM8Z3ETf.js","assets/certificat-BrefTKa0.js","assets/certificat-C8Z_aV6i.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-CIqRb25S.js","assets/ChiffreDesPrestations-28ZNGua2.js","assets/classement-C3SU8Rbn.js","assets/Classement-CPDO808u.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-CyuK88vU.js","assets/cloture-du-jour-CygMoShF.js","assets/ClotureDuTiroir-bMyNOoe5.js","assets/Coffre-CD5sPV7m.js","assets/collecte-mtn-BcsQwGks.js","assets/components-ByDccUjG.js","assets/compte-Bq0iv_Ld.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-CqIG2GBN.js","assets/Comptes-BfhaGJ9P.js","assets/compteur-des-remises-pur-DxzreL5x.js","assets/Comptoir-NMDf7xyW.js","assets/consultation-DxL7sUsU.js","assets/consultation-DyMtnRqI.css","assets/Consultations-Bf5Pa3_D.js","assets/ConsultationsVisios-BXHnZKPS.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-BYUBgdlJ.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-C9CHDVhm.js","assets/Conversations-BnJ2q2jP.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-tHXn0Dyn.js","assets/currency-Cd0clE4P.js","assets/Customers-tDmcDt3F.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DhGtb1C-.js","assets/dates-BPJkCCfK.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-NGTohrxZ.js","assets/Demandes-B1mmfpXf.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-CykiMwji.js","assets/Depenses-Cl48n9Yn.js","assets/depenses-saisie-3leFEnb_.js","assets/devis-5PK46Anh.js","assets/devis-7UTOxtO1.css","assets/devis-remis-BwIWYxsC.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-DrAYj8vF.js","assets/diagnostic-locks-CAD820jx.js","assets/diagnostics-au-trone-CUE6Poo2.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-Dg52nPgT.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-t1BoBuSP.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-BbtLTENd.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-7DKro9QN.js","assets/Encaissements-C9y4pDy4.js","assets/EnDirect-BQ59gn3M.js","assets/enfants-z58JwEUf.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-C2RCDzJW.js","assets/Engagements-DDFNYl2o.js","assets/engagements-du-mois-BbjiX6TV.js","assets/EntreDeuxSeances-QMx-hx3N.js","assets/envoi-de-la-piece-5Ef3LMSL.js","assets/Equilibre-B7tGlb8Z.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-CwH9flrV.js","assets/es-ydYV_DsH.js","assets/EtoileDeLAvent-CZme4yNz.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-DW6X6kYY.js","assets/facture-DQZw9wPX.js","assets/Factures--oX3VvjT.js","assets/FenetreDeLAgent-mZXA_aJQ.js","assets/FenetreDesCivilites-WVutHX0J.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-Bol_bFd3.js","assets/Fil-B-5VQv-7.js","assets/finances-C8x7Mn4-.css","assets/fon-BPG-4AVt.js","assets/fon-pur-CgVkbJ8O.js","assets/Fournisseurs-DbkyOQ5m.js","assets/fournisseurs-LMnVRGRu.js","assets/foyer--aDin9Ue.js","assets/gamme-payee-oZpOIRG9.js","assets/Gerard-BSpdx_xD.js","assets/gerard-donnees-0xrnnVTc.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-TkS1PaYN.js","assets/gestes-du-dossier-BG0C06PQ.js","assets/GestesDuRendezVous-DIxi1rUk.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-B0qUqudE.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-CI2ToA0H.js","assets/ia-centre-BCWgSgT8.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-CiBpxukt.js","assets/index.es-CQMbEmOD.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-BYPTyJgp.js","assets/jspdf.es.min-C3TCC50Z.js","assets/JustePrix-Btin4BUF.js","assets/kkiapay-BJRkncrK.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-_4METcoF.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-B4FurhYL.js","assets/Laboratoire-Bx9QZshb.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-Usq8cPb8.js","assets/LaFenetreDesPrix-BuF4obNk.css","assets/LaFenetreDesPrix-DxODtJZC.js","assets/LaJournee-DvCxRAC_.js","assets/LaJournee-J2vOXOlf.css","assets/LaMargeReelle-BFFqE5Ae.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-nOTJm-E2.js","assets/le-paiement-pur-7anhTfWQ.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-QJ3gzzNI.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-B6bCwxwf.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-DSxrOxxj.js","assets/les-paiements-C4COl9bj.js","assets/LesPaiements-BNL8JnIl.js","assets/LesPaiements-C9cEZlne.css","assets/LesRegles-Cm4zvaI7.js","assets/LettresAuDossier-B5ZALgL_.js","assets/Marketing-DKKXg4FJ.js","assets/MarketingBranche-By3SFlNt.js","assets/Marque-J7brf2Xk.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-CP07TAbG.js","assets/message-du-foyer-pur-D0yP0zfT.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-D_4x8c1O.js","assets/MonMois-BLe9pkni.css","assets/MonMois-DzaOIkEz.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-D7qd1LjA.js","assets/objectifs-Bt0BuYS5.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-Dpk_Bk6V.js","assets/Occupation-CmEc-3vj.js","assets/Occupation-DN4LWQ5V.css","assets/opale-BZr2v8FL.js","assets/opale-plafond-pur-Bt8ikkT4.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-zgB_h_oz.js","assets/PaieParMtn-BX_2W-rc.js","assets/paliers-CV7DcRWX.js","assets/pannes-des-moyens-C8w7F2PZ.js","assets/Parametres-DfGNVCRV.js","assets/parcours-hxVjpDH5.js","assets/Parrainages-BrDtFl6B.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-CKOFVWzW.js","assets/pdf-D4raYpMo.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-k5WLwWeC.js","assets/Personnel-DbCGUQHz.js","assets/photo-BUyqtL2S.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-C5oXpTk5.js","assets/Pourboires-B73iTKAb.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-gkC3iXAB.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-DePq8ocx.js","assets/Prets-BlCwrf-e.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-CMj1Dsba.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-B_7DeCY9.js","assets/previsions-pur-C0gOjGLp.js","assets/primes-de-seuil-pur-BqYVwCN7.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-Dk9PN9eH.js","assets/projets-Bnn6C3Cr.js","assets/Projets-CAbqF-jQ.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/protocoles-B9hXd8QI.js","assets/purify.es-BwoZCkIS.js","assets/qr-CoxAMN2g.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-ClU66bQ9.js","assets/quiz-5qMPWZVi.js","assets/Rapport-DvpiEo-4.js","assets/RattacherUneCarte-CmV0DlYk.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-C9F3I8mM.js","assets/regler-BO_kl17I.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-CCIqIjdK.js","assets/regler-la-seance-serveur-ChScWbnA.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-C32ZYqiW.js","assets/Repas-JQybffu2.js","assets/rubis-effets-pur-CDxiPANS.js","assets/SalonFoyer-EtMpVdo1.js","assets/sante-des-moyens-DjWmwt9j.js","assets/sceau-Dus73hMB.js","assets/secretariat-admin-5op6b2Mw.js","assets/Secretariat-B3IqPw3y.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-DeJq-K_U.css","assets/seuils-DtzK66Lr.js","assets/Signatures-By6_7_DT.js","assets/SignerUnPdf-C0oDDkPs.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProchainRituel-M0BPqfTA.js","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-Ci2foX_a.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-BboQRLtm.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-sUxapnTh.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-trqVVMTe.js","assets/Tableau-Tqr11HUB.js","assets/temps-CHrzoaFn.js","assets/Textes-BbnGM8Ko.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-BPz7Cj-K.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-DhAyMiMu.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-DJMNL21G.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-BDJ6IQxJ.js","assets/TraceDuMoyen-BvkRoIt2.js","assets/Tresorerie-CCUVUNfp.js","assets/Tresorerie-DZETscyM.css","assets/trone-DDxyq_2k.css","assets/trone-L8mM9GNZ.js","assets/ui-D9ptK_TP.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-C6O6mzAF.js","assets/useClotureDuJour-Ccu98nCJ.js","assets/vente-B273bM6r.css","assets/visios-bxNqT_NH.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-C99lH9tx.js","assets/_admin-DnnLRKNH.js","assets/_contrat-CGtHiIVV.js","assets/_piece-H2MZl7Ow.js","assets/_reuni-CBI2yY8j.js","assets/_shared-Hd0tth_S.js","assets/_signature-B5VmiaXC.js","assets/_ui-DArw8I-7.css","assets/_ui-YBD3nl3L.js"];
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
