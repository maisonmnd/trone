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
const BUILD = "20261218111559";
const A_GARDER = ["./","assets/abonnements-BbDSJv7z.js","assets/Abonnements-BQalpiI7.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-Dsx9wVYv.js","assets/Acces-BiJ99tB-.js","assets/accord-des-nouvelles-pur-BllP2XE7.js","assets/adresse-de-la-caisse-pur-fLyTXBHf.js","assets/afaire-4kcvxxS4.js","assets/AFaire-B9PUosoy.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-dBEO7Q_8.js","assets/agents-donnees-Dbe-s3bQ.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-4Gx_ZmiE.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-BWUAiFOS.js","assets/Analytics-BQCipUMN.js","assets/App-BP5bnuhL.js","assets/Appels-CvINIPF6.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CdLOiV7z.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-D1q22rJX.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-SrjWWr2o.js","assets/Aujourdhui-B83AC3yr.js","assets/Aujourdhui-DN1wzlC3.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-CpDVmsRj.js","assets/avant-le-fauteuil-lecture-y8zKHEfD.js","assets/AvantLeFauteuil-Dq46AqXJ.js","assets/avis-fiches-D351SeS8.js","assets/avis-google-pont-BLqItihQ.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-Db_XFRuu.js","assets/BadgeEssai-DuBnopG8.js","assets/BadgeSuggere-BTd7wC5d.js","assets/besoins-DZ4B2RJP.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-BtcObnEy.js","assets/bilan-B-bfPYR0.css","assets/bilan-BWEGvAZG.js","assets/BilanMensuel-BQ3MT6Ot.js","assets/Branches-NuTuH1yV.js","assets/bridges-BX00vyZG.js","assets/browser-BzBbrBKd.js","assets/cagnotte-D_qvsd7d.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-BL1vSsml.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-BxHINF0y.js","assets/caisse-fluide-pur-M2QoTCMh.js","assets/Caisse-XdwcHdxl.js","assets/Caisses-DEXfemLK.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-CKYt7wsa.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-CIFdvzUE.js","assets/Carnet-LWTo13V1.js","assets/carte-DqxvIrM4.js","assets/carte-_W_-xBPj.css","assets/CarteModal-ChHWeYsZ.js","assets/CartesCadeaux-1i5_ECX8.js","assets/Catalogue-CoFmf79_.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-DlsCZA2z.js","assets/ce-que-savait-la-fenetre-pur-CTqlqXJP.js","assets/CentreDeCommande-BvRtMWnl.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-Bfq4CGcr.js","assets/certificat-DXrPwMv7.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-BsbjgXj5.js","assets/ChiffreDesPrestations-DG5wJvDe.js","assets/classement-2y4T9I11.js","assets/Classement-BeZnUZdy.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-LNGCWtAr.js","assets/cloture-du-jour-nOFmrRmc.js","assets/ClotureDuTiroir-aiEX_05O.js","assets/Coffre-BbzAS628.js","assets/collecte-mtn-DWQUPuWT.js","assets/components-CIRdoTqK.js","assets/compte-CMkIZZha.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-HdeTRqBO.js","assets/Comptes-CpOT-pi0.js","assets/compteur-des-remises-pur-CBuK6POe.js","assets/Comptoir-CHdfkK_F.js","assets/consultation-7WVdHw7y.js","assets/consultation-CRW6QcWf.css","assets/Consultations-CQrBkCma.js","assets/ConsultationsVisios-B8nVoJb0.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-D4e2XrOC.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-BDAorhV5.js","assets/Conversations-BYYdG9GA.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-DL7b5iJS.js","assets/currency-Cd0clE4P.js","assets/Customers-CRkqbI11.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-CliMHru4.js","assets/dates-Dw-j30FM.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-DgjtbQY5.js","assets/Demandes-DI0hfaVS.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-C2FEIQkb.js","assets/Depenses-DayBLSEo.js","assets/depenses-saisie-DaIxpkri.js","assets/devis-7UTOxtO1.css","assets/devis-AsLOKbzl.js","assets/devis-remis-CZ5k0Nbl.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-tngNgdg5.js","assets/diagnostic-locks-BMCwo7_J.js","assets/diagnostics-au-trone-BssfvaqT.js","assets/Dictee-2AXKbZQD.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-B2MUczZv.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-BwNDdehG.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-D0DWdm_N.js","assets/Encaissements-DDxt4XGp.js","assets/EnDirect-Bo7DmHri.js","assets/enfants-DfXT8irF.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-EjZRaoCv.js","assets/Engagements-DqONn0UN.js","assets/engagements-du-mois-DL9U4B8-.js","assets/EntreDeuxSeances-C22NfWJI.js","assets/envoi-de-la-piece-hK41IBpB.js","assets/Equilibre-5MtopAQi.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-CiFLrMXf.js","assets/es-BsCp8-tQ.js","assets/EtoileDeLAvent-VbglBe7Q.js","assets/etoiles-pur-D8W59OJs.js","assets/Evaluation-BjPNezvN.js","assets/facture-BMJjY7Te.js","assets/Factures-B20DGQsD.js","assets/FenetreDeLAgent-Bd3grpAJ.js","assets/FenetreDesCivilites-DgkBOgn8.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-DT7N0Bm-.js","assets/Fil-D_kbvfsE.js","assets/finances-C8x7Mn4-.css","assets/fon-CeFBxPGu.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-BfM9e_Kg.js","assets/Fournisseurs-Cq_jnwif.js","assets/foyer-2qXXQagQ.js","assets/gamme-payee-DGJptnPB.js","assets/Gerard-Bt63tLr7.js","assets/gerard-donnees-DjB4YC4h.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-BweisHkW.js","assets/gestes-du-dossier-Ds3F9etJ.js","assets/GestesDuRendezVous-DQonlCWO.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-ESVTt1J_.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-2xE1Wswo.js","assets/ia-centre-Allghjwl.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-jH5Z5ZG1.js","assets/index.es-iwoMxZ_S.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-D72Is4dW.js","assets/jspdf.es.min-BdtJf-ro.js","assets/JustePrix-D4yc3fMN.js","assets/kkiapay-qVx69XYp.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-QEuCifrb.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-DzGi6h2t.js","assets/Laboratoire-Cun_Eu7n.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-zyQN-fFi.js","assets/LaJournee-aTnerdho.js","assets/LaJournee-Bn_G0HCt.css","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-DxeRtZLT.js","assets/le-caissier-pur-3W5k0lgW.js","assets/le-paiement-pur-Dn7PYQxL.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-CsVIrpQh.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-CHwH-K6_.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-Bqj8mHMR.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-eiUcWOMx.js","assets/LesPaiements-BmuhIPXX.js","assets/LesPaiements-C9cEZlne.css","assets/LettresAuDossier-CauFcEH2.js","assets/LienMndPay-i4aWuV7K.js","assets/Marketing-D7bRVjmi.js","assets/MarketingBranche-D49JROBS.js","assets/Marque-lKsZ4K1W.js","assets/MesPourboires-CcZIdEpF.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-k6r4awwK.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-Fi_jQcOu.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-KkrpqS01.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-C17CfK-D.js","assets/objectifs-BHO_Dw5W.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-Cbpkt9hZ.js","assets/Occupation-C93ZrgGU.js","assets/Occupation-DN4LWQ5V.css","assets/opale-Dk5DAyEd.js","assets/opale-plafond-pur-C6ww3Jxv.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-CFRHo6bH.js","assets/PaieParMtn-DxixpYRL.js","assets/paliers-XxD7_OXL.js","assets/pannes-des-moyens-DTZKynXQ.js","assets/Parametres-DnRPWEDX.js","assets/parcours-Gsktc7Mc.js","assets/Parrainages-C9yrYSXG.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-QNABhyhu.js","assets/pdf-DtuSb6qY.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-Bev9TxDw.js","assets/Personnel-BGJF6-Qw.js","assets/photo-DFi0LaPe.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-OWVzyEXQ.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-DWVGLHcZ.js","assets/Predictions-Goqp-h4-.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-BD6pjLEr.js","assets/Prets-Bkzp3-at.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-oBtDAqhO.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-BwhIpgrq.js","assets/previsions-pur-Aap18i8b.js","assets/primes-de-seuil-pur-D-jjGfBO.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/projets-y8WpJqe5.js","assets/Projets-Z_FEQ-0T.js","assets/protocoles-Epk1vTwe.js","assets/purify.es-BwoZCkIS.js","assets/qr-Cn37cPXR.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-YKjGTIHN.js","assets/quiz-5qMPWZVi.js","assets/Rapport-B0ho9TwU.js","assets/RattacherUneCarte-D9cATotT.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-Cy_e_hTZ.js","assets/regler-B_QHR-pZ.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-CRXOnRAp.js","assets/regler-la-seance-serveur-B3KE-AWG.js","assets/regler-par-fedapay-pur-BPOrxZi4.js","assets/releve-des-avis-Si8HgSvb.js","assets/SalonFoyer-iUjz2ZJq.js","assets/sante-des-moyens-BLUop1hs.js","assets/sceau-DdOCYCK-.js","assets/secretariat-admin-DISqeGoN.js","assets/Secretariat-BK1EzjCI.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-DeJq-K_U.css","assets/seuils-Dksm6MFz.js","assets/Signatures-DlmhDren.js","assets/SignerUnPdf-D4OCs-6w.js","assets/SonProchainRituel-BsKaKZpd.js","assets/SonProchainRituel-DG_BqWZr.css","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-DIoff-j8.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-CNFLQr1Z.js","assets/systeme-BT1eBXHN.css","assets/Tableau-CVbX182a.js","assets/tableau-de-bord-donnees-CLvg1Pe1.js","assets/temps-D1kvRPlb.js","assets/Textes-BKJbDuAm.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-Cw9Rgvvj.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-B7tvdJBb.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/tpe-ZeiduYvv.js","assets/TpeDePoche-bjTRnzHx.js","assets/TraceDuMoyen-jW75Kl6Y.js","assets/Tresorerie-BhPu4_hj.js","assets/Tresorerie-DZETscyM.css","assets/trone-CVe5vcbK.css","assets/trone-C_nAlpvV.js","assets/ui-Bl8q6DeK.js","assets/une-piece-un-message-D2-luCm8.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-C_1-nPdA.js","assets/useClotureDuJour-Cvv__VKL.js","assets/vente-JgRCjpEv.css","assets/visios-DdFx1kkd.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-LFDh6A2q.js","assets/_admin-D0BHBDIt.js","assets/_contrat-BByglb-Q.js","assets/_piece-CJV1oXSZ.js","assets/_reuni-Bih-M-24.js","assets/_shared-CAPqJO2B.js","assets/_signature-B9Pls9Pz.js","assets/_ui-DArw8I-7.css","assets/_ui-iuN0SjdE.js"];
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
