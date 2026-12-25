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
const BUILD = "20261225153148";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/abonnements-C0Pow2CF.js","assets/Abonnements-CMOl7tks.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-DwLVaLKi.js","assets/Acces-B71Ll6Er.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/afaire-D3UlQYf8.js","assets/AFaire-DksDyRFo.js","assets/agenda-pur-agrUOwFv.js","assets/Agents-CgH2--2Q.js","assets/agents-donnees-GRkdgSCe.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-Cqgw9zmy.css","assets/album-DcNwOU2F.js","assets/AlbumDeLaTete-D23A0pLK.js","assets/Analytics-B602Olc6.js","assets/App-BnPwBT1f.js","assets/Appels-B3eiQHCw.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-CR9NFkzR.js","assets/AtelierDesContenus-CYAInhJK.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-gu4kDGcz.js","assets/Aujourdhui-BLgcMjPk.js","assets/Aujourdhui-CA814B87.css","assets/Aujourdhui-DE5ri-Ka.js","assets/auth-dW6IFNLB.js","assets/avant-le-fauteuil-lecture-BDd9M0nh.js","assets/AvantLeFauteuil-BUwxYHPD.js","assets/avis-fiches-CXBhps_T.js","assets/avis-google-pont-BkoQvdan.js","assets/AvisGoogle-CY1G5RU4.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-DNJRh4u6.js","assets/BadgeSuggere-BxC_Vy9p.js","assets/besoins-M1UPiZ1f.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-Dqg-r1j4.js","assets/bilan-B-bfPYR0.css","assets/bilan-DxSF2q73.js","assets/BilanMensuel-BeSBlGBc.js","assets/Branches-ByPsDQMl.js","assets/bridges-DVrefSUb.js","assets/browser-BzBbrBKd.js","assets/BureauDOpale-BqBmfo-u.js","assets/BureauDOpale-F5NjeJZf.css","assets/cagnotte-eIlp9WBu.js","assets/Caisse-BmaS815d.css","assets/Caisse-DdwY6WaC.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DIEBov7z.js","assets/caisse-du-soir-KXl6aiIE.js","assets/caisse-fluide-pur-BrHT02LV.js","assets/Caisses-D3CZ-3x2.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-Bs5rSfPt.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-_TYN1rv1.js","assets/Carnet-B8Sr1Nus.js","assets/carte-C_X1y9WB.js","assets/carte-j3mrFVrn.css","assets/CarteModal-D6JNx92q.js","assets/CartesCadeaux-C2VUUWTo.js","assets/Catalogue-B-yW2bQT.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-CYQM-VJA.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-TksYH_sO.js","assets/Cercle-E54hot6T.js","assets/certificat-BA8YM1qR.js","assets/certificat-C8Z_aV6i.css","assets/certificats-coffre-D2ZkUffx.js","assets/chiffre-du-jour-pur-B2E54vQS.js","assets/ChiffreDesPrestations-C4e6-dSF.js","assets/classement-C64ML4G4.js","assets/Classement-DJHaR4vk.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-09bM7IVp.js","assets/ClotureDuTiroir-G-zXFqe_.js","assets/Coffre-Bhw-tOBp.js","assets/collecte-mtn-J85MT0lO.js","assets/components-BCTESdq8.js","assets/compte-courant-ByzulCEN.js","assets/compte-ipD48l2p.js","assets/CompteCourant-B6Kgq4tL.js","assets/Comptes-ek_V_9vS.js","assets/compteur-des-remises-pur-Bb4FLXwX.js","assets/Comptoir-FmWag67w.js","assets/consultation-BDiNXEdm.js","assets/consultation-DyMtnRqI.css","assets/consultations-rubis-B8tN_FFN.js","assets/Consultations-U07bSoLT.js","assets/ConsultationsVisios-Bci3kRLw.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-CnX7SYUo.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-BTzCAQHR.js","assets/Conversations-Bw7-_D3L.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-t_Byyg33.js","assets/currency-Cd0clE4P.js","assets/Customers-CmpCC3Bz.js","assets/Dashboard-5byxkjWd.js","assets/Dashboard-BTJPE8sY.css","assets/dates-CYhjwOcM.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-mXWCpj3D.js","assets/Demandes-Cd7U-FiB.js","assets/DepenseEnUnePhrase-B74QSn5B.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/Depenses-BrQzmfhd.js","assets/depenses-saisie-DX422iGl.js","assets/devis-7UTOxtO1.css","assets/devis-BxqLVO1b.js","assets/devis-remis-CPjseyUr.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-D7ORuxEI.js","assets/diagnostic-locks-CU6DbO4L.js","assets/diagnostics-au-trone-DpIdgPe3.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-CukUU_0b.js","assets/dictee-pur-j0FjZVcE.js","assets/Discussions-CgTWJttn.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-nKUeCOgJ.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-DJTDlwAU.js","assets/Encaissements-CCirX-j8.js","assets/EnDirect-CVrBtKdW.js","assets/enfants-dCBUNzFl.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-CdiyPQT8.js","assets/Engagements-DkTw-S02.js","assets/engagements-du-mois-BiIH_SbI.js","assets/EntreDeuxSeances-DouaTX69.js","assets/envoi-de-la-piece-BSauf2C7.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-BwRSWwLB.js","assets/Equilibre-JmcCmmqi.js","assets/es-DpXcFGPp.js","assets/EtoileDeLAvent-DUvRrNkV.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-DlzOjC1J.js","assets/facture-CMwS0ANZ.js","assets/Factures-j5Xs39aa.js","assets/FenetreDeLAgent-CKlj2Zdq.js","assets/FenetreDesCivilites-R9v5y_3J.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-CqFeSpMv.js","assets/Fil-hoBt4imF.js","assets/finances-C8x7Mn4-.css","assets/fon-D4Z8pSse.js","assets/fon-pur-CgVkbJ8O.js","assets/Fournisseurs-Dn7QmOOn.js","assets/fournisseurs-DSkAkqa9.js","assets/foyer-DsSpFZFB.js","assets/gamme-payee-BnjtXr6E.js","assets/Gerard-CUbNB_X_.js","assets/gerard-donnees-CPQZ1KTz.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-D1mUYGVD.js","assets/gestes-du-dossier-DiRSknVh.js","assets/GestesDuRendezVous-C4oTAbqt.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-BQeo6wn_.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-DAsTsvqQ.js","assets/ia-centre-HilcTKJI.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-Dr-jtTM5.js","assets/index.es-ydhC9lK6.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-zZJ9D2CM.js","assets/jspdf.es.min-Dc1qZmlM.js","assets/JustePrix-CBpKFo9H.js","assets/kkiapay-QZEw9GMa.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-CjEgjRvQ.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-CWm01lLh.js","assets/Laboratoire-D2n3xF22.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-DVx112KX.js","assets/LaFenetreDesPrix-BIQKzjIj.js","assets/LaFenetreDesPrix-BuF4obNk.css","assets/LaJournee-CFhvY49J.js","assets/LaJournee-rDrhyzWJ.css","assets/LaMargeReelle-BMxvgdwV.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-CAtYjVbX.js","assets/le-paiement-pur-D559Ql3x.js","assets/le-sceau-pur-QK-JF44I.js","assets/le-stock-pur-CmdlVHPc.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Ceo7jWoh.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-C6XVUpY2.js","assets/les-paiements-C9q_QSVz.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-DBvrQUO8.js","assets/LesRegles-Db_bMOcP.js","assets/LettresAuDossier-1cBckTTz.js","assets/Marketing-q3v-2kIX.js","assets/MarketingBranche-8UDhAsMx.js","assets/Marque-DCcunRhe.js","assets/memoire-des-prix-vGVJ6fnm.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-MW4cMsMu.js","assets/message-du-foyer-pur-DqECbIbq.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-DUw7Nf5h.js","assets/MonMois-BDpWZaWa.js","assets/MonMois-BLe9pkni.css","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-wtqnvSiK.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-DJrZG7a7.js","assets/objectifs-du-mois-DX2u7rHz.js","assets/Occupation-Bmd-zoR3.js","assets/Occupation-DN4LWQ5V.css","assets/opale-Btu-nczA.js","assets/opale-plafond-pur-oBJzircd.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-B-ITmXh7.js","assets/PaieParMtn-DAhyQATD.js","assets/paliers-CyKWdsdu.js","assets/pannes-des-moyens-Cg7Fpar0.js","assets/Parametres-qlr5XnDV.js","assets/parcours-CufEK5kL.js","assets/Parrainages-CQpbjQ3O.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-8QfcfHjp.js","assets/pdf-t-OBqbmf.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-DuzV7Mwj.js","assets/Personnel-BaCviQYE.js","assets/photo-B0sdc6Hr.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-Q0WbAbOe.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Pourboires-rNOSGh9E.js","assets/Predictions-Bn6BU6iD.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-wkfnaErE.js","assets/Prets-DhSo6ajA.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-C1DD3AZ4.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-B9oNk8yP.js","assets/previsions-pur-CI0TeiMl.js","assets/primes-de-seuil-pur-CJFdAvWB.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-Dnss5AFx.js","assets/Projets-COO7WDEE.css","assets/Projets-czTmcXJQ.js","assets/projets-DJRVEREe.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-BTAM4Udz.js","assets/purify.es-BwoZCkIS.js","assets/qr-C8IwJJte.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-C4ELtBTW.js","assets/quiz-5qMPWZVi.js","assets/Rapport-DIzDsFjM.js","assets/RattacherUneCarte-Cn7pDrd9.js","assets/Recommandations-U1snirxA.js","assets/reference-d-un-credit-Cv080WMh.js","assets/reference-d-un-credit-pur-CSGZf0EK.js","assets/regler-D6lVMcdf.css","assets/regler-DyyLSWZK.js","assets/regler-la-seance-Do5BliNS.js","assets/regler-la-seance-serveur-CpaSo-ue.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-DJF9gwxo.js","assets/Repas-Yvwwn6tu.js","assets/rubis-catalogue-pur-Dm_rKj0f.js","assets/rubis-effets-pur-Bv13gaGt.js","assets/rubis-fiches-pur-BiaE-ETF.js","assets/SalonFoyer-Ck3Owjra.js","assets/sante-des-moyens-DewDg2_u.js","assets/sceau-BzRIZgrT.js","assets/secretariat-admin-B9EYGcuu.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-Q6BFyKse.js","assets/seuils-DeJq-K_U.css","assets/seuils-WcvYzrYR.js","assets/Signatures-DpLXjMTL.js","assets/SignerUnPdf-BIUGtWxR.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProchainRituel-DLdRxLNb.js","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-DLHTylFE.js","assets/supabase-Bwq_Z6ZK.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-DDuSDTJm.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-D1EGjy1e.js","assets/systeme-BT1eBXHN.css","assets/Tableau-CyZl_PAU.js","assets/tableau-de-bord-donnees-B2LeZ5QR.js","assets/temps-CgW7S9hk.js","assets/Textes-DCW_iyWQ.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-sZU09W0F.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-aNElJyLu.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-fttigRyI.js","assets/tpe-kkiapay-BFgYSNbz.js","assets/tpe-kkiapay-pur-Cgi-qlre.js","assets/TpeDePoche-BeIpf4kw.js","assets/TraceDuMoyen-RpWNShUq.js","assets/Tresorerie-C7cv9DNU.js","assets/Tresorerie-DZETscyM.css","assets/trone-D7qiWVr5.js","assets/trone-NrD5LcxW.css","assets/ui-CmL63I0u.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-CAnQx1gL.js","assets/useClotureDuJour-yXFIjmkW.js","assets/vente-Q6PlPGgv.css","assets/visios-C7LRZAr8.js","assets/Vitrine-BO2qzSHt.js","assets/Vitrine-BWilTqQJ.css","assets/_admin-BCEs8BJK.js","assets/_contrat-wu63VsBr.js","assets/_piece-je2mITS-.js","assets/_reuni-DBAo1HbT.js","assets/_shared-aYU8qc7v.js","assets/_signature-BimSGLr8.js","assets/_ui-BDxikqFL.js","assets/_ui-DArw8I-7.css"];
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
