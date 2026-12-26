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
const BUILD = "20261226080305";
const A_GARDER = ["./","assets/a-ranger-pur-Bk_dwRly.js","assets/abonnements-DlAstKs5.js","assets/Abonnements-Dqcj8T95.js","assets/Abonnements-DTY7p2DH.css","assets/Academie-CyEFwAXx.js","assets/Acces-Cpbb3uAW.js","assets/accord-des-nouvelles-pur-DLEAQuwL.js","assets/adresse-de-la-caisse-pur-BLx4ZDi3.js","assets/afaire-B06ubbXF.js","assets/AFaire-BbyF9nER.js","assets/agenda-pur-agrUOwFv.js","assets/agents-donnees-czjMewsK.js","assets/Agents-g6SQSAQJ.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/album-CKcy0XPQ.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-8aion_9n.js","assets/Analytics-DhF7WEVg.js","assets/App-CPCP_0b8.js","assets/Appels-BHRIghTf.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-LKn9poYL.js","assets/AtelierDesContenus-D1UQ-8PQ.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-D2pYvC_6.js","assets/Aujourdhui-CA814B87.css","assets/Aujourdhui-CkKGku8g.js","assets/Aujourdhui-D0J_hoKq.js","assets/auth-wled_4oi.js","assets/avant-le-fauteuil-lecture-ZnZYtFCs.js","assets/AvantLeFauteuil-ThsagnTJ.js","assets/avis-fiches-6RCMrzuI.js","assets/avis-google-pont-Y4Dp3xBb.js","assets/AvisGoogle-DaPXfwX9.css","assets/AvisGoogle-DRIKCM6G.js","assets/BadgeEssai-CRoor5is.js","assets/BadgeSuggere-DZ2a2tdr.js","assets/besoins-C8I5gG2W.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-MNyfBGj_.js","assets/bilan-B-bfPYR0.css","assets/bilan-DOIs6bko.js","assets/BilanMensuel-DZ9nRh_T.js","assets/Branches-Bpj5z84n.js","assets/bridges-BGXp0I3W.js","assets/browser-BzBbrBKd.js","assets/BureauDOpale-B-K79OlN.js","assets/BureauDOpale-F5NjeJZf.css","assets/cagnotte-Dke0A0fm.js","assets/Caisse-BmaS815d.css","assets/Caisse-CZNER8RX.js","assets/caisse-du-jour-pur-BYux90PV.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-soir-Bd6P4VUd.js","assets/caisse-fluide-pur--WLgMEVq.js","assets/Caisses-rHRbQKZI.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-BMLL5sPS.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-CBkt0XRv.js","assets/Carnet-CqxV5b1I.js","assets/carte-Dy7VxIWl.js","assets/carte-j3mrFVrn.css","assets/CarteModal-CdX_eoYa.js","assets/CartesCadeaux-CLpO_2_g.js","assets/Catalogue-CckpipqQ.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-bmUNzdxu.js","assets/ce-que-savait-la-fenetre-pur-Sq8umVxM.js","assets/CentreDeCommande-Du8kyJhp.css","assets/CentreDeCommande-M5gai0a9.js","assets/Cercle-iaqmT94v.js","assets/certificat-C8Z_aV6i.css","assets/certificat-Dm08anfH.js","assets/certificats-coffre-D2ZkUffx.js","assets/chiffre-du-jour-pur-DTbUYppq.js","assets/ChiffreDesPrestations-CYaG1HUA.js","assets/Classement-CzC_9XlG.js","assets/classement-DidbD3OC.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-CuO15rQo.js","assets/ClotureDuTiroir-D90Is3g5.js","assets/Coffre-CF0pUpeY.js","assets/collecte-mtn-CKrrP4VN.js","assets/components-BHYGPi8R.js","assets/compte-courant-ByzulCEN.js","assets/compte-jiK4otft.js","assets/CompteCourant-DuVOHJq-.js","assets/Comptes-BtsSwRKu.js","assets/compteur-des-remises-pur-uP8ltsuG.js","assets/Comptoir-BoGKci8e.js","assets/consultation-DFL1Dgwu.js","assets/consultation-DyMtnRqI.css","assets/Consultations-CLRA35Bv.js","assets/consultations-rubis-BEjCh9V8.js","assets/ConsultationsVisios-BPMkavEX.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-vAyA2-hz.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-Dc5DfYo3.js","assets/Conversations-D4WwB5Zo.css","assets/Conversations-e5FU4EYZ.js","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-BqBu3TCM.js","assets/currency-Cd0clE4P.js","assets/Customers-DSHnlUFe.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DmL1FYES.js","assets/dates-CzOlVDg9.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-Ci6Ms3Z6.js","assets/Demandes-Ce1d0Rlu.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-CLjpg1Ut.js","assets/Depenses-cA4rKsF8.js","assets/depenses-saisie-BJjWu80W.js","assets/devis-7UTOxtO1.css","assets/devis-DFGHJ4gT.js","assets/devis-remis-CPJu_yd_.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-xkKmSay1.js","assets/diagnostic-locks-Dl-aBm_6.js","assets/diagnostics-au-trone-C0tZQbRG.js","assets/Dictee-Cdur-Msk.css","assets/Dictee-DOfg29Bb.js","assets/dictee-pur-j0FjZVcE.js","assets/Discussions-BZei6TBR.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-1aoU6WKL.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-DaC1aEr_.js","assets/Encaissements-muTHzitk.js","assets/EnDirect-iSfl0cYF.js","assets/enfants-BcVFkNN8.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-DhokqH1w.js","assets/engagements-du-mois--i2xLIwL.js","assets/Engagements-K_4OL2El.js","assets/EntreDeuxSeances-BEegJHwh.js","assets/envoi-de-la-piece-DELJxzfv.js","assets/Equilibre-CLG3Vu0x.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-g-0JNIc-.js","assets/es-CjpWmCDH.js","assets/EtoileDeLAvent-DHMfs40r.js","assets/etoiles-pur-mV5wezHG.js","assets/Evaluation-Cj8AEt_G.js","assets/facture-BmAPdRMy.js","assets/Factures-BoFms89Z.js","assets/FenetreDeLAgent-Ce5MOAD0.js","assets/FenetreDesCivilites-qMaxmNiD.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-BediI-Ny.js","assets/Fil-Vpimyw9I.js","assets/finances-C8x7Mn4-.css","assets/fon-DqPBhRLz.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-1kvxILg6.js","assets/Fournisseurs-DI6W8Cxl.js","assets/foyer-CTafDGEO.js","assets/gamme-payee-CwU73HR-.js","assets/gerard-donnees-BUGVFZfq.js","assets/Gerard-DUXBSOk6.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-BddEmdIr.js","assets/gestes-du-dossier-BYaj2oEb.js","assets/GestesDuRendezVous-C5TarRSD.js","assets/groupes-de-facture-pur-A5rCqKu5.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-BasJr0gv.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-BFkDUi34.js","assets/ia-centre-DttbvHtQ.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-iAwwlUYi.js","assets/index.es-BS48xQN8.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-BSnG6HKx.js","assets/jspdf.es.min-Cb-gg-Hw.js","assets/JustePrix-ZLChR6GJ.js","assets/kkiapay-BcbcKrBv.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-CHyhULPn.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-BHWi42ui.js","assets/Laboratoire-DBn8veQE.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-dp9d9TXe.js","assets/LaFenetreDesPrix-BuF4obNk.css","assets/LaFenetreDesPrix-DS7ggXKT.js","assets/LaJournee-BDiksgFG.js","assets/LaJournee-rDrhyzWJ.css","assets/LaMargeReelle-BO2T-Id1.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-aPpnJmgE.js","assets/le-paiement-pur-BugsKGKM.js","assets/le-sceau-pur-QK-JF44I.js","assets/le-stock-pur-Bs1MhUXe.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-7xiJ0JES.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-BM0leIU0.js","assets/LePoint-B_HurXA0.css","assets/les-paiements-fLuRQ4A_.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-DXgbz6rA.js","assets/LesRegles-DZhx9xAF.js","assets/LettresAuDossier-CrH6Ip_5.js","assets/Marketing-HVFdEa8D.js","assets/MarketingBranche-Dhsv-vmZ.js","assets/Marque-D49pmidU.js","assets/memoire-des-prix-CC_WoH-t.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-Oeum18_j.js","assets/message-du-foyer-pur-BjIAEcUO.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-GeRCX2S8.js","assets/MonMois-BLe9pkni.css","assets/MonMois-bXntO6uG.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-wNh07VvR.js","assets/objectifs-B8iqsG67.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-5QhpMWNa.js","assets/Occupation-DHTKOL0N.js","assets/Occupation-DN4LWQ5V.css","assets/opale-Bc3TnKyl.js","assets/opale-plafond-pur-BBXphcos.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-C7tF6A1b.js","assets/PaieParMtn-SbTmXcrg.js","assets/paliers-BNPTVixZ.js","assets/pannes-des-moyens-HexPCQiz.js","assets/Parametres-EfE-0AQd.js","assets/parcours-DmyJAzCO.js","assets/Parrainages-DN3jn67R.js","assets/Parrainages-gAHAPB_6.css","assets/PassageAvantLeFauteuil-CjGmodmy.js","assets/pdf-B2BmfFz3.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-QChzkh6J.js","assets/Personnel-CvjuIOWX.js","assets/photo-DzXkX9JY.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-PtHAtCXC.js","assets/Pourboires-BWkSJOTl.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-CLbQi7Ob.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-BvVMC5Oh.js","assets/Prets-CfvrFP1C.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-Dah-q5GU.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-B0NtRY-N.js","assets/previsions-pur-DKedPDxQ.js","assets/primes-de-seuil-pur-BZQDKsv6.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-GoJVsw2H.js","assets/Projets-COO7WDEE.css","assets/projets-Del8FiFK.js","assets/Projets-GzJQb9Yu.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-CDF4Zy65.js","assets/purify.es-BwoZCkIS.js","assets/qr-JfNOq-Dg.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-CP8FGZv3.js","assets/quiz-5qMPWZVi.js","assets/Rapport-DsfbdfNO.js","assets/RattacherUneCarte-BHbOJsNX.js","assets/Recommandations-Bze8NKuL.js","assets/reference-d-un-credit-pur-BZ-KjCLY.js","assets/reference-d-un-credit-t6qvOlKh.js","assets/regler-CAcpsydh.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-serveur-CpaSo-ue.js","assets/regler-la-seance-tyIYR7F6.js","assets/regler-par-fedapay-pur-CCmPSyYn.js","assets/releve-des-avis-C3QKOxbL.js","assets/Repas-Nxg_SWgB.js","assets/rubis-catalogue-pur-Dm_rKj0f.js","assets/rubis-effets-pur-4Imf96u1.js","assets/rubis-fiches-pur-CY5n9ja7.js","assets/SalonFoyer-ChKgl8q9.js","assets/sante-des-moyens-BKbkrEb3.js","assets/sceau-D9Kff4Or.js","assets/secretariat-admin-R7IF21-h.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-YZAo0PfO.js","assets/seuils-DCFfA24L.js","assets/seuils-DeJq-K_U.css","assets/Signatures-CupyONKE.js","assets/SignerUnPdf-qQy6DUEq.js","assets/SonProchainRituel-Q91p1Dk9.js","assets/SonProchainRituel-rwPrJFN1.css","assets/SonProgramme-BjVt4RRB.css","assets/SonProgramme-Dt4A_hvr.js","assets/supabase-Bwq_Z6ZK.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-BwqXxaQo.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-DcriIiiX.js","assets/systeme-BT1eBXHN.css","assets/Tableau-B0Ox7i3Q.js","assets/tableau-de-bord-donnees-BLV3AP7l.js","assets/temps-CQPy4nx4.js","assets/Textes-DL5qQ2_E.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-JPhjoVmH.js","assets/tpe-Cnj9g24r.css","assets/tpe-DdXc8i8h.js","assets/tpe-de-poche-o0NPVs31.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-Dy713tRV.js","assets/tpe-kkiapay-pur-Cgi-qlre.js","assets/TpeDePoche-CpxO-tZF.js","assets/TraceDuMoyen-CVRvRI7t.js","assets/Tresorerie-BRSdwWMu.js","assets/Tresorerie-DZETscyM.css","assets/trone-NrD5LcxW.css","assets/trone-pnJsEr6O.js","assets/ui-DIaoJzb2.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-e3mog_bj.js","assets/useClotureDuJour-MdbDatn2.js","assets/vente-Ch4tUC71.css","assets/visios-_SbOb62C.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-DPBct0c8.js","assets/_admin-Bijr3sct.js","assets/_contrat-Bh-MISvs.js","assets/_piece-W-DdEm_q.js","assets/_reuni-qQAb36Jk.js","assets/_shared-D2u-D8jc.js","assets/_signature-cDxg6ACA.js","assets/_ui-B9OnEs2-.css","assets/_ui-CsDX0e9Q.js"];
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
