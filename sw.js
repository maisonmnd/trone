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
const BUILD = "20261219080113";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/Abonnements-Bw0Yoi8Y.js","assets/abonnements-C53BAgu0.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-jVLZ2NXn.js","assets/Acces-CWfiKTMR.js","assets/accord-des-nouvelles-pur-D8dIOHVS.js","assets/adresse-de-la-caisse-pur-BAxMtwco.js","assets/AFaire-B8Ajg1bv.js","assets/afaire-BlraE-NV.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-CsxjhSv1.js","assets/agents-donnees-lbBxlNh3.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-DO5lt0VY.js","assets/AlbumDeLaTete-mnKaIcdb.js","assets/Analytics-CWYjNSEO.js","assets/App-CbMPf_Dt.js","assets/Appels-dftoUuud.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-B1Ko0HLc.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-DcP0p0tj.js","assets/Audience-XoxLAMm5.js","assets/Aujourdhui-Csmk2QuV.js","assets/Aujourdhui-hDgMRlk9.css","assets/Aujourdhui-UmY8a99r.js","assets/auth-D3p6NNO1.js","assets/avant-le-fauteuil-lecture-ysFG6tV1.js","assets/AvantLeFauteuil-Ccm--SX6.js","assets/avis-fiches--JUyGozm.js","assets/avis-google-pont-DnLCFcgu.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-_ARTnv1c.js","assets/BadgeEssai-nmDQaEau.js","assets/BadgeSuggere-omzKtbB5.js","assets/besoins-Z09PtcpQ.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-C7M-Lh2M.js","assets/bilan-B-bfPYR0.css","assets/bilan-CI7XCdm1.js","assets/BilanMensuel-DkUoqvWh.js","assets/Branches-BXI5J26c.js","assets/bridges-Bf6VBxJo.js","assets/browser-BzBbrBKd.js","assets/cagnotte-CXOSn93T.js","assets/Caisse-BmaS815d.css","assets/Caisse-BVdxLjbR.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-COmlIDHG.js","assets/caisse-du-soir-LSFVvivb.js","assets/caisse-fluide-pur-w91QRELb.js","assets/Caisses-BpTjHOov.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-BPzAjhn9.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-rG6jZaRF.js","assets/Carnet-C_DCMXVY.js","assets/carte-CDkcSou1.js","assets/carte-_W_-xBPj.css","assets/CarteModal-_815uthc.js","assets/CartesCadeaux-DEtgCiu_.js","assets/Catalogue-DGuy1pbN.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-AaWeKV1k.js","assets/ce-que-savait-la-fenetre-pur-vvqGP8br.js","assets/CentreDeCommande-0v3dKoFy.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-C5L85hu9.js","assets/certificat-BLO5jrDh.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-BQ_zorTx.js","assets/ChiffreDesPrestations-DHzgG00U.js","assets/classement-024Y_HbW.js","assets/Classement-DvuBN3ou.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-B2MHsaSh.js","assets/cloture-du-jour-DoWzBhu4.js","assets/ClotureDuTiroir-D2rAX9CV.js","assets/Coffre-CPOSrVBe.js","assets/collecte-mtn-CV9KHHko.js","assets/components-BrRyD4eU.js","assets/compte-courant-ByzulCEN.js","assets/compte-DGiPFEyy.js","assets/CompteCourant-BIMZj_4i.js","assets/Comptes-C25N3Te0.js","assets/compteur-des-remises-pur-BjvWUoEz.js","assets/Comptoir-DKzdgbn_.js","assets/consultation-CRW6QcWf.css","assets/consultation-DhT7mQb1.js","assets/Consultations-f_OShPD2.js","assets/ConsultationsVisios-C3A4uHk3.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-B_ToUHk0.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-C1ko9XEE.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-Y79GaY7t.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-BpBJEFG7.js","assets/currency-Cd0clE4P.js","assets/Customers-Br3uX2zT.js","assets/Dashboard-BRqdZ46C.js","assets/Dashboard-BTJPE8sY.css","assets/dates-KaWCGExx.js","assets/DemanderAPerle-6aynIGLM.js","assets/DemanderAPerle-BD5NgCRN.css","assets/Demandes-Kau5ESjr.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-oiGGLQlX.js","assets/Depenses-CVUem4a8.js","assets/depenses-saisie-BTBg8uTH.js","assets/devis-7UTOxtO1.css","assets/devis-DA666JeK.js","assets/devis-remis-BaixeMYS.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-T46eDBCM.js","assets/diagnostic-locks-Cm9TolIe.js","assets/diagnostics-au-trone-Bd5RK6OR.js","assets/Dictee-BieueXeW.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-DNefsDUv.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-CJkO3KMQ.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-DYXVn1bB.js","assets/Encaissements-BqzRWHhz.js","assets/EnDirect-D28BLfVD.js","assets/enfants-jO8qISLa.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-xZeh4_5E.js","assets/Engagements-DMRdCqqh.js","assets/engagements-du-mois-86g0aMRe.js","assets/EntreDeuxSeances-DZJXZd0y.js","assets/envoi-de-la-piece-Dc6Hl1nW.js","assets/Equilibre-B-T-3Zna.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-CKuXkPdK.js","assets/es-BD9b1KdT.js","assets/EtoileDeLAvent-BeHiAquH.js","assets/etoiles-pur-D8W59OJs.js","assets/Evaluation-BzaE_0PB.js","assets/facture-0_Qcnt_O.js","assets/Factures-BrOoQyDI.js","assets/FenetreDeLAgent-D7ui1yG7.js","assets/FenetreDesCivilites-jhKImdxx.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-DpQzC51c.js","assets/Fil-B3tPRXUH.js","assets/finances-C8x7Mn4-.css","assets/fon-DMz09oA2.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-BavRqhsa.js","assets/Fournisseurs-Bo4ivzoc.js","assets/foyer-DwmM5bsA.js","assets/gamme-payee-C7a8zybN.js","assets/gerard-donnees-BAT4HjzB.js","assets/Gerard-Ho_GZHfL.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-CXrMwXUq.js","assets/gestes-du-dossier-wiQfgiMH.js","assets/GestesDuRendezVous-BMMKdC1h.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-BDg-EDkf.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-B5r5Kq2c.js","assets/ia-centre-DVg_zbes.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-D4HAIef9.js","assets/index.es-BKhBWWsp.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-CpbSKyUi.js","assets/jspdf.es.min-DYJ8L2km.js","assets/JustePrix-B8ZWADLH.js","assets/kkiapay-DCqm-Sx2.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-DoDSeSH4.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-DsxpaR4s.js","assets/Laboratoire-I4jnq-lN.js","assets/LaConsultation-BHj7VLri.js","assets/LaConsultation-BT8xleRw.css","assets/LaJournee-J2vOXOlf.css","assets/LaJournee-lcDoCtgx.js","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-USMNiGgd.js","assets/le-caissier-pur-eUUXzOP0.js","assets/le-paiement-pur-DL7piyFk.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-Jx1NESy9.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-BFCThgwN.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-CPV8qzb3.js","assets/les-paiements-CIDagZcG.js","assets/LesPaiements-C5Pfy7tY.js","assets/LesPaiements-C9cEZlne.css","assets/LesRegles-COj57Mxg.js","assets/LettresAuDossier-CSGf7SNB.js","assets/Marketing-tDZU1ZSv.js","assets/MarketingBranche-DJqRYEa5.js","assets/Marque-wPwC3423.js","assets/MesPourboires-BeTUYe2W.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-C3tjGvV1.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-z-4zqoI4.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-DZ2LbE3l.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-BCgUMlOV.js","assets/objectifs-0k0k8guE.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-zt8-ipEH.js","assets/Occupation-BBcUaIK2.js","assets/Occupation-DN4LWQ5V.css","assets/opale-CfS5QQRd.js","assets/opale-plafond-pur-DWob9txy.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-JxceNSHB.js","assets/PaieParMtn-CA4wFY7Z.js","assets/paliers-CosOtEFd.js","assets/pannes-des-moyens-DZds5xhP.js","assets/Parametres-DHZO28Va.js","assets/parcours-Cq0SsMok.js","assets/Parrainages-c3JNNLeW.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-CoPHuNog.js","assets/pdf-DVRskCGO.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-CO4dDijW.js","assets/Personnel-kzGOLbQe.js","assets/photo-fUZa_v6k.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-rKoB54vj.js","assets/Pourboires-BYawrXYO.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-BeMb31av.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-B0xOQVgp.js","assets/Prets-BUGztLkJ.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-VcIIyr4I.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-CmR7P-Qe.js","assets/previsions-pur-CHttaC1n.js","assets/primes-de-seuil-pur-B7jjvHs3.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-NHiebWeW.js","assets/Projets-CJQaIp2s.js","assets/Projets-COO7WDEE.css","assets/projets-gc-LuNqB.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-8RouhrF2.js","assets/purify.es-BwoZCkIS.js","assets/qr-oCNJxybK.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-B6jMMz2P.js","assets/quiz-5qMPWZVi.js","assets/Rapport-BfCTb0-b.js","assets/RattacherUneCarte-BmXzxzUL.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-VcEutZG-.js","assets/regler-D0LyYbcl.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-10wIQWJs.js","assets/regler-la-seance-serveur-ChScWbnA.js","assets/regler-par-fedapay-pur-DEj1boO7.js","assets/releve-des-avis-CRDT6Fq6.js","assets/rubis-effets-pur-DAQr0kkw.js","assets/SalonFoyer-CxWbgneu.js","assets/sante-des-moyens-bKjOnewZ.js","assets/sceau-BPPSSlsH.js","assets/secretariat-admin-BKdl1bA_.js","assets/Secretariat-CfjEeoNw.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-B73tov1v.js","assets/seuils-DeJq-K_U.css","assets/Signatures-DhlO2bov.js","assets/SignerUnPdf-BesjjUl7.js","assets/SonProchainRituel-CkIXOIM-.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProgramme-BiL0HnRk.js","assets/SonProgramme-BjVt4RRB.css","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-Cl17QoGi.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-B0hFq0c_.js","assets/systeme-BT1eBXHN.css","assets/tableau-de-bord-donnees-CTqCghfF.js","assets/Tableau-DzFAmGEJ.js","assets/temps-IA-vmeWz.js","assets/Textes-DLpOzRbT.css","assets/Textes-Oj2Kgfl5.js","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-H8FrttGO.js","assets/tpe-Bwo13Q0V.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-BK1syUPK.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-CNO-PYna.js","assets/TraceDuMoyen-DzE7nApA.js","assets/Tresorerie-C135iOq9.js","assets/Tresorerie-DZETscyM.css","assets/trone-Ctvb5uLx.css","assets/trone-LmVMAs18.js","assets/ui-Bk7DL_dJ.js","assets/une-piece-un-message-BsQ2NWEF.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-BMaaZB12.js","assets/useClotureDuJour-CdEiQJhc.js","assets/vente-DcJGt0MS.css","assets/visios-DyPSSF8N.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-DijKrB0H.js","assets/_admin-DNY_rSLJ.js","assets/_contrat-CTqmQaut.js","assets/_piece-ByQgr_b2.js","assets/_reuni-DaT1-cg4.js","assets/_shared-F6krOBsg.js","assets/_signature-CXJr0xPh.js","assets/_ui-DArw8I-7.css","assets/_ui-Uw6rErDl.js"];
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
