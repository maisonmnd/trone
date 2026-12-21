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
const BUILD = "20261221202729";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/abonnements-BdPoFkF_.js","assets/Abonnements-DTY7p2DH.css","assets/Abonnements-Du9IYiXu.js","assets/Academie-BPKYukLZ.js","assets/Acces-CASFI1sC.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-Dn44dQDE.js","assets/AFaire-BIzqGFZ3.js","assets/afaire-CWB0MpV1.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-CxBKSNPr.js","assets/agents-donnees-D3AExfVK.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-B_ewefG0.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-DyLhac5z.js","assets/Analytics-DvZjMWLC.js","assets/App-DxlQrOSe.js","assets/Appels-C8lfwAcN.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-Dn1E96AS.js","assets/AtelierDesContenus-D2vPJZYY.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-Drfdcl8R.js","assets/Aujourdhui-DpE0VfG3.js","assets/Aujourdhui-E37vQaGk.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-Bk3fnX6q.js","assets/avant-le-fauteuil-lecture-CrTdDmf3.js","assets/AvantLeFauteuil-DiJPseFj.js","assets/avis-fiches-BToAWFCZ.js","assets/avis-google-pont-BOoz0Khz.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-PTE5Zb5m.js","assets/BadgeEssai-dSRr58_w.js","assets/BadgeSuggere-BcxGda_l.js","assets/besoins-RDtNYMrR.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-BtvjcUEO.js","assets/bilan-B-bfPYR0.css","assets/bilan-CTlNajo4.js","assets/BilanMensuel-CrRQB61t.js","assets/Branches-C2476hm4.js","assets/bridges-CdVzeUWJ.js","assets/browser-BzBbrBKd.js","assets/cagnotte-D03qO63Y.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-C5r00ZEN.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-BHL5FG_y.js","assets/caisse-fluide-pur-Byh2l3qY.js","assets/Caisse-WWXY4yhK.js","assets/Caisses-DSrCNGl2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-DYAnkeNP.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-m8fTx2BE.js","assets/Carnet-BmHR_pYP.js","assets/carte-B5wzXlH2.js","assets/carte-j3mrFVrn.css","assets/CarteModal-D3k9YMWS.js","assets/CartesCadeaux-Dbni8JWl.js","assets/Catalogue-DuNTVfAh.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-B79LUpDR.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-itJLNFQk.js","assets/Cercle-Bfsusbfs.js","assets/certificat-C8Z_aV6i.css","assets/certificat-DWNAt6gj.js","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-DjOIFWY1.js","assets/ChiffreDesPrestations-CeJ2F4ln.js","assets/Classement-DVaB9uYw.js","assets/classement-pur-DgNYRo7t.js","assets/classement-SDiH355G.js","assets/classement-T9x-HPwd.css","assets/client-krOjAZod.js","assets/cloture-du-jour-DpiGRrZX.js","assets/ClotureDuTiroir-BlwFpskr.js","assets/Coffre-CLvxrJQ4.js","assets/collecte-mtn-J4CTr8qX.js","assets/components-CBy1rgGH.js","assets/compte-courant-ByzulCEN.js","assets/compte-Dl3HLEDN.js","assets/CompteCourant-C6_Y2IIJ.js","assets/Comptes-CzSmGwXO.js","assets/compteur-des-remises-pur-BF3Y2t4K.js","assets/Comptoir-OIdfFhK4.js","assets/consultation-Dq1Huarl.js","assets/consultation-DyMtnRqI.css","assets/Consultations-Cqn5jZop.js","assets/ConsultationsVisios-CWwvUfpu.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-CdwEQkOG.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-x6HqYniD.js","assets/Conversations-BaTiWLuH.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-BTCL8fNl.js","assets/currency-Cd0clE4P.js","assets/Customers-DKFBTsIm.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-CLyd-gU7.js","assets/dates-CR6h5xm3.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-DhhV6qL8.js","assets/Demandes-CgOSzwvv.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-CSkzHj-i.js","assets/Depenses-Dd1Hqtm4.js","assets/depenses-saisie--HdpY1JM.js","assets/devis-7UTOxtO1.css","assets/devis-DYC0NdOD.js","assets/devis-remis-KA4R1dA_.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-CRPNYIUl.js","assets/diagnostic-locks-Xr87K-2x.js","assets/diagnostics-au-trone-CpViqAFm.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Dictee-_b0LI4M4.js","assets/Discussions-B5js_7ag.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-Cl_GtOtp.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-DFnGSHes.js","assets/Encaissements-JHrUGilj.js","assets/EnDirect-CqcNa-49.js","assets/enfants-CD0FGJCz.js","assets/Engagements-BJ6JS9kR.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-7zOMk9_L.js","assets/engagements-du-mois-Cs2yEFLU.js","assets/EntreDeuxSeances-BCcjwGWc.js","assets/envoi-de-la-piece-d82VRYvy.js","assets/Equilibre-BKiM7f6p.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-CKA41M0P.js","assets/es-BSj_no68.js","assets/EtoileDeLAvent-C9olKz7I.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-8NlU6ejf.js","assets/facture-tuNKfk8c.js","assets/Factures-DEVFqAV2.js","assets/FenetreDeLAgent-BSL3Jn6i.js","assets/FenetreDesCivilites-CQEZdzzW.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-D3L38IE3.js","assets/Fil-BpnbyynU.js","assets/finances-C8x7Mn4-.css","assets/fon-DGl1iTdN.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-DdED2qIr.js","assets/Fournisseurs-sUqY5iWY.js","assets/foyer-DpqC-xsa.js","assets/gamme-payee-DcFUY-Zu.js","assets/Gerard-Bjz299Oi.js","assets/gerard-donnees-Efwvwb3M.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-BioYxzgC.js","assets/gestes-du-dossier-Cho0NRxh.js","assets/GestesDuRendezVous-Yv5Hj7P6.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-nhd6FvmG.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-BhImIfa8.js","assets/ia-centre-D97vsa5U.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-B4aWrdSg.js","assets/index.es-dznk6Sbv.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal--Q8-zEmP.js","assets/jspdf.es.min-BOeWiFl-.js","assets/JustePrix-_FzviC7_.js","assets/kkiapay-DEK2e9CE.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-hmK6seZo.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-Bm6P-Jz4.js","assets/Laboratoire-Buk432al.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-DcAlKO8e.js","assets/LaJournee-D5zuU79t.js","assets/LaJournee-J2vOXOlf.css","assets/LaMargeReelle-DBnZ8VhT.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-kAnMg-9V.js","assets/le-paiement-pur-1mD_7OF2.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-Baa7R96P.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-CIdKQVLX.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-DYwcbNTT.js","assets/les-paiements-BgyH2UqQ.js","assets/LesPaiements-BXvmSxA_.js","assets/LesPaiements-C9cEZlne.css","assets/LesRegles-Bp6n5IE3.js","assets/LettresAuDossier-C75nW3U2.js","assets/Marketing-DE14cnl-.js","assets/MarketingBranche-DMZtRL5S.js","assets/Marque-U0gxnfTp.js","assets/MesPourboires-Bb_1k7-M.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-KS19KFR1.js","assets/MesTaches-CBfZu-QG.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-DEX_Rke7.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-CnegL25k.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-BpU_2wNv.js","assets/objectifs-W_9MlUEY.js","assets/Occupation-DN4LWQ5V.css","assets/Occupation-VnfH7KR4.js","assets/opale-CuFAhPqy.js","assets/opale-plafond-pur-uZH4Oloq.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-BUj6pYpg.js","assets/PaieParMtn-B38-MqNk.js","assets/paliers-DRQrrbic.js","assets/pannes-des-moyens-VhxCgkcF.js","assets/Parametres-SRzrQO68.js","assets/parcours-woSMh2jp.js","assets/Parrainages-B_H7oFRU.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-CQaPsIOo.js","assets/pdf-BW3xd8O3.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-Dw-_vw5o.js","assets/Personnel-C7RRTch8.js","assets/photo-CDNphdAq.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-6G1saxzU.js","assets/Pourboires-C7igp1kn.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-HbcVF2_u.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-CuZuANWD.js","assets/Prets-CTGscj08.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-Bi6LATeu.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/previsions-pur-Bw5F1JBl.js","assets/Previsions-tHgyPQCq.js","assets/primes-de-seuil-pur-DIMj14lH.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-BO6KbxEV.js","assets/projets-8bnAopyY.js","assets/Projets-COO7WDEE.css","assets/Projets-CQT02VlL.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-lZClnLiL.js","assets/purify.es-BwoZCkIS.js","assets/qr-D7az80Y0.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-BmSc2khv.js","assets/quiz-5qMPWZVi.js","assets/Rapport-3TLyHaM7.js","assets/RattacherUneCarte-C9rjonqv.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-GT0gt15P.js","assets/regler-Bbl1TAk9.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-DVpeKNun.js","assets/regler-la-seance-serveur-ChScWbnA.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-CX9NsHxK.js","assets/rubis-effets-pur-BDdFWNzP.js","assets/SalonFoyer-Bngo_MCc.js","assets/sante-des-moyens-B0v3GYN6.js","assets/sceau-BLC-2nP3.js","assets/secretariat-admin-DNfuupQC.js","assets/Secretariat-CQIiYvD-.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-D8EhH2IJ.js","assets/seuils-DeJq-K_U.css","assets/Signatures-CHe8JY3r.js","assets/SignerUnPdf-B-fuszws.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProchainRituel-DitDexjU.js","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-DxtPPvhu.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-Cq_yrEml.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-DiU2Byfs.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-oA4zfJlH.js","assets/Tableau-DX0elat-.js","assets/temps-mW8E9_Af.js","assets/Textes-DFsMBCMb.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-gh-lycG9.js","assets/tpe-B8EB0hgh.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-B5qa6xxS.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-D8LVsZB-.js","assets/TraceDuMoyen-BiLyeFE2.js","assets/Tresorerie-CINs1Bj3.js","assets/Tresorerie-DZETscyM.css","assets/trone-BsxYW3Ra.css","assets/trone-DSlRDGov.js","assets/ui-DTUhBlPl.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-Br8_gE9-.js","assets/useClotureDuJour-BPb9yp4e.js","assets/vente-B273bM6r.css","assets/visios-B1DStzDw.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-DYIM5-4A.js","assets/_admin-CZ5IvRf7.js","assets/_contrat-YUW6yBL5.js","assets/_piece-CrnmByQC.js","assets/_reuni-BdKfHrnR.js","assets/_shared-d-GF7wmw.js","assets/_signature-CbF4uoYJ.js","assets/_ui-DArw8I-7.css","assets/_ui-kZsv0y_X.js"];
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
