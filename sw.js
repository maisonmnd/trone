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
const BUILD = "20261218064415";
const A_GARDER = ["./","assets/abonnements-BZlwoz4z.js","assets/Abonnements-DTY7p2DH.css","assets/Abonnements-pvaMFmXV.js","assets/Academie-CnhucUU8.js","assets/Acces-AESNDcdl.js","assets/accord-des-nouvelles-pur-BllP2XE7.js","assets/adresse-de-la-caisse-pur-fLyTXBHf.js","assets/AFaire-Bq9XM_hi.js","assets/afaire-CTdWUOQE.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-CI2CrfAc.js","assets/agents-donnees-2ZAY5DGc.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-BdtnGqVl.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-B5vPs7qV.js","assets/Analytics-D0h8pVP1.js","assets/App-DzZCOZK8.js","assets/Appels-CARvCul5.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-BIMd0RC5.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-D3-p6F2A.css","assets/AtelierDesContenus-PQhvHoI6.js","assets/Audience-DT-9DA-r.js","assets/Aujourdhui-CtAWZ51z.js","assets/Aujourdhui-DP6mEdS_.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-Ctw2XpCD.js","assets/avant-le-fauteuil-lecture-BylFMPu4.js","assets/AvantLeFauteuil-PreFP4QE.js","assets/avis-fiches-Climuyww.js","assets/avis-google-pont-DRhsnMMd.js","assets/AvisGoogle-B9YBQ-V8.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-BCtNltJA.js","assets/BadgeSuggere-Bz840XWP.js","assets/besoins-DSmT2RK0.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-BmJaz-xl.js","assets/bilan-B-bfPYR0.css","assets/bilan-Co-9EFbp.js","assets/BilanMensuel-DWEqVlJ3.js","assets/Branches-0FN8kUXu.js","assets/bridges-BuQVsNt4.js","assets/browser-BzBbrBKd.js","assets/cagnotte-D_MbjXo1.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-CzxKWEoX.js","assets/caisse-du-soir-CyGU8OQn.js","assets/Caisse-eqXA_fg7.js","assets/caisse-fluide-pur-DTnRFLKs.js","assets/Caisses-BN7agLE0.js","assets/Calendrier-BDzdKE3d.js","assets/Calendrier-BiJY9Wdf.css","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-H1f7N2yn.js","assets/Carnet-9MIYa2XH.js","assets/carte-CUEt9vAd.js","assets/carte-_W_-xBPj.css","assets/CarteModal-C6hVR1yR.js","assets/CartesCadeaux-BNvZf-zt.js","assets/Catalogue-BqDN-qKB.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-DCrxj_Pu.js","assets/ce-que-savait-la-fenetre-pur-CTqlqXJP.js","assets/CentreDeCommande-CobO-Vci.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-BiETTHHQ.js","assets/certificat-703E3pU6.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-q6RPBbRL.js","assets/ChiffreDesPrestations-pBvA5yXb.js","assets/Classement-CC2LjLJx.js","assets/classement-dBSCA1wB.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-CCVARQ-N.js","assets/cloture-du-jour-BWzVI2Sy.js","assets/ClotureDuTiroir-luTQ8tn8.js","assets/Coffre-BjPeiJf2.js","assets/collecte-mtn-ABxdphh4.js","assets/components-4VWv0TVW.js","assets/compte-CMQUttDe.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-wSHBR9Gk.js","assets/Comptes-CihpaLC5.js","assets/compteur-des-remises-pur-B9FkKoIP.js","assets/Comptoir-djdpdE91.js","assets/consultation-BpoB_Z0U.js","assets/consultation-CRW6QcWf.css","assets/Consultations-Bk4_Gyyj.js","assets/ConsultationsVisios-DgXbls19.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-bSb-me3c.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-Cx2-KIfX.js","assets/Conversations-BT3TBda9.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-D0LT-MyQ.js","assets/currency-Cd0clE4P.js","assets/Customers-i-y9gITZ.js","assets/Dashboard-BMwORbTM.js","assets/Dashboard-BTJPE8sY.css","assets/dates-D7Q-hRU3.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-CthnKP2l.js","assets/Demandes-DN3OWwSi.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-Cr0KUDup.js","assets/Depenses-Cp5Xzklt.js","assets/depenses-saisie-Bp9j3I0D.js","assets/devis-7UTOxtO1.css","assets/devis-DqQdGmlY.js","assets/devis-remis-DqUpxrsI.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-Buth4ZzZ.js","assets/diagnostic-locks-D8VdjqO1.js","assets/diagnostics-au-trone-CcS1XSV4.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-D1btyBfF.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-BUDhwY48.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-BwG8j78k.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-DoyTHevl.js","assets/Encaissements-EX9QdAHl.js","assets/EnDirect-BgYpoj6Z.js","assets/enfants-B-4YzhFb.js","assets/Engagements-ByM8vKDt.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-CcC5qGz6.js","assets/engagements-du-mois-BYYiyToC.js","assets/EntreDeuxSeances-DnfGCytR.js","assets/envoi-de-la-piece-DYM1DGBj.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-BZbg2Qlr.js","assets/Equilibre-o-cwcUEW.js","assets/es-X8TxTHG-.js","assets/EtoileDeLAvent-Cg0FGkEF.js","assets/etoiles-pur-D8W59OJs.js","assets/Evaluation-DDbrYWcr.js","assets/facture-D-HncYu2.js","assets/Factures-Bs7AVZT_.js","assets/FenetreDeLAgent-qiv2j0N7.js","assets/FenetreDesCivilites-Dk7rB6_x.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-Btvc2qsr.js","assets/Fil-0K_3IebK.js","assets/finances-C8x7Mn4-.css","assets/fon-CMP-z5dE.js","assets/fon-pur-CgVkbJ8O.js","assets/Fournisseurs-5NHhOlfc.js","assets/fournisseurs-aExBB9ju.js","assets/foyer-smtjStBc.js","assets/gamme-payee-B5HxMGjp.js","assets/Gerard-D7Bxy-s-.js","assets/gerard-donnees-tdS0YjHL.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-Es6jsX6k.js","assets/gestes-du-dossier-DNEi4yRP.js","assets/GestesDuRendezVous-BfNv9NKT.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-DUkHxd1n.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-BtMgmKej.js","assets/ia-centre-BZ-v70S0.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-Bff3QKW2.js","assets/index.es-CnqWnZ5b.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-Cix_-Whq.js","assets/jspdf.es.min-DVrAFVJo.js","assets/JustePrix-CF1H-HMd.js","assets/kkiapay-CkqdewDr.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-DqlsZGv1.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-9cgDWy5Q.js","assets/Laboratoire-CKyK_fcM.js","assets/LaConsultation-4n_D1Skk.js","assets/LaConsultation-BT8xleRw.css","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-D7p9b1UC.js","assets/LaMargeReelle-CqrAbodb.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-CINmiOM8.js","assets/le-paiement-pur-7zIrR4pu.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-4ZfgVmjV.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LeDevisEnDirect-_DjMl3bP.js","assets/LePoint-B_HurXA0.css","assets/LePoint-DS8OeUhC.js","assets/les-paiements-Bz8bCsMq.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-DvipoLh-.js","assets/LettresAuDossier-CZPIu-Hg.js","assets/LienMndPay-vz3G6ZW3.js","assets/Marketing-BKO4thcC.js","assets/MarketingBranche-L8AmdLXl.js","assets/Marque-DTK9yszw.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-CHtgAwRd.js","assets/message-du-foyer-pur-Dk7td_7p.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-r_SgLRaY.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-Lmpty9rU.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-CO-IP4ZK.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-C8o2c1BV.js","assets/objectifs-M0Cwusi0.js","assets/Occupation-Bc1naq9S.js","assets/Occupation-DN4LWQ5V.css","assets/opale-omEftqBS.js","assets/opale-plafond-pur-DQJQGKvl.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-C078vMtD.js","assets/PaieParMtn-7wmF-JeB.js","assets/paliers-CNK1No49.js","assets/pannes-des-moyens-NMGtdpF0.js","assets/Parametres-BeL4M9vn.js","assets/parcours-BbdEuWRR.js","assets/Parrainages-CuzIHmvA.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-D1ahsHez.js","assets/pdf-BYLM9saM.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-BQunJYIU.js","assets/Personnel-BUvOdP_e.js","assets/photo-NBwFOBwl.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-CGcIUXzM.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-icJP1MJD.js","assets/Predictions-DpEG6Edt.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-BzUyhKqE.js","assets/Prets-DQXb4SU5.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-Bf5ntWLW.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-mz6LrA9o.js","assets/previsions-pur-BwfbDQ7B.js","assets/primes-de-seuil-pur-DwKhipM1.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-COO7WDEE.css","assets/projets-DC2a9fsM.js","assets/Projets-JhrDLlqE.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-D9d2-ZXl.js","assets/purify.es-BwoZCkIS.js","assets/qr-CkrLr-pU.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-grQqXiQv.js","assets/quiz-5qMPWZVi.js","assets/Rapport-Dxf3MAVt.js","assets/RattacherUneCarte-CkyKTCNs.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-B-_H6aWh.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-CLH-2ZpW.js","assets/regler-la-seance-serveur-B3KE-AWG.js","assets/regler-par-fedapay-pur-BPOrxZi4.js","assets/regler-S9Fff-ND.js","assets/releve-des-avis-CarFOlxj.js","assets/SalonFoyer-86RQRJ19.js","assets/sante-des-moyens-EqnIWkRc.js","assets/sceau-vfIQO_xJ.js","assets/secretariat-admin-CFW2QfnB.js","assets/Secretariat-BMZN54QJ.js","assets/Secretariat-Cy79Zw30.css","assets/seuils-BWMjAB4P.js","assets/seuils-DeJq-K_U.css","assets/Signatures-C-VRmTFd.js","assets/SignerUnPdf-AasqKGkS.js","assets/SonProchainRituel-C2mQa09o.js","assets/SonProchainRituel-DG_BqWZr.css","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-DOQTrreY.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-DEW3O4Du.js","assets/systeme-BT1eBXHN.css","assets/Tableau-BGVNr7qC.js","assets/tableau-de-bord-donnees-ZHYW0zhg.js","assets/temps-7roq4tOD.js","assets/Textes-DLpOzRbT.css","assets/Textes-GvlOmd98.js","assets/tiroirs-3uMSMluB.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-de-poche-yLoA5ecF.js","assets/tpe-Dlulut09.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-CBeMq6JR.js","assets/TraceDuMoyen-DYK3BdJu.js","assets/Tresorerie-CSh4vdLW.js","assets/Tresorerie-DZETscyM.css","assets/trone-CtSzXO3e.js","assets/trone-CVe5vcbK.css","assets/ui-6r7afU4A.js","assets/une-piece-un-message-iSfqsjAc.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-VRzTOBEO.js","assets/useClotureDuJour-XIX2S4xn.js","assets/vente-JgRCjpEv.css","assets/visios-CUWCc7Fm.js","assets/Vitrine-B2cnCHUr.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-DZPwROzA.js","assets/_contrat-CfBBaS3b.js","assets/_piece-CzzCsPA4.js","assets/_reuni-Dg4CAsXX.js","assets/_shared-PR5EYdVI.js","assets/_signature-BXKtAenc.js","assets/_ui-DArw8I-7.css","assets/_ui-DrizNSjd.js"];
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
