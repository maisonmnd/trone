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
const BUILD = "20261219062833";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/abonnements--3qRaB-a.js","assets/Abonnements-BscV6KMC.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-C64be15Z.js","assets/Acces-DVhC-vpD.js","assets/accord-des-nouvelles-pur-D8dIOHVS.js","assets/adresse-de-la-caisse-pur-BAxMtwco.js","assets/afaire-BdhI8-mx.js","assets/AFaire-ClP2uLgo.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-D7A5XBpK.js","assets/agents-donnees-f9tUhbHM.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-CQ4vAaA9.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-DwfHiifz.js","assets/Analytics-C96JqIc-.js","assets/App-ElMTN9Tq.js","assets/Appels-BisDm-7e.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-DvBo7DgO.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-Jln7xU0V.js","assets/Audience-1a818Ffa.js","assets/Aujourdhui-Bl_mnwe8.js","assets/Aujourdhui-CRREYR5W.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-CZebZMYE.js","assets/avant-le-fauteuil-lecture-DcAUI6ao.js","assets/AvantLeFauteuil-C0a9gSES.js","assets/avis-fiches-DqqUbLyX.js","assets/avis-google-pont-DkhVpBgl.js","assets/AvisGoogle-CTKfONly.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-CNPjJvRy.js","assets/BadgeSuggere-BtUwRlev.js","assets/besoins-C86MUYHW.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-D2rxkxLN.js","assets/bilan-B-bfPYR0.css","assets/bilan-DBvaCiaS.js","assets/BilanMensuel-Du2rMBV0.js","assets/Branches-Bc_KX9HM.js","assets/bridges-Bu8BXV1x.js","assets/browser-BzBbrBKd.js","assets/cagnotte-B9bXetJN.js","assets/Caisse-BmaS815d.css","assets/Caisse-DdF71jJJ.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-D-mtvv5f.js","assets/caisse-du-soir-CYVlWMHt.js","assets/caisse-fluide-pur-BESADbyW.js","assets/Caisses-B4_DaZsR.js","assets/Calendrier-B90Mpqmd.js","assets/Calendrier-BiJY9Wdf.css","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-DzoE75fC.js","assets/Carnet-BgZvekCS.js","assets/carte-BP8Pyvtp.js","assets/carte-_W_-xBPj.css","assets/CarteModal-CvkNQWS3.js","assets/CartesCadeaux-C8xhxM5F.js","assets/Catalogue-DBLLNCZ7.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-D9FaZ1Mq.js","assets/ce-que-savait-la-fenetre-pur-vvqGP8br.js","assets/CentreDeCommande-Cdfnsxj5.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-C2idMHGs.js","assets/certificat-GwqRc-2u.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-BRybb31w.js","assets/ChiffreDesPrestations-Bqih6DHC.js","assets/Classement-BdNO1BJ2.js","assets/classement-D-QsNE2N.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-kOuJxrxE.js","assets/cloture-du-jour-cGV8fbJU.js","assets/ClotureDuTiroir-D5wC_zCw.js","assets/Coffre-BpYAmlok.js","assets/collecte-mtn-pOr1WrWQ.js","assets/components-DY-Sypv9.js","assets/compte-CAHHq-U7.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-qSOheD8_.js","assets/Comptes-CevcxXU8.js","assets/compteur-des-remises-pur-z8c6dwfG.js","assets/Comptoir-Bx9xVfV_.js","assets/consultation-CLoHBeMG.js","assets/consultation-CRW6QcWf.css","assets/Consultations-C_X4kupG.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-DLU7HkFq.js","assets/consultNotes-DCMGrNP_.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-C3PKCLbn.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-DjZ7biE6.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-Bdw5h_Og.js","assets/currency-Cd0clE4P.js","assets/Customers-BKwvLWsO.js","assets/Dashboard-BJlNUsEj.js","assets/Dashboard-BTJPE8sY.css","assets/dates-Fug3cK_5.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-BFKaHzly.js","assets/Demandes-CtQ2-09g.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-Cv-o-CE2.js","assets/Depenses-Dp59-9Sm.js","assets/depenses-saisie-BAfYDw-H.js","assets/devis-7UTOxtO1.css","assets/devis-CXYNGPgq.js","assets/devis-remis-C0ndDWY9.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-D1relLg_.js","assets/diagnostic-locks-CpPDKseA.js","assets/diagnostics-au-trone-xU3ZNSBi.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-Dz9Xr1c5.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-D9d4xmPf.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-ovZjYp2i.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-D36q6xx0.js","assets/Encaissements-BwCdbhoK.js","assets/EnDirect-BlPLCuZB.js","assets/enfants-DnUueCwG.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-D6sCKzqD.js","assets/Engagements-DaRr0UAe.js","assets/engagements-du-mois-D592bY_U.js","assets/EntreDeuxSeances-D0_N-LBh.js","assets/envoi-de-la-piece-CAYkcNDs.js","assets/Equilibre-BNOzmDtn.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-C6dhu5vh.js","assets/es-Bl4Sk6Pe.js","assets/EtoileDeLAvent-C-eMDCn1.js","assets/etoiles-pur-D8W59OJs.js","assets/Evaluation-CDF_CLSt.js","assets/facture-BU_jOz4j.js","assets/Factures-CTLGmhJF.js","assets/FenetreDeLAgent-D5hhThQT.js","assets/FenetreDesCivilites-CKUaYZGW.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-CvlL8flP.js","assets/Fil-Dk5K-LNC.js","assets/finances-C8x7Mn4-.css","assets/fon-lF5OJ8YC.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-D87TIG63.js","assets/Fournisseurs-DUjU8KGI.js","assets/foyer-FrX_B3Me.js","assets/gamme-payee-D2qMRem9.js","assets/gerard-donnees-CFl3eGzc.js","assets/Gerard-JFf4T7P8.css","assets/Gerard-sjh0_IIQ.js","assets/gestes-conversation-lLrzcRpH.js","assets/gestes-du-dossier-Dbug9RBp.js","assets/GestesDuRendezVous-DOljRnvF.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-X1-_AOlW.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-D8J7SLdH.js","assets/ia-centre-BkYhe778.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-DCUQlW5w.js","assets/index.es-CLoPoGM4.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-BQXHCUeo.js","assets/jspdf.es.min-B0lbBY2P.js","assets/JustePrix-CD9fOAIL.js","assets/kkiapay-Bf2dyLqX.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-BTjbJfoO.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-CohHiyMu.js","assets/Laboratoire-B28VGYBH.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-CJkNDJPG.js","assets/LaJournee-i-aRran0.js","assets/LaJournee-J2vOXOlf.css","assets/LaMargeReelle-DEYB7PLB.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-BegGsM4x.js","assets/le-paiement-pur-DrP5gQ40.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-DKXd7Y6w.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-5TZvD_8k.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-JiToOCpv.js","assets/les-paiements-DXTcBhWS.js","assets/LesPaiements-Bb1aSS0M.js","assets/LesPaiements-C9cEZlne.css","assets/LesRegles-DvjaDvhJ.js","assets/LettresAuDossier-D-WztEmI.js","assets/Marketing-CHXjuGtF.js","assets/MarketingBranche-Jt-2cePs.js","assets/Marque-CgLdZme8.js","assets/MesPourboires-C93ITWhK.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-D0Ggq9bN.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-DbHk4UNU.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-Bsit-4k5.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-CZVnbtQa.js","assets/objectifs-cUuZrlY4.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-9rM8-IfK.js","assets/Occupation-BTTVBd89.js","assets/Occupation-DN4LWQ5V.css","assets/opale-DIJGZpO-.js","assets/opale-plafond-pur-DWkEumnf.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-DwtPOrlh.js","assets/PaieParMtn-BoJaqDLC.js","assets/paliers-C-ePvGP4.js","assets/pannes-des-moyens-BQTJkR7M.js","assets/Parametres-DzkDo5Io.js","assets/parcours-CpwKXNYS.js","assets/Parrainages-B7Fz7CTV.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-6cyt4ZZV.js","assets/pdf-VJcNm7C7.js","assets/pdf-xy7QA2QX.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-C8cjWCmu.js","assets/Personnel-1pGD2WXL.js","assets/photo-D360AzQQ.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-DRu7GziC.js","assets/Pourboires-Cr-HeeeJ.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-iVaRV2XM.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-I9Ns34d6.js","assets/Prets-O4z20ALF.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-D4OpdjBQ.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-Bi76ihsS.js","assets/previsions-pur-DsHZQx-P.js","assets/primes-de-seuil-pur-Cw2yUzwc.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-Cqb_9Qb8.js","assets/projets-B8K5GAty.js","assets/Projets-COO7WDEE.css","assets/Projets-DSPJcurj.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-Bo684Z_3.js","assets/purify.es-BwoZCkIS.js","assets/qr-DACsCtAj.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-DaPS9ShZ.js","assets/quiz-5qMPWZVi.js","assets/Rapport-BxksYnDw.js","assets/RattacherUneCarte-DpBzU55v.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-D7oI2vkT.js","assets/regler-D6lVMcdf.css","assets/regler-Dm8qco15.js","assets/regler-la-seance-DcwL_IaJ.js","assets/regler-la-seance-serveur-ChScWbnA.js","assets/regler-par-fedapay-pur-DEj1boO7.js","assets/releve-des-avis-gaiz3Ps7.js","assets/rubis-effets-pur-BczD-TeN.js","assets/SalonFoyer-DmesppWv.js","assets/sante-des-moyens-BqcAAYXn.js","assets/sceau-CXlwqasK.js","assets/secretariat-admin-Cup1OJmj.js","assets/Secretariat-B5_89Wur.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-D3fErKoU.js","assets/seuils-DeJq-K_U.css","assets/Signatures-AgaO5OLj.js","assets/SignerUnPdf-CzXy1j4T.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProchainRituel-U9qe9_F7.js","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-BOPjd-cL.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-CVkKveRL.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-DlqNoOAt.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-D7jIblrn.js","assets/Tableau-lMeEzf7o.js","assets/temps-HO_RwQw-.js","assets/Textes-DLpOzRbT.css","assets/Textes-L8V_igu4.js","assets/tiroirs-BlMy2KIx.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-DsqF9hEH.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-DU9-f8-q.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-C844U7Lk.js","assets/TraceDuMoyen-DDI2cyrZ.js","assets/Tresorerie-BVNexFqM.js","assets/Tresorerie-DZETscyM.css","assets/trone-Btdszdwy.js","assets/trone-Ctvb5uLx.css","assets/ui-BUW1GID3.js","assets/une-piece-un-message-Cyeagzsp.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-k9FPQ3CZ.js","assets/useClotureDuJour-Dj2kXHgI.js","assets/vente-DcJGt0MS.css","assets/visios-C9x57Ex2.js","assets/Vitrine-4vzrRA0H.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-3nyBPLC7.js","assets/_contrat-DgJChvsG.js","assets/_piece-BG1gvo6j.js","assets/_reuni-Z7OrvQx-.js","assets/_shared-DMFk1Vc5.js","assets/_signature-Sk-XZiVD.js","assets/_ui-D3pNDXye.js","assets/_ui-DArw8I-7.css"];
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
