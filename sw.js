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
const BUILD = "20261219063714";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/Abonnements-BaOVMpt3.js","assets/abonnements-CljDb4KM.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-yCu_Izz7.js","assets/Acces-H9R5_LV7.js","assets/accord-des-nouvelles-pur-D8dIOHVS.js","assets/adresse-de-la-caisse-pur-BAxMtwco.js","assets/afaire-BM-lK3Ra.js","assets/AFaire-Cv2vc2iH.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-Bc3NmnZv.js","assets/agents-donnees-D7DEW0r4.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-R-lpWVmA.js","assets/AlbumDeLaTete-B_pG6Uv2.js","assets/Analytics-C9D2tUmP.js","assets/App-rG4CsWre.js","assets/Appels-UvQW5XxP.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CHOLgH8i.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-CVdr2t7d.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-DMh_17X2.js","assets/Aujourdhui-BEUhUHdb.js","assets/Aujourdhui-C1jP_4Fm.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-Bfnr_Q28.js","assets/avant-le-fauteuil-lecture-BgQ2sCjU.js","assets/AvantLeFauteuil-2Cbsqxhn.js","assets/avis-fiches-Crjt2Pjq.js","assets/avis-google-pont-Cxtz7Uln.js","assets/AvisGoogle-CX3IdnwU.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-Bxf9zYSJ.js","assets/BadgeSuggere-T-PBmnJy.js","assets/besoins-CutHMLnW.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-DcXkS5VM.js","assets/bilan-B-bfPYR0.css","assets/bilan-Cajp6Jpj.js","assets/BilanMensuel-wXVtlfAR.js","assets/Branches-CLcjwgIM.js","assets/bridges-Cns-d8Y7.js","assets/browser-BzBbrBKd.js","assets/cagnotte-Djo7oBPI.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-BtVzIG6w.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-QX4jwtD6.js","assets/Caisse-F-gWwveS.js","assets/caisse-fluide-pur-BizALL-v.js","assets/Caisses-C66q9VEG.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-DmuzkHwV.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-DkBeO9wt.js","assets/Carnet-DZKCPj5C.js","assets/carte-C48uHMKI.js","assets/carte-_W_-xBPj.css","assets/CarteModal-CY5Dr1xU.js","assets/CartesCadeaux-C6M6pu0k.js","assets/Catalogue-BSC4GhuP.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-D5P-m7CY.js","assets/ce-que-savait-la-fenetre-pur-vvqGP8br.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-DvY807am.js","assets/Cercle-uyKZ8isg.js","assets/certificat-zvlciltM.css","assets/certificat-_p6ROyqC.js","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-D1LAvcre.js","assets/ChiffreDesPrestations-BF61lbN1.js","assets/classement-6GHweBgW.js","assets/Classement-DKP1FpRL.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-DQzHI02Q.js","assets/cloture-du-jour-hMNV5wpH.js","assets/ClotureDuTiroir-BJ44XDNx.js","assets/Coffre-CHgYNjEj.js","assets/collecte-mtn-gIV0kD6T.js","assets/components-DG4-VlE6.js","assets/compte-courant-ByzulCEN.js","assets/compte-EI1aVkXZ.js","assets/CompteCourant-CewYIjS3.js","assets/Comptes-DJI0nPGr.js","assets/compteur-des-remises-pur-DwABpBko.js","assets/Comptoir-7o_J9-ph.js","assets/consultation-CcUh9FU9.js","assets/consultation-CRW6QcWf.css","assets/Consultations-CGBnH21M.js","assets/ConsultationsVisios-ByYwnUG7.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-B3vRqvOo.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-Cp6dqQkW.js","assets/Conversations-BxGiyuh1.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-C-8zQRTu.js","assets/currency-Cd0clE4P.js","assets/Customers-OxpYv5lQ.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DFbfuUS2.js","assets/dates-BinsEuXM.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-BmhprNng.js","assets/Demandes-DjXZ1Src.js","assets/DepenseEnUnePhrase-BAvvPsOF.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/Depenses-DyCXxwYr.js","assets/depenses-saisie-Ck94mh71.js","assets/devis-7UTOxtO1.css","assets/devis-DwwhQwpx.js","assets/devis-remis-DGH46X2T.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-DWvJ4GFg.js","assets/diagnostic-locks-DLoUmzYc.js","assets/diagnostics-au-trone-DXyY5kZ6.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-DDVGXLRm.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-CXnqht7c.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-C9g6sLN7.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-BEMj75Op.js","assets/Encaissements-D305YWHl.js","assets/EnDirect-CPpJwSkU.js","assets/enfants-BG0mM5zp.js","assets/Engagements-Cj5S9MhG.css","assets/Engagements-CnZDYqpc.js","assets/engagements-coffre-DR0vM5VB.js","assets/engagements-du-mois-DKIG1xgp.js","assets/EntreDeuxSeances-DvlxWpa_.js","assets/envoi-de-la-piece-CsHUP8Rl.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-oyJ8StAK.js","assets/Equilibre-QKHONhfO.js","assets/es-B84_V3zw.js","assets/EtoileDeLAvent-Bz5zZ_YI.js","assets/etoiles-pur-D8W59OJs.js","assets/Evaluation-DTznH5Ut.js","assets/facture-CuGnqo4y.js","assets/Factures-hsKWenD9.js","assets/FenetreDeLAgent-BlquGUJr.js","assets/FenetreDesCivilites-DuxcfqHR.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-BES3u_E4.js","assets/Fil-CrFCJRmr.js","assets/finances-C8x7Mn4-.css","assets/fon-BIfxbM-f.js","assets/fon-pur-CgVkbJ8O.js","assets/Fournisseurs-DpvSk514.js","assets/fournisseurs-DZqvAYH1.js","assets/foyer-BheqiyRo.js","assets/gamme-payee-CICQu-WF.js","assets/Gerard-D0J4_ig-.js","assets/gerard-donnees-DiEBE9lm.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-jGwNwOB6.js","assets/gestes-du-dossier-Dq4CdOyR.js","assets/GestesDuRendezVous-CsD9hIAL.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-CESMVTEu.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-CQcyBT4G.js","assets/ia-centre-slIuny4T.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-BVQISi_7.js","assets/index.es-BVnm1Ofc.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-DGkQfL2q.js","assets/jspdf.es.min-tgqNnZsD.js","assets/JustePrix-BKPvVfif.js","assets/kkiapay-CUXOsKO6.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-DhlfO7Fx.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-Dnhg6sUp.js","assets/Laboratoire-BHQyszl6.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-BXguMvbY.js","assets/LaJournee-DqmYIO0V.js","assets/LaJournee-J2vOXOlf.css","assets/LaMargeReelle-DmOM4zNK.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-8KZTq7RH.js","assets/le-paiement-pur-CkG_KV4S.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-DZlg462s.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-DF4kPhbz.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-Dz71D5ta.js","assets/les-paiements-DdwYD1Ki.js","assets/LesPaiements-4sRPTNGa.js","assets/LesPaiements-C9cEZlne.css","assets/LesRegles-D13iEm_f.js","assets/LettresAuDossier-xnfC2uTa.js","assets/Marketing-DwoVs1Cn.js","assets/MarketingBranche-Cp2x2F-o.js","assets/Marque-BC0rs69L.js","assets/MesPourboires-b6pCdrZP.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-tEDtqkoW.js","assets/MesTaches-B586MAJc.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-Cah0CWIf.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-D97P09Xc.js","assets/objectifs-bXRNAv0w.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-BxfPuciu.js","assets/Occupation-CAq8k_oC.js","assets/Occupation-DN4LWQ5V.css","assets/opale-BcxPSV_A.js","assets/opale-plafond-pur-DulXIKqI.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-C0l-U_E7.js","assets/PaieParMtn-DdPhHiqb.js","assets/paliers-DuPA6jwz.js","assets/pannes-des-moyens-CDVqkDbl.js","assets/Parametres-UyrVIRnt.js","assets/parcours-CN1qVg-a.js","assets/Parrainages-BEbDgG3_.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-C4dxyJGq.js","assets/pdf-B6QborIZ.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-CcmE1Sjt.js","assets/Personnel-CbltDhTa.js","assets/photo-CTbChgzD.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-D-Tc_MGB.js","assets/Pourboires-Dc7YnDKV.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-D9Yw4oYi.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-YQ3-H6wF.js","assets/Prets-BQOyrLTH.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-BhhFvV7O.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-CuFjKqAp.js","assets/previsions-pur-aJ25I-_e.js","assets/primes-de-seuil-pur-Bw5HhM-W.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-CZ1szqkh.js","assets/Projets-COO7WDEE.css","assets/projets-D6uf95Sk.js","assets/Projets-DxORTatu.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-CjsF4Gnf.js","assets/purify.es-BwoZCkIS.js","assets/qr-DogUvWLW.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-BB5_OHXk.js","assets/quiz-5qMPWZVi.js","assets/Rapport-BTR1CQY5.js","assets/RattacherUneCarte-CiZr9Bce.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-BRTYk9UY.js","assets/regler-D6lVMcdf.css","assets/regler-DIyionCd.js","assets/regler-la-seance-Dq7jl62S.js","assets/regler-la-seance-serveur-ChScWbnA.js","assets/regler-par-fedapay-pur-DEj1boO7.js","assets/releve-des-avis-BsnGHGBG.js","assets/rubis-effets-pur-DrDcwZDw.js","assets/SalonFoyer-BGPN7VW-.js","assets/sante-des-moyens-DtLBkEp6.js","assets/sceau-B7KRV7mu.js","assets/secretariat-admin-Bt5MZW5B.js","assets/Secretariat-Bxx5rF1r.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-CSWO0UIY.js","assets/seuils-DeJq-K_U.css","assets/Signatures-rUU0tHoN.js","assets/SignerUnPdf-C1f33lBS.js","assets/SonProchainRituel-B2Z_cAvL.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-BNOPg3nZ.js","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-CkSC2zQI.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-BjdbeDFo.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-B_fBOe0j.js","assets/Tableau-UFofOnrH.js","assets/temps-DgVVnVJF.js","assets/Textes-BEhxGDzW.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-CT3Q1zcJ.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-8ZJ0fn2R.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-DiI3b0kx.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-BUTaZR8j.js","assets/TraceDuMoyen-va7A9tOY.js","assets/Tresorerie-C8YwHITD.js","assets/Tresorerie-DZETscyM.css","assets/trone-BqmxmPTT.js","assets/trone-Ctvb5uLx.css","assets/ui-C7TKFc5C.js","assets/une-piece-un-message-BxbO9Lby.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-CK3t3tw1.js","assets/useClotureDuJour-Dq_jOAP5.js","assets/vente-DcJGt0MS.css","assets/visios-DVIlC4AB.js","assets/Vitrine-B-4VVpUQ.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-BkSjRwpl.js","assets/_contrat-CsqRDCzh.js","assets/_piece-cIU3eJa0.js","assets/_reuni-CcQwqwpj.js","assets/_shared-DkOFUStc.js","assets/_signature-BX1jXNhd.js","assets/_ui-BRnB1OZX.js","assets/_ui-DArw8I-7.css"];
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
