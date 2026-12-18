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
const BUILD = "20261218190324";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/Abonnements-BA4NX4Gk.js","assets/abonnements-ChgxP5rv.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-DnTwpaYR.js","assets/Acces-DSJDdhMx.js","assets/accord-des-nouvelles-pur-BC9-qh0A.js","assets/adresse-de-la-caisse-pur-DwGNV_OA.js","assets/AFaire-BMEfSfji.js","assets/afaire-CG9VgB9t.js","assets/agenda-pur-agrUOwFv.js","assets/agents-donnees-DcnfEo-t.js","assets/Agents-gUN1bT3T.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-DhWzfLKU.js","assets/AlbumDeLaTete-B5lVn6o2.js","assets/Analytics-LgxpBO7c.js","assets/App-Dl76K9mi.js","assets/Appels-TnSwhGYt.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-DKbLfWY-.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-DaKqnt6Z.js","assets/Audience-DLlDJUKZ.js","assets/Aujourdhui-D9mYYBqh.js","assets/Aujourdhui-hDgMRlk9.css","assets/Aujourdhui-kRizPJC7.js","assets/auth-Dhhw0kbZ.js","assets/avant-le-fauteuil-lecture-Bo1Q7Kdn.js","assets/AvantLeFauteuil-DjGOLaAT.js","assets/avis-fiches-WDmy2ZoR.js","assets/avis-google-pont-OFhcTyjt.js","assets/AvisGoogle-BjMctsEQ.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-DhC1gPm9.js","assets/BadgeSuggere-_W6cAAQf.js","assets/besoins-3fAoqTJ0.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-DL9oyIEZ.js","assets/bilan-B-bfPYR0.css","assets/bilan-D-Y6VPmY.js","assets/BilanMensuel-B8sH_LHD.js","assets/Branches-DOpbS3nu.js","assets/bridges-DnGwGH25.js","assets/browser-BzBbrBKd.js","assets/cagnotte-BapuCaEg.js","assets/Caisse-BmaS815d.css","assets/Caisse-C8Ch1Anh.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DR-WiLmF.js","assets/caisse-du-soir-Dt2SJe5l.js","assets/caisse-fluide-pur-DQ-intil.js","assets/Caisses-BmY87ClP.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-CBBEm5U4.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-yYKhdnan.js","assets/Carnet-BdwMqWyI.js","assets/carte-CoiEebB6.js","assets/carte-_W_-xBPj.css","assets/CarteModal-Cp67ejyU.js","assets/CartesCadeaux-CYPGPF4X.js","assets/Catalogue-C0JHFosG.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-BioKgiY0.js","assets/ce-que-savait-la-fenetre-pur-D_zdHeJy.js","assets/CentreDeCommande-BL8PE5Ur.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-Dd4JNYli.js","assets/certificat-D2mtd5LK.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-CUO3wRZE.js","assets/ChiffreDesPrestations-ClfA-Wsj.js","assets/Classement-BtSLbD_9.js","assets/classement-CwP7vMQH.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-Db9nIs1b.js","assets/cloture-du-jour-Cc8jDM6m.js","assets/ClotureDuTiroir-Cg3QmRby.js","assets/Coffre-BiifH9cz.js","assets/collecte-mtn-BsxUVsvd.js","assets/components-CQ_6KTny.js","assets/compte-BOJfFN2U.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-CQV2_mXF.js","assets/Comptes-DZiIhE6w.js","assets/compteur-des-remises-pur-CYP0m-Bk.js","assets/Comptoir-DR1bxsQU.js","assets/consultation-CRW6QcWf.css","assets/consultation-tYefaH4z.js","assets/Consultations-fJkLTHkM.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-DoXLmZYj.js","assets/consultNotes-DCyzmaVi.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-BBNtgrOa.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-Ph2BFRq9.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-B2q_14ws.js","assets/currency-Cd0clE4P.js","assets/Customers-BuHuf-E7.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-Up4nar5Y.js","assets/dates-CQfVmsbN.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-rPGMTkPI.js","assets/Demandes-CJBE2Km7.js","assets/DepenseEnUnePhrase-BCOeowV8.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/Depenses-Dg-XoWGg.js","assets/depenses-saisie-BT2PodpO.js","assets/devis-7UTOxtO1.css","assets/devis-DwKqBACB.js","assets/devis-remis-C1HjjeEv.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-CQVbgf5U.js","assets/diagnostic-locks-DIPmfIX8.js","assets/diagnostics-au-trone-CDVG-i9W.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Dictee-RuecEaAi.js","assets/Discussions-MnR7vAoZ.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-ByCRNFFK.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-CB4S1zD6.js","assets/Encaissements-jmJoeL-g.js","assets/EnDirect-B55qGmU_.js","assets/enfants-BhofYgEe.js","assets/Engagements-Cj5S9MhG.css","assets/Engagements-CM_2tAfO.js","assets/engagements-coffre-eCHAgF9Z.js","assets/engagements-du-mois-DRMZ46l3.js","assets/EntreDeuxSeances-DFF9x2fP.js","assets/envoi-de-la-piece-rUFFBsQt.js","assets/Equilibre-ChY07pUo.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-BFx77kyZ.js","assets/es-3zY30-xg.js","assets/EtoileDeLAvent-Bk5HSscc.js","assets/etoiles-pur-D8W59OJs.js","assets/Evaluation-BR-Ea_oT.js","assets/facture-DqrybJfU.js","assets/Factures-DRLJAo7H.js","assets/FenetreDeLAgent-B9iTXGV7.js","assets/FenetreDesCivilites-C48MVZ8w.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-XozCdFFE.js","assets/Fil-DO1-sNaG.js","assets/finances-C8x7Mn4-.css","assets/fon-DB8FO27k.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-BUyqvmV3.js","assets/Fournisseurs-TXo1wdmp.js","assets/foyer-C9AcU1ZW.js","assets/gamme-payee-DRnEn2Kk.js","assets/Gerard-Dapwauuj.js","assets/gerard-donnees-ZiyYGwe2.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-C9xxiRWV.js","assets/gestes-du-dossier-BSdw8l-t.js","assets/GestesDuRendezVous-B5KXpjOe.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-D_AzXJGP.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-CYelk0jl.js","assets/ia-centre-8KltKqog.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite--L4FcM9O.js","assets/index.es-DNVKePGJ.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-P3zRD3Vc.js","assets/jspdf.es.min-BCs8ieK6.js","assets/JustePrix-DYs-v-EJ.js","assets/kkiapay-5nDI8jHP.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-B-29NaGb.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-BYLi00Aa.js","assets/Laboratoire-C5Kg7bo6.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-CuOND9jq.js","assets/LaJournee-B_7jMu0D.js","assets/LaJournee-J2vOXOlf.css","assets/LaMargeReelle-A9lYoECo.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-p4ZRQVum.js","assets/le-paiement-pur-BIu6aHV2.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-D88ILk7F.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-CVyHnZsi.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-BvYBBJwn.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-CMtByOsH.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-Dg4ESYdk.js","assets/LesRegles-3rOOscbL.js","assets/LettresAuDossier-D_fcT-BG.js","assets/Marketing-6MBBaBZj.js","assets/MarketingBranche-C6Hmq-00.js","assets/Marque-Dvq7Gx9O.js","assets/MesPourboires-BHabPXFm.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-Bt8riYZU.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-DUBnfhns.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-DkrTroFF.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-JhobUkKY.js","assets/objectifs-CmGEhGFn.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-BrnCgzFE.js","assets/Occupation-CcLXRBdj.js","assets/Occupation-DN4LWQ5V.css","assets/opale-C-62eJU2.js","assets/opale-plafond-pur-CiWZNlzd.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-W6bdTJ8T.js","assets/PaieParMtn-ndLyzLQi.js","assets/paliers-CzTdsk7D.js","assets/pannes-des-moyens-ljBdlEUQ.js","assets/Parametres-C2Z022Rf.js","assets/parcours-BtZXJvk7.js","assets/Parrainages-DXMtCQQ3.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-Bg2K3-6w.js","assets/pdf-cMuxKsbi.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-BMA_Yrgl.js","assets/Personnel-lkej9cFo.js","assets/photo-BLCQICFU.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-CZM4aq_5.js","assets/Pourboires-CyOaC8Kx.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-CQ5Gzdtt.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-DAc0fW3O.js","assets/Prets-BLfnM5Ik.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-CO5wMQuu.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/previsions-pur-BT7QosL9.js","assets/Previsions-sQrIJWDu.js","assets/primes-de-seuil-pur-CNCJC3ty.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-BkX_oImc.js","assets/Projets-COO7WDEE.css","assets/Projets-cUfgtr2i.js","assets/projets-GqY3J-SF.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-C9V5WdOF.js","assets/purify.es-BwoZCkIS.js","assets/qr-ciA-4ezV.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-BZ2RMyvb.js","assets/quiz-5qMPWZVi.js","assets/Rapport-j0UVflLW.js","assets/RattacherUneCarte-uUCkCLNo.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-EcMPiWGk.js","assets/regler-ajJIkQ6k.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-Bi5yC14H.js","assets/regler-la-seance-serveur-B3KE-AWG.js","assets/regler-par-fedapay-pur-BJZKOBaZ.js","assets/releve-des-avis-BJLShURk.js","assets/rubis-effets-pur-2fUYFKT4.js","assets/SalonFoyer-D2ZqDI-w.js","assets/sante-des-moyens-3uqpdJzN.js","assets/sceau-CpbviT-M.js","assets/secretariat-admin-BdX8jc6p.js","assets/Secretariat-Cv9yXSUR.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-BCU9-RjS.js","assets/seuils-DeJq-K_U.css","assets/Signatures-CCqPtoY2.js","assets/SignerUnPdf-xjJ00Odg.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProchainRituel-DrLtY6oB.js","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-DvU4Jpd3.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-DAKPQZFH.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-B1IV7ffD.js","assets/systeme-BT1eBXHN.css","assets/Tableau-ABERAve-.js","assets/tableau-de-bord-donnees-CwG2gXpV.js","assets/temps-BZzr5IS9.js","assets/Textes-Ca8ZtfOX.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-CkzlX0lM.js","assets/tpe-Blv3Q2d8.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-BSb2x4Ku.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-BFAbnPwh.js","assets/TraceDuMoyen-DKl9VDwE.js","assets/Tresorerie-D1r20Fw0.js","assets/Tresorerie-DZETscyM.css","assets/trone-7EVOLfO4.css","assets/trone-SETf0tGm.js","assets/ui-DllUQZCG.js","assets/une-piece-un-message-BRSzE9MG.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-CBWgIRNE.js","assets/useClotureDuJour-CxB655Yp.js","assets/vente-DcJGt0MS.css","assets/visios-BVIzACSX.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-ip6w-FKw.js","assets/_admin-BS4NERoC.js","assets/_contrat-CAg_fMSO.js","assets/_piece-Dyy_9OEm.js","assets/_reuni-DgJ5kbYd.js","assets/_shared-DH-tHiJl.js","assets/_signature-BTmwJDpv.js","assets/_ui-DArw8I-7.css","assets/_ui-DhK3BD8n.js"];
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
