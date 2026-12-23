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
const BUILD = "20261223083404";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/abonnements-C533B_FH.js","assets/Abonnements-DTY7p2DH.css","assets/Abonnements-sAKu6993.js","assets/Academie-CodtBFVD.js","assets/Acces-B1jmYvso.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/AFaire-fNDMSpwj.js","assets/afaire-fyQKakgq.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-CArZix5w.js","assets/agents-donnees-DzMumw0j.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-xobqG89H.js","assets/AlbumDeLaTete-ClgjPqMt.js","assets/Analytics-BOfop2p0.js","assets/App-DTuKqph4.js","assets/Appels-DAdiCCq2.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-D1nWqlAT.js","assets/AtelierDesContenus-CvHmnQgR.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-KhPMxdED.js","assets/Aujourdhui-Cdj08HUD.js","assets/Aujourdhui-DFd1IVod.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-ChMKmLps.js","assets/avant-le-fauteuil-lecture-4roOX2JO.js","assets/AvantLeFauteuil-yR6Vt4KL.js","assets/avis-fiches-Dd8YK60g.js","assets/avis-google-pont-DCI6xY1m.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-DiXqf8qu.js","assets/BadgeEssai-CBauDivl.js","assets/BadgeSuggere-qAdOAvr2.js","assets/besoins-DWSAPjyD.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-CYRZOwAV.js","assets/bilan-B-bfPYR0.css","assets/bilan-WnsxA0Tr.js","assets/BilanMensuel-CZEy1DaC.js","assets/Branches-Dz4Osb0-.js","assets/bridges-D_9Wfw5G.js","assets/browser-BzBbrBKd.js","assets/cagnotte-B8rz-Pxr.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-BzOeGFZv.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-CYaelZKN.js","assets/Caisse-DvQUO9bI.js","assets/caisse-fluide-pur-DzHn6KbG.js","assets/Caisses-CW_PO6Gg.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-Coqrx9Ww.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-BTeqVkUC.js","assets/Carnet-Bq9B6ad3.js","assets/carte-CuOgOJHO.js","assets/carte-j3mrFVrn.css","assets/CarteModal-Di-p4HiH.js","assets/CartesCadeaux-CbySYx6_.js","assets/Catalogue-BoZ0uG5K.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-DNWAIDGj.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-BoKjR7GM.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-BhjW8QjL.js","assets/certificat-C8Z_aV6i.css","assets/certificat-DTYdQ-tF.js","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-CWCWUYZn.js","assets/ChiffreDesPrestations-B2hS5i4t.js","assets/Classement-C-RpVTtT.js","assets/classement-DGhuo3El.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-CaIrAlFz.js","assets/cloture-du-jour-DBoNv-XD.js","assets/ClotureDuTiroir-CxHJ1yOB.js","assets/Coffre-CMgkS4M-.js","assets/collecte-mtn-D1r2HDwa.js","assets/components-B45BiBkL.js","assets/compte-courant-ByzulCEN.js","assets/compte-DwNuEX1v.js","assets/CompteCourant-CDLIa3fA.js","assets/Comptes-BFkhQRIE.js","assets/compteur-des-remises-pur-D0YPbQ2K.js","assets/Comptoir-Bagw5cT1.js","assets/consultation-B1f_pVwH.js","assets/consultation-DyMtnRqI.css","assets/Consultations-CrHL8GpO.js","assets/consultations-rubis-9AQKHoGj.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-kyMdjePP.js","assets/consultNotes-BIKCaSc2.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-CBCMfkGN.js","assets/Conversations-CF27J9fc.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-A_U-aXWl.js","assets/currency-Cd0clE4P.js","assets/Customers-C-9WTdKW.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-_m-eVNqM.js","assets/dates-Lm9GVc12.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-BlpL22By.js","assets/Demandes-Co5z-mzN.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-CEElnMQ0.js","assets/Depenses-b4cF4q3x.js","assets/depenses-saisie-VFlmVXUi.js","assets/devis-7UTOxtO1.css","assets/devis-remis-qdEIdTKj.js","assets/devis-tuRqpnFQ.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-B2QggMN_.js","assets/diagnostic-locks-Y8u8r8YU.js","assets/diagnostics-au-trone-Db1eEMKF.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-Dly-8kT2.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-Dbg70qMd.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-CB15mHI5.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-DKphupTZ.js","assets/Encaissements-LDyF6ADe.js","assets/EnDirect-BQ9xxFrD.js","assets/enfants-BTc7UHpg.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-xWVgtSTU.js","assets/engagements-du-mois-DdKd-bLP.js","assets/Engagements-vCHawVv4.js","assets/EntreDeuxSeances-DDNo-Nl7.js","assets/envoi-de-la-piece-deM_xxWO.js","assets/Equilibre-CVKLMWNx.css","assets/Equilibre-DetA4PHw.js","assets/equilibre-du-dirigeant-Ca_qPV6W.js","assets/es-BsUIkrM8.js","assets/EtoileDeLAvent-DpS_j2K8.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-BPCgkTuM.js","assets/facture-CWtQE1rP.js","assets/Factures-CqWGTImW.js","assets/FenetreDeLAgent-BfAGN-Af.js","assets/FenetreDesCivilites-DRrBLOe2.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-Bql3JqD4.js","assets/Fil-7Wz6JYZo.js","assets/finances-C8x7Mn4-.css","assets/fon-BA4_ozwO.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-B0S6gzq_.js","assets/Fournisseurs-CHe_Jitz.js","assets/foyer-BZbbrqQX.js","assets/gamme-payee-C_ykL2Qq.js","assets/gerard-donnees-DH3ClQby.js","assets/Gerard-hrWOIn_1.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-szxUHQtU.js","assets/gestes-du-dossier-DNpj1Nq1.js","assets/GestesDuRendezVous-CtF_HQvQ.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-A8C4DPd2.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-DWHcZI2J.js","assets/ia-centre-S7CKeHKf.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-68DH1R35.js","assets/index.es-Byhp8Ba2.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-Cojl7P9F.js","assets/jspdf.es.min-BqU4dyrm.js","assets/JustePrix-DoWt04kN.js","assets/kkiapay-McrUkKws.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-hClLsttz.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-heNdWiDq.js","assets/Laboratoire-Bp2dBSNf.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-VxZeSLN8.js","assets/LaFenetreDesPrix-BuF4obNk.css","assets/LaFenetreDesPrix-GmA0lQLS.js","assets/LaJournee-BACyMGo1.js","assets/LaJournee-J2vOXOlf.css","assets/LaMargeReelle-BCn_ZHsP.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-D34OUkz6.js","assets/le-paiement-pur-Dd_mK-0B.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-__8IbScm.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Bd8jpeJt.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-CzdMkfTa.js","assets/les-paiements-D5PGZHVO.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-CKp_Mqjz.js","assets/LesRegles-BhN21yg4.js","assets/LettresAuDossier--kfKPxns.js","assets/Marketing-BKXti9aB.js","assets/MarketingBranche-Ch9oE42X.js","assets/Marque-C2iYEsSf.js","assets/MesPourboires-BjzWbCaS.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-G__LFwwa.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-X8vbXtDE.js","assets/MonMois-BLe9pkni.css","assets/MonMois-fa6f25NL.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-B1Q8kSBu.js","assets/objectifs-DAj-IaH1.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-BGreyLbs.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-TF8SPWes.js","assets/opale-CSsFrXOp.js","assets/opale-plafond-pur-C3tMR-30.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-BrZGnnbj.js","assets/PaieParMtn-Bg1FjhZf.js","assets/paliers-DMFv4Xjp.js","assets/pannes-des-moyens-B91BihSP.js","assets/Parametres-B1GHCs51.js","assets/parcours-CD3WDSaH.js","assets/Parrainages-BXNQGhcT.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-prwwsbq9.js","assets/pdf-CDQGWkwR.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-DN_Hnevn.js","assets/Personnel-DybTcJpv.js","assets/photo-UONAmCx1.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-Dh54PFMT.js","assets/Pourboires-BKtb1SJf.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-DUkOhJO3.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-DK4rCpPZ.js","assets/Prets-oW6phrBl.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-2TJlwygG.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-CIgr4jK2.js","assets/previsions-pur-DAONjHzx.js","assets/primes-de-seuil-pur-5t_YPxfE.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-FcGcMezQ.js","assets/projets-Bo_tQxk3.js","assets/Projets-COO7WDEE.css","assets/Projets-D_6PF83I.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-DFFdKSX3.js","assets/purify.es-BwoZCkIS.js","assets/qr-BBnZH9NA.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-Cj1a7GAS.js","assets/quiz-5qMPWZVi.js","assets/Rapport-DcLHb7wz.js","assets/RattacherUneCarte-BGs0hbzr.js","assets/Recommandations-Cwdoa0-O.js","assets/regler-C0uxiI0z.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-CO7jVJWU.js","assets/regler-la-seance-serveur-ChScWbnA.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-CENCy3uR.js","assets/Repas-BS1PRrcs.js","assets/rubis-effets-pur-BUSpUoxr.js","assets/SalonFoyer-DRGGSUbf.js","assets/sante-des-moyens-CDfftdX-.js","assets/sceau-UCquc3Qq.js","assets/secretariat-admin-WuVJAAqV.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-CzzCaPwc.js","assets/seuils-Bza1OLP5.js","assets/seuils-DeJq-K_U.css","assets/Signatures-Cmzy15hk.js","assets/SignerUnPdf-B1c9nAcD.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProchainRituel-fzkdSkvE.js","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-DO2rYZuW.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-BFrp_cCi.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-D__IUDZy.js","assets/systeme-BT1eBXHN.css","assets/Tableau-CDIbN2D4.js","assets/tableau-de-bord-donnees-CMjvcPcS.js","assets/temps-DFI507ht.js","assets/Textes-DLpOzRbT.css","assets/Textes-NqPO60Sg.js","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-K2w7-gyQ.js","assets/tpe-3x08JGtO.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-DB8ixh4d.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-BSs97nk9.js","assets/TraceDuMoyen-DDwMi986.js","assets/Tresorerie-Bnls6UTW.js","assets/Tresorerie-DZETscyM.css","assets/trone-B-W5qnS7.js","assets/trone-DJCIglad.css","assets/ui-BE88uHwn.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-Bf3nmz9U.js","assets/useClotureDuJour-DVeLGDs-.js","assets/vente-B273bM6r.css","assets/visios-CjJh-0JT.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-Cny_xgjg.js","assets/_admin-DExfz-P9.js","assets/_contrat-B0Vi4yj-.js","assets/_piece-B2wvEvjR.js","assets/_reuni-CgXdwuKg.js","assets/_shared-hGnP4a2e.js","assets/_signature-C3EFebFU.js","assets/_ui-DArw8I-7.css","assets/_ui-DUACqTmB.js"];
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
