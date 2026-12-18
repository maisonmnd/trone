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
const BUILD = "20261218040507";
const A_GARDER = ["./","assets/Abonnements-BAHpQ_a5.js","assets/Abonnements-DTY7p2DH.css","assets/abonnements-umGJGOyf.js","assets/Academie-CWqZ_YIQ.js","assets/Acces-B0zUn2kC.js","assets/accord-des-nouvelles-pur-kjhRZQsH.js","assets/adresse-de-la-caisse-pur-DIRN3yL4.js","assets/afaire-B61e7kbT.js","assets/AFaire-BZ6NRWHk.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-BhJfSRDh.js","assets/agents-donnees-DVpBwuZv.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-BrLHnkSw.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-B3VvoUuw.js","assets/Analytics-Dk1C2prz.js","assets/App-B8BwTFFY.js","assets/Appels-DpbgLzxG.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-yYLrTluq.js","assets/AtelierDesContenus-CnLbL9Jj.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-PqVtpMBw.js","assets/Aujourdhui-CgpfgAqV.js","assets/Aujourdhui-ChKSdk96.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-Bc57lKjI.js","assets/avant-le-fauteuil-lecture-Mx5ntHog.js","assets/AvantLeFauteuil-CPEymz27.js","assets/avis-fiches-C_Tkc-Q0.js","assets/avis-google-pont-Bnv23m5k.js","assets/AvisGoogle-BXYNPf5g.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-BebeLzBe.js","assets/BadgeSuggere-BvWCb6gj.js","assets/besoins-DR_-gdVy.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-DSujumPC.js","assets/bilan-B-bfPYR0.css","assets/bilan-BkZ1rOcX.js","assets/BilanMensuel-D2sSFdwH.js","assets/Branches-CdIZeU3a.js","assets/bridges-e_F58BLe.js","assets/browser-BzBbrBKd.js","assets/cagnotte-F2WTOzGN.js","assets/Caisse-2EKpF-jf.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DsupNRS8.js","assets/caisse-du-soir-DhNB18Wi.js","assets/caisse-fluide-pur-Cw3boQgS.js","assets/Caisses-Cxisix5G.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-BVry7J_p.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-CIdERgHG.js","assets/Carnet-DPGzgKYp.js","assets/carte-Ba8CLh5n.js","assets/carte-_W_-xBPj.css","assets/CarteModal-DuHWXWwN.js","assets/CartesCadeaux-BWxeAOM3.js","assets/Catalogue-D5BlixZT.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-DnI7zp-o.js","assets/ce-que-savait-la-fenetre-pur-vuf3oRKT.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-T-dGyL_B.js","assets/Cercle-4crPs8_B.js","assets/certificat-BTD-th2p.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur--47gEZor.js","assets/ChiffreDesPrestations-COhh--YK.js","assets/classement-B_H-IPNk.js","assets/Classement-C8oyxWMc.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-DWMeTgJw.js","assets/cloture-du-jour-CKBIMvFG.js","assets/ClotureDuTiroir-bg4d_ira.js","assets/Coffre-BK0Sg6SA.js","assets/collecte-mtn-t3D9-t1a.js","assets/components-BiTmsw8M.js","assets/compte-courant-ByzulCEN.js","assets/compte-DmiSskcM.js","assets/CompteCourant-Cq9kIRpA.js","assets/Comptes-BjyAXtx_.js","assets/compteur-des-remises-pur-5ACkEHNJ.js","assets/Comptoir-BQwQaoOV.js","assets/consultation-CRW6QcWf.css","assets/consultation-DDNjkE8h.js","assets/Consultations-BsatdfqI.js","assets/ConsultationsVisios-D4lf9OKT.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-CNHV5KZ8.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-DmBZJMQ0.js","assets/Conversations-B8JELZRp.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-BirM6ke1.js","assets/currency-Cd0clE4P.js","assets/Customers-Bk36RTxU.js","assets/Dashboard-BMQomF5p.js","assets/Dashboard-BTJPE8sY.css","assets/dates-CXASu_og.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-m1PhsWZf.js","assets/Demandes-DJKZWdO3.js","assets/DepenseEnUnePhrase-AYFy1sKs.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/Depenses-BoyiqMVS.js","assets/depenses-saisie-DDNLxpQx.js","assets/devis-BPuWcr--.js","assets/devis-D-h_DLBj.css","assets/devis-remis-DDvzvFrV.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-DL4rmjaH.js","assets/diagnostics-au-trone-CYo3kvV9.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-CaGSaeUk.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-V75CxdJC.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-Dnv6wv14.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-Dg7O9Ymv.js","assets/Encaissements-DY1aDnkl.js","assets/EnDirect-AwpsZ0nm.js","assets/enfants-CszdPS2k.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-BbL-R8bk.js","assets/engagements-du-mois-Dkginr0E.js","assets/Engagements-MhAM0beN.js","assets/EntreDeuxSeances-DFYsLHkn.js","assets/envoi-de-la-piece-DPbko2sa.js","assets/Equilibre-CrKezzNL.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-B9NKxFBi.js","assets/es-CER6oo2n.js","assets/EtoileDeLAvent-Ct43cfjo.js","assets/etoiles-pur-D8W59OJs.js","assets/Evaluation-BbPac4Jk.js","assets/facture-C4wiugIe.js","assets/Factures-7DNAtje6.js","assets/FenetreDeLAgent-BkPhRF0y.js","assets/FenetreDesCivilites-COZcIhdl.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-Da-VEdE9.js","assets/Fil-D4GjExQ0.js","assets/finances-C8x7Mn4-.css","assets/fon-pur-CgVkbJ8O.js","assets/fon-_VDgYHUP.js","assets/Fournisseurs-BTfWqSlq.js","assets/fournisseurs-sZLpWdRq.js","assets/foyer-DCaSzzNg.js","assets/gamme-payee-C3eFCHVp.js","assets/gerard-donnees-DzfmY8NT.js","assets/Gerard-HPjLXXPv.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-DGInIQV4.js","assets/gestes-du-dossier-UTcF9av8.js","assets/GestesDuRendezVous-BlyV8-0v.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-Ckl9w2et.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-DjxnYgUz.js","assets/ia-centre--Gzm0mqA.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-Bzjaapfg.js","assets/index.es-fpw8kqTn.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-Dq72pOtv.js","assets/jspdf.es.min-CAD0ALjo.js","assets/JustePrix-BW5VXjd4.js","assets/kkiapay-aVewMMHS.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-Dpnch8Sh.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-C-27Dt4I.js","assets/Laboratoire-D4d7pyCi.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-PVg-nana.js","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-kCdcYmBQ.js","assets/le-caissier-pur-DMe3twZn.js","assets/le-paiement-pur-D5A9wuiZ.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-DotKDS8F.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-6u_25NIa.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-D0jX1IOm.js","assets/les-paiements-DmcGqjqf.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-CIZNTj-6.js","assets/LettresAuDossier-JCj-hTiB.js","assets/LienMndPay-BtuA9WhZ.js","assets/Marketing-sBnRui0y.js","assets/MarketingBranche-Dw5y2GDs.js","assets/Marque-DUKloZiJ.js","assets/MesPourboires-B1x-zbkU.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-CS-sNyRd.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-Dvbt4His.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-DRPTaqc7.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-C_B58pZB.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-Ckw7PATt.js","assets/objectifs-ss9a_R9c.js","assets/Occupation-DEW8laiG.js","assets/Occupation-DN4LWQ5V.css","assets/opale-2mi6De6f.js","assets/opale-plafond-pur-CSYFsLo-.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-DZdIuMPa.js","assets/PaieParMtn-CvVM6GUc.js","assets/paliers-DsdON0w4.js","assets/pannes-des-moyens-ChCwJwg6.js","assets/Parametres-Bnh5iBZu.js","assets/parcours-Djth0peE.js","assets/Parrainages-1TrE9mpn.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-D71eK_ad.js","assets/pdf-Be_CvraG.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-C2G21Q1v.js","assets/Personnel-ClCcPxsM.js","assets/photo-CFLsF0gN.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-Ctzqla2i.js","assets/Pourboires-BziN-HED.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-4P1cKrUH.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-C7T4HR-C.js","assets/Prets-S31opmYJ.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-BUQo4XbK.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-C3THAXrF.js","assets/previsions-pur-CU8dvU9r.js","assets/primes-de-seuil-pur-FtYX-1Yq.js","assets/processus-pur-BQfB0v1T.js","assets/projets-B1D06JWp.js","assets/Projets-COO7WDEE.css","assets/Projets-Cv_YzJvU.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-C1TiFyOh.js","assets/purify.es-BwoZCkIS.js","assets/qr-CYxOyjcN.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-C_C61wFk.js","assets/quiz-5qMPWZVi.js","assets/Rapport-H1TPAkd6.js","assets/RattacherUneCarte-CU80T5np.js","assets/Recommandations-ClWij20H.js","assets/regler-B2hSmabf.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-BAnHorRY.js","assets/regler-la-seance-serveur-B3KE-AWG.js","assets/regler-par-fedapay-pur-CEo-ssKG.js","assets/releve-des-avis-75s2psLP.js","assets/SalonFoyer-BPykb2vf.js","assets/sante-des-moyens-D6L0fFrA.js","assets/sceau-CluQN-Ml.js","assets/secretariat-admin-vsFMsMCu.js","assets/Secretariat-B1KpgU8l.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-CBFRLrv_.js","assets/seuils-DeJq-K_U.css","assets/Signatures-DOo-V_JF.js","assets/SignerUnPdf-CVSPjKwb.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProchainRituel-gS4gwfvM.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-C5L-4pv9.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-BgB2fvbA.js","assets/systeme-BT1eBXHN.css","assets/Tableau-aEh-O1_X.js","assets/tableau-de-bord-donnees-D8kHxELz.js","assets/temps-B-zqUQfi.js","assets/Textes-CiMLcPIV.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-VaiGeq5_.js","assets/tpe-B3tHhKIb.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-BM1fjnOu.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-AFRcmvlZ.js","assets/TraceDuMoyen-B898piks.js","assets/Tresorerie-BIwmcHbM.js","assets/Tresorerie-DZETscyM.css","assets/trone-BOkcpufu.js","assets/trone-CVe5vcbK.css","assets/ui-B7qEZAb1.js","assets/une-piece-un-message-DAMvaciP.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-Dql1GhHk.js","assets/useClotureDuJour-BMW_xnvc.js","assets/vente-JgRCjpEv.css","assets/visios-D9Gk8rV6.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-U0ptkrIn.js","assets/_admin-D76rqers.js","assets/_contrat-CHqL7WIq.js","assets/_piece-BHSHpBdP.js","assets/_reuni-v6BcpjIv.js","assets/_shared-D5ZrUVC0.js","assets/_signature-CGqEXRYh.js","assets/_ui-DArw8I-7.css","assets/_ui-x5-cfj0S.js"];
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
