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
const BUILD = "20261218152617";
const A_GARDER = ["./","assets/Abonnements-CqEsYQ5a.js","assets/abonnements-DjiGm3-n.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-CwTG220z.js","assets/Acces-Bvs0FEBg.js","assets/accord-des-nouvelles-pur-BllP2XE7.js","assets/adresse-de-la-caisse-pur-fLyTXBHf.js","assets/AFaire-5GUM00Wx.js","assets/afaire-Cwi8LZQF.js","assets/agenda-pur-agrUOwFv.js","assets/agents-donnees-DrQE7w52.js","assets/Agents-DSRvS_eo.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-PMPxM623.js","assets/AlbumDeLaTete-d52ACmtQ.js","assets/Analytics-CPPgl9uy.js","assets/App-DRbrtmqk.js","assets/Appels-BlAmyN1B.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-EUaFhj4x.js","assets/AtelierDesContenus-Cs5idhNJ.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-CsgxkTpw.js","assets/Aujourdhui-CHFkwSXH.js","assets/Aujourdhui-hDgMRlk9.css","assets/Aujourdhui-hqbFi-f7.js","assets/auth-Bdqb4Bgt.js","assets/avant-le-fauteuil-lecture-C0jq5NtA.js","assets/AvantLeFauteuil-Cd_2ldEP.js","assets/avis-fiches-ky_3deON.js","assets/avis-google-pont-BJR8a6Uk.js","assets/AvisGoogle-CnLIHjhN.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-eyv6c2Ph.js","assets/BadgeSuggere-CiEJyxFc.js","assets/besoins-CC2scSyZ.js","assets/BesoinsEtRegles-Bigo4Lyv.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/bilan-B-bfPYR0.css","assets/bilan-BDZkq2Ih.js","assets/BilanMensuel-BZsDQ5sh.js","assets/Branches-CV_QW1JD.js","assets/bridges-BLBjF24P.js","assets/browser-BzBbrBKd.js","assets/cagnotte-Duv12tdp.js","assets/Caisse-B35zkTSi.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-CBOrIWO5.js","assets/caisse-du-soir-z-mscvTE.js","assets/caisse-fluide-pur-DbJVLh2a.js","assets/Caisses-30_aqZZs.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-DZDfJw2J.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-DCCYgPBs.js","assets/Carnet-CjouzxtB.js","assets/carte-CFuanBco.js","assets/carte-_W_-xBPj.css","assets/CarteModal-DHu7pZfQ.js","assets/CartesCadeaux-BOCElolk.js","assets/Catalogue-CA1UG08D.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-DcvKmJZX.js","assets/ce-que-savait-la-fenetre-pur-CTqlqXJP.js","assets/CentreDeCommande-d7opfQJd.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-Ssz4QZHm.js","assets/certificat-Cs3qtQNx.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-DRqs-dCp.js","assets/ChiffreDesPrestations-D0Fh_LCZ.js","assets/classement-CsjlXnE9.js","assets/Classement-DDmyT7CQ.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-CwXFBybB.js","assets/cloture-du-jour-o5HSp6xL.js","assets/ClotureDuTiroir-DS-gHe5Q.js","assets/Coffre-CQaZGFho.js","assets/collecte-mtn-BwPwywzo.js","assets/components-BtbGqOmN.js","assets/compte-courant-ByzulCEN.js","assets/compte-wO1PBsHb.js","assets/CompteCourant-DXhDCH6H.js","assets/Comptes-LzgFd_9J.js","assets/compteur-des-remises-pur-CJkt4LH5.js","assets/Comptoir-BvdGbU_W.js","assets/consultation-BhknBil4.js","assets/consultation-CRW6QcWf.css","assets/Consultations-BdLhcnxT.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/ConsultationsVisios-hOq3ga2r.js","assets/consultNotes-oHrsmvwZ.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-CKL0YF2C.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-FqP6Knm_.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-CV69Vn3-.js","assets/currency-Cd0clE4P.js","assets/Customers-B6uNEfQS.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DiP74e8D.js","assets/dates-CdBEXoOD.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-CojNBSpV.js","assets/Demandes-BdNsCwNp.js","assets/DepenseEnUnePhrase-AfxtIXgU.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/Depenses-BqnjOGz7.js","assets/depenses-saisie-B6zP3o7A.js","assets/devis-7UTOxtO1.css","assets/devis-BqpK1TwQ.js","assets/devis-remis-CHzyUPZx.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-CdRbjLI_.js","assets/diagnostic-locks-CleQ5CVm.js","assets/diagnostics-au-trone-nX9YereM.js","assets/Dictee-BW3R1MCV.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-DRVyqa-4.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-Cv2j57aE.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-Dg5fc1T9.js","assets/Encaissements-Dt6Q9vuo.js","assets/EnDirect-DyvTYUjP.js","assets/enfants-DyakZJb5.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-YjVDJAZq.js","assets/engagements-du-mois-DPRIUSWd.js","assets/Engagements-hWebh8C2.js","assets/EntreDeuxSeances-CAOvmFvi.js","assets/envoi-de-la-piece-B9Gvdx67.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-DYf8Weh6.js","assets/Equilibre-DYL6Ii5k.js","assets/es-B851J4qA.js","assets/EtoileDeLAvent-DCr6NgBC.js","assets/etoiles-pur-D8W59OJs.js","assets/Evaluation-9dJazoYb.js","assets/facture-MhphqxTZ.js","assets/Factures-k4SquSGS.js","assets/FenetreDeLAgent-BG8N9j-a.js","assets/FenetreDesCivilites-BIDxJLQL.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-CeyK4Hy1.js","assets/Fil-D2-NLdSA.js","assets/finances-C8x7Mn4-.css","assets/fon-pur-CgVkbJ8O.js","assets/fon-Xmb30ylB.js","assets/Fournisseurs-DKLmZyrF.js","assets/fournisseurs-vQwoRwID.js","assets/foyer-DSC9mTG_.js","assets/gamme-payee-Brv--6fF.js","assets/gerard-donnees-BWONipCJ.js","assets/Gerard-JFf4T7P8.css","assets/Gerard-KT57YPaZ.js","assets/gestes-conversation-CYkXarm9.js","assets/gestes-du-dossier-inFjWQdG.js","assets/GestesDuRendezVous-9qkDR4wf.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-DJXRQ3XH.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-BDIjn6NH.js","assets/ia-centre-CXFaRj8Z.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-Cns7QNkI.js","assets/index.es-CDMUjWIQ.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-gGViuhXB.js","assets/jspdf.es.min-DZjL2G3i.js","assets/JustePrix-D94UCIKF.js","assets/kkiapay-D1iUNxFj.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-nfRkbGoX.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-PvvLRTPA.js","assets/Laboratoire-CTVd05Bs.js","assets/LaConsultation-B1awZPp6.js","assets/LaConsultation-BT8xleRw.css","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-UlgjPhXu.js","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-w2mLPXer.js","assets/le-caissier-pur-C14gWPo6.js","assets/le-paiement-pur-B9wGlGVl.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-BO6Iv-wv.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-B7UnnPVW.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-BnTP1mdy.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-WHMt_npM.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-COLwCap5.js","assets/LettresAuDossier-lovma029.js","assets/Marketing-BLw8Mbkj.js","assets/MarketingBranche-DvSdc8kY.js","assets/Marque-6MCyrodG.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-DO1c6eVY.js","assets/message-du-foyer-pur-DG_FVJnp.js","assets/MesTaches-BbLlKkEz.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-DjAeP2bG.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DfbZmm9J.js","assets/objectifs-BbXUzO7J.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-5tMVIQ-h.js","assets/Occupation-B__eocAf.js","assets/Occupation-DN4LWQ5V.css","assets/opale-gOScv8ls.js","assets/opale-plafond-pur-DF8VpYfm.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-DNzNH0RS.js","assets/PaieParMtn-DWml88NE.js","assets/paliers-D1AUcGDO.js","assets/pannes-des-moyens-cJ0zG5RS.js","assets/Parametres-DM3nUqq7.js","assets/parcours-CtTTgNG3.js","assets/Parrainages-DNI3BZ5u.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-D-j1lqDr.js","assets/pdf-VJcNm7C7.js","assets/pdf-Yor576CF.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-C41qePui.js","assets/Personnel-jc5VEvJW.js","assets/photo-D_7eW2g5.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-Ci-mxlXv.js","assets/Pourboires-CSD4AMpY.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-k_bzHQ6_.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-BXylDZ6z.js","assets/Prets-BC4BEske.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-BPD3JNmK.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-CZA9xGmg.js","assets/previsions-pur-yC8KwxY7.js","assets/primes-de-seuil-pur-9ICVZNfx.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-W-3giE4W.js","assets/Projets-COO7WDEE.css","assets/Projets-DZ5WrWER.js","assets/projets-pur-2fUYbQuM.js","assets/projets-VhjFHly9.js","assets/protocoles-BpfSnQHx.js","assets/purify.es-BwoZCkIS.js","assets/qr-DYyYe23o.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-tjtIuUSV.js","assets/quiz-5qMPWZVi.js","assets/Rapport-XiNVEKHF.js","assets/RattacherUneCarte-VKyKx6Nm.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-B-ApOEHY.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-DBc9I-sm.js","assets/regler-la-seance-serveur-B3KE-AWG.js","assets/regler-par-fedapay-pur-BPOrxZi4.js","assets/regler-ss9E5j7z.js","assets/releve-des-avis-D1Cp_8Sa.js","assets/SalonFoyer-DLGwRgWn.js","assets/sante-des-moyens-C_qVcb1J.js","assets/sceau-DYKQykFh.js","assets/secretariat-admin-DQis28Kj.js","assets/Secretariat-C6Dsry-i.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-CQ7EHI5f.js","assets/seuils-DeJq-K_U.css","assets/Signatures-Cyyw_RdO.js","assets/SignerUnPdf-BBMpnfHb.js","assets/SonProchainRituel-CiRpqH9c.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-D6DHmGL8.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-Bla86Oma.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-CpZMPTq1.js","assets/systeme-BT1eBXHN.css","assets/Tableau-CQmO3Mi8.js","assets/tableau-de-bord-donnees-BMzFQ6Yh.js","assets/temps-BGzb7mJJ.js","assets/Textes-DLpOzRbT.css","assets/Textes-DWWM-lSa.js","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-CUIprZii.js","assets/tpe-Cnj9g24r.css","assets/tpe-DBAvb_9Z.js","assets/tpe-de-poche-DCCd7j8G.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-_VfpP3kM.js","assets/TraceDuMoyen-CfHlrJRH.js","assets/Tresorerie-DZETscyM.css","assets/Tresorerie-zqDcrdgv.js","assets/trone-CkguqbDf.js","assets/trone-CVe5vcbK.css","assets/ui-DflWQXkY.js","assets/une-piece-un-message-DppV7MKS.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-BmGS5j6g.js","assets/useClotureDuJour-C_OTp8Hw.js","assets/vente-DcJGt0MS.css","assets/visios-Pch1Ua2Q.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-CBm6ePI0.js","assets/_admin-CZ7ak_Ew.js","assets/_contrat-CQVy5bHw.js","assets/_piece-CCj59uLr.js","assets/_reuni-CCZHLqI6.js","assets/_shared-Dd5UlRGu.js","assets/_signature-DDSrdXrx.js","assets/_ui-D5UZIyP1.js","assets/_ui-DArw8I-7.css"];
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
