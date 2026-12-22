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
const BUILD = "20261222010505";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/abonnements-CcpCe1bd.js","assets/Abonnements-DhVMfQv5.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-CcPJp6y7.js","assets/Acces-DlpScUmQ.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/afaire-CnzCIKeM.js","assets/AFaire-DOkJBh5m.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-D987O3pv.js","assets/agents-donnees-BJxosvdm.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-BjxpkG33.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-BGrAFzZW.js","assets/Analytics-Ce7z2qLq.js","assets/App-DrFoYMpT.js","assets/Appels-DGuE7w17.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-CPbUjhO2.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-D3TxAyon.js","assets/Audience-C16ce4H3.js","assets/Aujourdhui-CujKBR3Y.js","assets/Aujourdhui-DiOUBZ5p.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-BMZr-sRN.js","assets/avant-le-fauteuil-lecture-DLycdrk9.js","assets/AvantLeFauteuil-CKfMcPhp.js","assets/avis-fiches-CVqdyyAd.js","assets/avis-google-pont-CwvCm_ct.js","assets/AvisGoogle-BbVDoMZw.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-BMjO6fZ2.js","assets/BadgeSuggere-CXwTkfyF.js","assets/besoins-dQ00XMBm.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-DL9d8sFp.js","assets/bilan-B-bfPYR0.css","assets/bilan-DFnxCLiB.js","assets/BilanMensuel-Ceng6WN6.js","assets/Branches-c47KxJRA.js","assets/bridges-SgabrWFV.js","assets/browser-BzBbrBKd.js","assets/cagnotte-Bzkc9DCG.js","assets/Caisse-bkLl0mSA.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-FCppchCr.js","assets/caisse-du-soir-Do5wg85G.js","assets/caisse-fluide-pur-BbRlqdOZ.js","assets/Caisses-CsIMz55f.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-Dtj1iNMN.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-fiCZfzxU.js","assets/Carnet-CXO-sCY3.js","assets/carte-DXlfDwWV.js","assets/carte-j3mrFVrn.css","assets/CarteModal-CNecPXu1.js","assets/CartesCadeaux-CdXAxyD_.js","assets/catalogue-pur-iba9InCO.js","assets/Catalogue-R7_8AiZU.js","assets/ce-qu-elle-prend-pur-B3F-YcJp.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-BAXXuhqb.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-BjQNP92X.js","assets/certificat-C8Z_aV6i.css","assets/certificat-DaifUlfC.js","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-DOGqydmY.js","assets/ChiffreDesPrestations-CIQYUvyI.js","assets/Classement-7TlIj-Pv.js","assets/classement-BPT1g-RP.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-BRNJjvVm.js","assets/cloture-du-jour-C_edgiIy.js","assets/ClotureDuTiroir-CpX4YuFV.js","assets/Coffre-yFw7BZRh.js","assets/collecte-mtn-BnerxV38.js","assets/components-J6beG1r5.js","assets/compte-CHMW-bTz.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-DEwRuz77.js","assets/Comptes-BH9fX1AG.js","assets/compteur-des-remises-pur-BPTF1wZa.js","assets/Comptoir-C-VbcFMV.js","assets/consultation-DyMtnRqI.css","assets/consultation-XTLhvb26.js","assets/Consultations-CRlFdHHD.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-NCWo_46J.js","assets/consultNotes-CliL0aHN.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-4VZnFcx8.js","assets/Conversations-Ch8tYdF1.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-CjVUR47h.js","assets/currency-Cd0clE4P.js","assets/Customers-DugTH5jV.js","assets/Dashboard-BkdGUsq6.js","assets/Dashboard-BTJPE8sY.css","assets/dates-CzEST4c9.js","assets/DemanderAPerle-B9wgsN1z.js","assets/DemanderAPerle-BD5NgCRN.css","assets/Demandes-o5qrZiLu.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-D5jej7kH.js","assets/Depenses-Cvjf2OIw.js","assets/depenses-saisie-BviQMFWr.js","assets/devis-7UTOxtO1.css","assets/devis-CeCmPdiY.js","assets/devis-remis-CowhaLzZ.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-CzSBJ1c5.js","assets/diagnostic-locks-D9jewE89.js","assets/diagnostics-au-trone-Cz1ExFJ7.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-DaL7_wJz.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-CuL_1Q6b.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-eX-WpKpa.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-QX883smq.js","assets/Encaissements-d8mjS7un.js","assets/EnDirect-DpUdYTde.js","assets/enfants-Ce3aa-jJ.js","assets/Engagements-b2n5-n6k.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-CDBMs98B.js","assets/engagements-du-mois-BNa7NH_N.js","assets/EntreDeuxSeances-tP3Ns7pM.js","assets/envoi-de-la-piece-DGNhg2L8.js","assets/Equilibre-BQHy45vI.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-DGGdfeOZ.js","assets/es-4fXu6-pK.js","assets/EtoileDeLAvent-BIKUv6ZJ.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-Wio9T1SE.js","assets/facture-w2Q0iSwN.js","assets/Factures-CiWq1KVE.js","assets/FenetreDeLAgent-C7FK9eKg.js","assets/FenetreDesCivilites-BSUcr_fa.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-CYYlYNqb.js","assets/Fil-D9UB5FdI.js","assets/finances-C8x7Mn4-.css","assets/fon-8iqbo220.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-B8GxqgTd.js","assets/Fournisseurs-Cq35UQPO.js","assets/foyer-ZnN0MSdf.js","assets/gamme-payee-kSg47Qrm.js","assets/gerard-donnees-DdKNeH2_.js","assets/Gerard-DWDLVSXO.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-C0l4RZmq.js","assets/gestes-du-dossier-kpwikN95.js","assets/GestesDuRendezVous-B6SchtTk.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-DwHtXMlx.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-DDJbj7Sf.js","assets/ia-centre-Dq7vS0mx.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-DegyE5B2.js","assets/index.es-DQhCrN-v.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-DC-gYGuu.js","assets/jspdf.es.min-D47cjy5S.js","assets/JustePrix-DDwFhI2g.js","assets/kkiapay-BAvwdKI5.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-WDXthAWJ.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-DsUseAHS.js","assets/Laboratoire-CzxHft9_.js","assets/LaConsultation-bmKfy9LP.js","assets/LaConsultation-BT8xleRw.css","assets/LaJournee-04B05c-M.js","assets/LaJournee-J2vOXOlf.css","assets/LaMargeReelle-5fXY7Cdq.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-DZ9P8CkG.js","assets/le-paiement-pur-BKMZzdAI.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-DXqBYbjX.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-CuhhpBL1.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-z-7qa90H.js","assets/les-paiements-DC9jcSkq.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-FnvBTWMd.js","assets/LesRegles-l222CdV7.js","assets/LettresAuDossier-D3WXJU-w.js","assets/Marketing-CXasCObw.js","assets/MarketingBranche-ksgJRwGX.js","assets/Marque-DemLiPx-.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-CEUXmKMl.js","assets/message-du-foyer-pur-v4dlEg_l.js","assets/MesTaches-C3nzPVBs.js","assets/MesTaches-Cc4XUDf6.css","assets/MonMois-BLe9pkni.css","assets/MonMois-CvPhUMHr.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DjxMls94.js","assets/objectifs-CdwHkNQ_.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-CkdBNj3c.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-igLZIrVb.js","assets/opale-B6heuFsC.js","assets/opale-plafond-pur-rMu-Vepf.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-DCDhDZEB.js","assets/PaieParMtn-BcUMuPOM.js","assets/paliers-W9mHarl_.js","assets/pannes-des-moyens-Rc6kCO2y.js","assets/Parametres-BFuOqOCI.js","assets/parcours-CgmllAB6.js","assets/Parrainages-DpVLZESJ.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-DoYtwe7d.js","assets/pdf-BL6edNGQ.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-DGyWbnuI.js","assets/Personnel-Cy3o2mxY.js","assets/photo-CbTG33i5.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-iTgyGcoJ.js","assets/Pourboires-D7DWm09p.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-D3Kb42k4.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-BU7eRALJ.js","assets/Prets-4eMD1yML.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-BWyhm8_d.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-D3yz94Zp.js","assets/previsions-pur-Bi35LqNz.js","assets/primes-de-seuil-pur-ByEqZaCC.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-BZCjOtcS.js","assets/projets-2rUY-19q.js","assets/Projets-COO7WDEE.css","assets/Projets-jCe_Rl0V.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-B-MUpjAA.js","assets/purify.es-BwoZCkIS.js","assets/qr-BoaYwtYx.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-_-LpGo59.js","assets/quiz-5qMPWZVi.js","assets/Rapport-CK8ecvAi.js","assets/RattacherUneCarte-D24OLP_Y.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-0i_Ij2-3.js","assets/regler-D6lVMcdf.css","assets/regler-DGvjOQx8.js","assets/regler-la-seance-lte24LzD.js","assets/regler-la-seance-serveur-ChScWbnA.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-B5ZOrnI1.js","assets/Repas-Dk0S4It4.js","assets/rubis-effets-pur-BJ5EmM1z.js","assets/SalonFoyer-C5lZtAH8.js","assets/sante-des-moyens-DHIVMzrE.js","assets/sceau-Ch-5-kz0.js","assets/secretariat-admin-DGumk9cp.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-Dh6Z-R2n.js","assets/seuils-DeJq-K_U.css","assets/seuils-jM3Slkfz.js","assets/Signatures-C75RN8s_.js","assets/SignerUnPdf-CNcoMHj8.js","assets/SonProchainRituel-D09jHDB9.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProgramme-5yDla-rm.js","assets/SonProgramme-BjVt4RRB.css","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-C7kgEBUw.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-q60lLF_D.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-0O_CW2ZR.js","assets/Tableau-DVsgv9jz.js","assets/temps-MA8IBNWx.js","assets/Textes-BnH1B2Cp.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-BN9khc8x.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-DBtSkfOq.js","assets/tpe-de-poche-DN-W8ZuL.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-DDnM0tJD.js","assets/TraceDuMoyen-BUAeHXvv.js","assets/Tresorerie-D1d0RB_F.js","assets/Tresorerie-DZETscyM.css","assets/trone-DDxyq_2k.css","assets/trone-DX0dOcLj.js","assets/ui-D-4U5HrX.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-MQjB15o6.js","assets/useClotureDuJour-BZckHLdK.js","assets/vente-B273bM6r.css","assets/visios-BV3LVuzH.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-XPgqqbvC.js","assets/_admin-Cvn9xkfS.js","assets/_contrat-B6iq2LoJ.js","assets/_piece-CEoG0kNs.js","assets/_reuni-9XCMNpk9.js","assets/_shared-1f0mxXUr.js","assets/_signature-BBtS25vn.js","assets/_ui-B3n127FM.js","assets/_ui-DArw8I-7.css"];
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
