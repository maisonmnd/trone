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
const BUILD = "20261218054945";
const A_GARDER = ["./","assets/abonnements-DQD9mvMv.js","assets/Abonnements-DTY7p2DH.css","assets/Abonnements-SMk1nenj.js","assets/Academie-CkHA7MMW.js","assets/Acces-DP_8LelW.js","assets/accord-des-nouvelles-pur-kjhRZQsH.js","assets/adresse-de-la-caisse-pur-DIRN3yL4.js","assets/AFaire-BZUO5YOW.js","assets/afaire-DmDnryqz.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-CUlx50cR.js","assets/agents-donnees-B0LzwSln.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-C-MzWPIv.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-B1-J8Jam.js","assets/Analytics-CEPPu7VJ.js","assets/App-Cgb6Ry3f.js","assets/Appels-Dbs1FFVy.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-DgCv7UyP.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-DYj_HZKx.js","assets/Audience-DAUaKAYJ.js","assets/Aujourdhui-Bm8xBU3E.js","assets/Aujourdhui-DAHKUyXJ.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-DVGW_LA2.js","assets/avant-le-fauteuil-lecture-m7uV9_gu.js","assets/AvantLeFauteuil-raEz12PJ.js","assets/avis-fiches-C6QrnyYB.js","assets/avis-google-pont-Balf8Id_.js","assets/AvisGoogle-BzOiOf9a.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-BNSBddjG.js","assets/BadgeSuggere-Dp-0gnDm.js","assets/besoins-B_O5VMb8.js","assets/BesoinsEtRegles-B-ZH5ZeE.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/bilan-B-bfPYR0.css","assets/bilan-BNNsvSuE.js","assets/BilanMensuel-DxH_0Su5.js","assets/Branches-C5KEh9Q3.js","assets/bridges-LvahJQ2s.js","assets/browser-BzBbrBKd.js","assets/cagnotte-nClMmOdE.js","assets/Caisse-B2qrwTXA.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-BxrWtZu7.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-B3K_SOYR.js","assets/caisse-fluide-pur-DnOLlWzl.js","assets/Caisses-5mqQjX-Z.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-CL6cjaRn.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-DhEobM3F.js","assets/Carnet-O830r7Ez.js","assets/carte-Sw83AXvp.js","assets/carte-_W_-xBPj.css","assets/CarteModal--9kcSLVC.js","assets/CartesCadeaux-BjWRlKCW.js","assets/Catalogue-Cdt3KByD.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-DwPH2J4J.js","assets/ce-que-savait-la-fenetre-pur-vuf3oRKT.js","assets/CentreDeCommande-Bxb6zGE7.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-oWQq-mfY.js","assets/certificat-CS79dTww.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-BbyF3ya3.js","assets/ChiffreDesPrestations-CwL8Fg0A.js","assets/Classement-Bga9zLa2.js","assets/classement-BH75ydRl.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-CHCbARk7.js","assets/cloture-du-jour-D3PjliR5.js","assets/ClotureDuTiroir-El7-MigK.js","assets/Coffre-D6LZIrEU.js","assets/collecte-mtn-CGhNZBu5.js","assets/components-C6grG3qr.js","assets/compte-courant-ByzulCEN.js","assets/compte-DsTysAOD.js","assets/CompteCourant-CXMwb22t.js","assets/Comptes-OYz7l6us.js","assets/compteur-des-remises-pur-Brfx5GZr.js","assets/Comptoir-Dd7KUpOb.js","assets/consultation-BGfYdCDc.js","assets/consultation-CRW6QcWf.css","assets/Consultations-DeAK6s1s.js","assets/ConsultationsVisios-CXzqNt2r.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-C3KsUgYq.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-DiUB3YBs.js","assets/Conversations-Be11ZjV6.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-B55gLmz4.js","assets/currency-Cd0clE4P.js","assets/Customers-B0HlGvxj.js","assets/Dashboard-B3e7Pezr.js","assets/Dashboard-BTJPE8sY.css","assets/dates-CbYVVTOo.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-sSkybwGH.js","assets/Demandes-CiefOkN3.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-CkVxs9WE.js","assets/Depenses-2Pn4SF2B.js","assets/depenses-saisie-B1MPV5HO.js","assets/devis-D-h_DLBj.css","assets/devis-DOqDKWxt.js","assets/devis-remis-HKzEsLeC.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-BMa0ih33.js","assets/diagnostics-au-trone-DyGfC7YN.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-D5_3mahZ.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-BMof6Yh2.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-Dv_KUX7M.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-BJUO2BiW.js","assets/Encaissements-BoO82V7h.js","assets/EnDirect-_0Zti2Zp.js","assets/enfants-BRKDDfxP.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-Blqp23mZ.js","assets/engagements-du-mois-DG5E-Gz0.js","assets/Engagements-pZyrt0Bc.js","assets/EntreDeuxSeances-niN-_0U7.js","assets/envoi-de-la-piece-n_CwaaX7.js","assets/Equilibre-CVKLMWNx.css","assets/Equilibre-D6VJHVX2.js","assets/equilibre-du-dirigeant-B6bCZHyz.js","assets/es-BVQhHVp2.js","assets/EtoileDeLAvent-apFy_Ov7.js","assets/etoiles-pur-D8W59OJs.js","assets/Evaluation-DqnPfh9e.js","assets/facture-Dy624U7v.js","assets/Factures-BrmnzjcM.js","assets/FenetreDeLAgent-CUntf3nC.js","assets/FenetreDesCivilites-B_fXEPna.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-g5A44STK.js","assets/Fil-B3-U3vV4.js","assets/finances-C8x7Mn4-.css","assets/fon-BU2pXGoL.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-Clvtdlx-.js","assets/Fournisseurs-DdHfMHo1.js","assets/foyer-CYAl-oGX.js","assets/gamme-payee-BAk5ZAeI.js","assets/Gerard-BtDq7FNS.js","assets/gerard-donnees-G0j9YHwP.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-Bz-NbPdq.js","assets/gestes-du-dossier-wiV_L7jE.js","assets/GestesDuRendezVous-B5NdR22g.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-D4857p90.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-FxvGfHQ_.js","assets/ia-centre-DzGrhNFu.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-BVvUcD5-.js","assets/index.es-D2XO0HAG.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-D7mD6nyl.js","assets/jspdf.es.min-Caj7lEv_.js","assets/JustePrix--phuvakN.js","assets/kkiapay-BmC7lCJ6.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-GQc4X0Ru.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-OLTNphzZ.js","assets/Laboratoire-BI_Wy6X0.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-DeyZFH35.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-D32F-1U6.js","assets/LaMargeReelle-CPCE_pMm.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-BAKH3O5c.js","assets/le-paiement-pur-D7MPbsR2.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-BKgAFF5L.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-4872dpSn.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-DkUEDrYX.js","assets/les-paiements-CnhS1fu1.js","assets/LesPaiements-BOF4L3dd.js","assets/LesPaiements-C9cEZlne.css","assets/LettresAuDossier-rSb5QV0v.js","assets/LienMndPay-BHo49QsB.js","assets/Marketing-BYY9evXc.js","assets/MarketingBranche-BbQbyLWE.js","assets/Marque-J1I1k8uP.js","assets/MesPourboires-CcxNxc2F.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-dxoarUde.js","assets/MesTaches-Buc577Jg.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-ul2dp-y7.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-CBjTv4XX.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-DtctFzQ0.js","assets/objectifs-du-mois-CHFD158b.js","assets/Occupation-81p7GUst.js","assets/Occupation-DN4LWQ5V.css","assets/opale-Cff1o0Fn.js","assets/opale-plafond-pur-DXCAikvr.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-BJXS2L_V.js","assets/PaieParMtn-mAQ60dBr.js","assets/paliers-TXuPFINy.js","assets/pannes-des-moyens-Dmkyf2Ih.js","assets/Parametres-7K681Mkd.js","assets/parcours-DkaSlOLZ.js","assets/Parrainages-C6t9-gB1.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-DS_MjYpb.js","assets/pdf-VJcNm7C7.js","assets/pdf-vo7ghvQu.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-TnQSWwNv.js","assets/Personnel-CEQe2FPj.js","assets/photo-DaN2SXJy.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-COaGRCXQ.js","assets/Pourboires-BMQB-hPf.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-fDL6v9Wa.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-DKCxTY8V.js","assets/Prets-DWZH8WCN.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-DZRXyTZi.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-BRr95GkU.js","assets/previsions-pur-CPjokR-3.js","assets/primes-de-seuil-pur-C3j-S3dA.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-a7EErlb9.js","assets/Projets-COO7WDEE.css","assets/projets-DNorLnCc.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-CXxvP6oU.js","assets/purify.es-BwoZCkIS.js","assets/qr-CBbQdmGF.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-RlzqckRe.js","assets/quiz-5qMPWZVi.js","assets/Rapport-Bd0OKEHY.js","assets/RattacherUneCarte-CVs5ggaE.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-D_mdEkE5.js","assets/regler-D6lVMcdf.css","assets/regler-D9mwvtRO.js","assets/regler-la-seance-DJef-1RM.js","assets/regler-la-seance-serveur-B3KE-AWG.js","assets/regler-par-fedapay-pur-CEo-ssKG.js","assets/releve-des-avis-DsOAENIJ.js","assets/SalonFoyer-Dawme1Kd.js","assets/sante-des-moyens-S0a2Cf79.js","assets/sceau-BwOGhy9A.js","assets/secretariat-admin-CeG-cj2f.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-Do3Ppowi.js","assets/seuils-BfwtWAaW.js","assets/seuils-DeJq-K_U.css","assets/Signatures-Dbdfsk5Q.js","assets/SignerUnPdf-tnF1z_lc.js","assets/SonProchainRituel-DCr5OnjI.js","assets/SonProchainRituel-DG_BqWZr.css","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-DDdQfMG1.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-CGuxdIJ_.js","assets/systeme-BT1eBXHN.css","assets/Tableau-CDYnx76Y.js","assets/tableau-de-bord-donnees-BUORZWzL.js","assets/temps-BIPhZNbC.js","assets/Textes-DLpOzRbT.css","assets/Textes-DZXKJBtM.js","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-IZS49nh2.js","assets/tpe-BBpa4UJo.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-BCCd_5W2.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-Cs-43VPG.js","assets/TraceDuMoyen-BqsztCb0.js","assets/Tresorerie-CXA0oDsQ.js","assets/Tresorerie-DZETscyM.css","assets/trone-B2ddvUoO.js","assets/trone-CVe5vcbK.css","assets/ui-D4QA_XRh.js","assets/une-piece-un-message-DZTlrtoJ.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-BrQsOQol.js","assets/useClotureDuJour-D4mEJhDg.js","assets/vente-JgRCjpEv.css","assets/visios-Bx7ws494.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-DDEI1xU0.js","assets/_admin-CY4Bnv3G.js","assets/_contrat-Bl262aTC.js","assets/_piece-BAvB0ygz.js","assets/_reuni-Bv5exyti.js","assets/_shared-vSVX6epR.js","assets/_signature-BSY03DIN.js","assets/_ui-DArw8I-7.css","assets/_ui-mxaZQbwd.js"];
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
