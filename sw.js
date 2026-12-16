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
const BUILD = "20261216160913";
const A_GARDER = ["./","assets/Abonnements-1S5bpuAr.js","assets/Abonnements-DTY7p2DH.css","assets/abonnements-L7EYZLAS.js","assets/Academie-lh7Jt3E2.js","assets/Acces-CniKEHI2.js","assets/accord-des-nouvelles-pur-BLdU6R1T.js","assets/adresse-de-la-caisse-pur-BBhtvEd3.js","assets/afaire-C5UPQkh2.js","assets/AFaire-Dg5GfKv-.js","assets/agenda-pur-agrUOwFv.js","assets/agents-donnees-DaVYgotp.js","assets/Agents-LEr6pgmX.css","assets/Agents-lxdvQB0a.js","assets/agents-maison-pur-CVfQfzK-.js","assets/album-BhRMNm_C.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-DnfLvjDG.js","assets/Analytics-ICUUH1q9.js","assets/App-V_pmRJ7d.js","assets/Appels-1vY4DVXE.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-B-EB0fK3.js","assets/Assistants-CKuDhoa_.css","assets/AtelierDesContenus-C8v5oZIC.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-70wciSmZ.js","assets/Aujourdhui-Cm23Jxc6.js","assets/Aujourdhui-DzQf3qIp.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-CbzONA_z.js","assets/avant-le-fauteuil-lecture-hEPchYuy.js","assets/AvantLeFauteuil-CrXzi8__.js","assets/avis-fiches-DX_vI7bl.js","assets/avis-google-pont-Clja9bKt.js","assets/AvisGoogle-CnMM79HN.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-Zku81mvh.js","assets/BadgeSuggere-DUBFOv7j.js","assets/besoins-qMx34c4O.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/BesoinsEtRegles-CejQE72b.js","assets/bilan-B-bfPYR0.css","assets/bilan-CfLkM5vb.js","assets/BilanMensuel-BdxG2TnW.js","assets/Branches-D2RLSYYh.js","assets/bridges-wkpxDcQ7.js","assets/browser-BzBbrBKd.js","assets/cagnotte-C_DObcZy.js","assets/Caisse-BmaS815d.css","assets/Caisse-DIR2pkGJ.js","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DgftBWJc.js","assets/caisse-du-soir-B1cQqEea.js","assets/caisse-fluide-pur-cM_ijfBv.js","assets/Caisses-9ui2TkMb.js","assets/Calendrier-B4vPeqDG.js","assets/Calendrier-BiJY9Wdf.css","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-_fgvzeGe.js","assets/Carnet-BkcLfS2t.js","assets/carte-XPOodH5Y.js","assets/carte-_W_-xBPj.css","assets/CarteModal-DMRZD3Vl.js","assets/CartesCadeaux-CKqjs_o6.js","assets/Catalogue-BNka1ooC.js","assets/catalogue-pur-iba9InCO.js","assets/ce-qu-elle-prend-pur-BynXa2GZ.js","assets/ce-que-savait-la-fenetre-pur-BtO778EO.js","assets/CentreDeCommande-COjz9f_m.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-BJBvrrQt.js","assets/certificat-D_UPEoYb.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-Bk6MuuGm.js","assets/ChiffreDesPrestations-DtB6k6kl.js","assets/classement-CIdq6B6O.js","assets/Classement-D9G-DkgI.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-CyfNIgAX.js","assets/cloture-du-jour-DbWQTqd8.js","assets/ClotureDuTiroir-BRt8ifMz.js","assets/Coffre-DEp05p1w.js","assets/collecte-mtn-CAtCTnlp.js","assets/components-B8BVlVVT.js","assets/compte-CK6VIkhW.js","assets/compte-courant-ByzulCEN.js","assets/CompteCourant-B10-JX76.js","assets/Comptes-C7PaVuJR.js","assets/compteur-des-remises-pur-DeUs4EAr.js","assets/Comptoir-BUXJFF8p.js","assets/consultation-CkjVaIcg.js","assets/consultation-CRW6QcWf.css","assets/Consultations-DSvJb0c2.js","assets/ConsultationsVisios-0dDC2B0m.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-DDHYXpvF.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse-u-L5JQ2h.js","assets/Conversations-CWn-aQMN.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-Pgl6u8B3.js","assets/currency-Cd0clE4P.js","assets/Customers-BxoYiqfh.js","assets/Dashboard-B63Xn505.js","assets/Dashboard-BTJPE8sY.css","assets/dates-C827LF9B.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-DeLIfQTR.js","assets/Demandes-DOQytnC8.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-hSHbkkGi.js","assets/Depenses-DUaKlYl4.js","assets/depenses-saisie-DjfesZYr.js","assets/devis-BnAZuwJS.js","assets/devis-D-h_DLBj.css","assets/devis-remis-BJFgDzwn.js","assets/devise-fon-DX3P0bG4.woff2","assets/diagnostic-locks-BFpxJkPQ.js","assets/diagnostics-au-trone-C4anmTeV.js","assets/Dictee-Biz-ueyg.js","assets/Dictee-C-pUYYFA.css","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-VAa1Qx5G.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-DsvUY0SX.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-Ar0zH1AK.js","assets/Encaissements-C40A7IBE.js","assets/EnDirect-BL6dUgxW.js","assets/enfants-BYVTHkB_.js","assets/Engagements-BbYuj50X.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-C6XeVOyW.js","assets/engagements-du-mois-Ca5KhM-0.js","assets/EntreDeuxSeances-foI2A7yT.js","assets/envoi-de-la-piece-4sUVlMAf.js","assets/Equilibre-CVKLMWNx.css","assets/Equilibre-CXNo604R.js","assets/equilibre-du-dirigeant-CRZ8AA9j.js","assets/es-CO9wp_oS.js","assets/EtoileDeLAvent-CXzfTooU.js","assets/etoiles-pur-BWC0lHaJ.js","assets/Evaluation-BeXZY9XS.js","assets/facture-BBaHyayn.js","assets/Factures-C4owkQqR.js","assets/FenetreDeLAgent-BJ9eJp39.js","assets/FenetreDesCivilites-CuaqxSrd.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-BZGwfotF.js","assets/Fil-BW81i8-w.js","assets/finances-C8x7Mn4-.css","assets/fon-Dawno9Dq.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-DKfMhdsB.js","assets/Fournisseurs-PjK1MoBj.js","assets/foyer-YS4e1lC2.js","assets/gamme-payee-DLa4ktFz.js","assets/gerard-donnees-BwnLOxCH.js","assets/Gerard-DrUsxR5L.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-CecNfnu_.js","assets/gestes-du-dossier-DLwWFVNu.js","assets/GestesDuRendezVous-CERI53RO.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-DzcsWqPI.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-I7SUcxBY.js","assets/ia-centre-BuADbPKK.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-DjcZ-X1y.js","assets/index.es-C7hILRyx.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-zfmJSuz5.js","assets/jspdf.es.min-BBLSnAcH.js","assets/JustePrix-ChKkBBg3.js","assets/kkiapay-BWdoij34.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-CExcLZ_t.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-COQADob1.js","assets/Laboratoire-fre8fVBP.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-C00rRSow.js","assets/LaMargeReelle-6KdD0hpL.js","assets/LaMargeReelle-DRHxd51H.css","assets/le-caissier-pur-CWa4XkBe.js","assets/le-paiement-pur-Bm6sR2YK.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-br3viPNv.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-C0UWh4T4.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LePoint-B_HurXA0.css","assets/LePoint-WF3iSB3M.js","assets/les-paiements-BKNtXr-g.js","assets/LesPaiements-C9cEZlne.css","assets/LesPaiements-D8lZOpH4.js","assets/LettresAuDossier-gw2ybEen.js","assets/LienMndPay-CJNTDSpE.js","assets/Marketing-McwPwEQh.js","assets/MarketingBranche-B89srhFx.js","assets/Marque-BledtHYW.js","assets/MesPourboires-C7GD7H6S.js","assets/MesPourboires-CENjelyb.css","assets/message-du-foyer-pur-CykB45vf.js","assets/MesTaches-B-eT6rtH.js","assets/MesTaches-Cc4XUDf6.css","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-DsvD71AV.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-DDGTIUXM.js","assets/objectifs-B-BZ9vUm.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-DNla5xHA.js","assets/Occupation-D5mo2xYR.js","assets/Occupation-DN4LWQ5V.css","assets/opale-ahrYGsIt.js","assets/opale-plafond-pur-dvnvCigt.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-DUIomT1G.js","assets/PaieParMtn-BLt8w2wG.js","assets/paliers-DhF4wd7-.js","assets/pannes-des-moyens-ix2ILCte.js","assets/Parametres-DdVh2CKQ.js","assets/parcours-CZFHFnUM.js","assets/Parrainages-gAHAPB_6.css","assets/Parrainages-pbnatCKn.js","assets/PassageAvantLeFauteuil-C1a5-zsl.js","assets/pdf-Djew5C-1.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-CsnyZp8R.js","assets/Personnel-C3Th9-NK.js","assets/photo-Bv7j2lCA.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-B2elrvx5.js","assets/Pourboires-BPfbeFA9.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-Dwlv_8SW.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-B3YCXZP-.js","assets/Prets-DEDUX7o2.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/PrevisionDuMois-Dt3GHaVa.js","assets/Previsions-9BU2Vg1T.css","assets/Previsions-BdR2E_Pn.js","assets/previsions-pur-CJePV0nX.js","assets/primes-de-seuil-pur-B5Etuac4.js","assets/processus-pur-BQfB0v1T.js","assets/Projets-Bj2fVfUk.js","assets/Projets-COO7WDEE.css","assets/projets-DBuYuaar.js","assets/projets-pur-2fUYbQuM.js","assets/protocoles-DUDn-OW1.js","assets/purify.es-BwoZCkIS.js","assets/qr-BTvH-gfU.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-C7NZGmq4.js","assets/quiz-5qMPWZVi.js","assets/Rapport-DV-bnriL.js","assets/RattacherUneCarte-BsFDOmRN.js","assets/Recommandations-Cq9HKJ6V.js","assets/regler-D6lVMcdf.css","assets/regler-DodB9xqU.js","assets/regler-la-seance-DuhSeuBT.js","assets/regler-la-seance-serveur-B3KE-AWG.js","assets/regler-par-fedapay-pur-B90qWdNt.js","assets/releve-des-avis-BxExnSgR.js","assets/SalonFoyer-Dt4f1E5f.js","assets/sante-des-moyens-B73KoEAi.js","assets/sceau-DIkAQ4bL.js","assets/secretariat-admin-BpUUgchI.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-W6GGihvK.js","assets/seuils-BDt7J58X.js","assets/seuils-DeJq-K_U.css","assets/Signatures-42qqibED.js","assets/SignerUnPdf-BXmAdUbg.js","assets/SonProchainRituel-CDmZeB8M.js","assets/SonProchainRituel-CGzCVzeD.css","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/synthese-graphes-pur-d_uku1W5.js","assets/Synthese-gUMsk9SW.js","assets/SyntheseGraphes-DZgARpQf.js","assets/systeme-BT1eBXHN.css","assets/Tableau-BY_Eu5jN.js","assets/tableau-de-bord-donnees-BkCUeGek.js","assets/temps-BE8plC_6.js","assets/Textes-DLpOzRbT.css","assets/Textes-DR7FSfi1.js","assets/tiroirs-CEgzgKu8.js","assets/tiroirs-CkDzpGy0.css","assets/tpe-BW3AC83n.js","assets/tpe-Cnj9g24r.css","assets/tpe-de-poche-BLYRTjRu.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-C12Ke7I3.js","assets/TraceDuMoyen-ZikshnHj.js","assets/Tresorerie-DH-tfd4Q.js","assets/Tresorerie-DZETscyM.css","assets/trone-Dum5lRGN.js","assets/trone-ELV82omE.css","assets/ui-DM4nxkPf.js","assets/une-piece-un-message-QrCZvTYp.js","assets/une-seule-porte-pur-BS88h1X8.js","assets/useAudiences-z8zEnrnp.js","assets/useClotureDuJour-B73BG2mu.js","assets/vente-JgRCjpEv.css","assets/visios-BpYqkX7U.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-DNaoESYu.js","assets/_admin-DASw2kNE.js","assets/_contrat-DBsRfC8F.js","assets/_piece-Dp_wBbR2.js","assets/_reuni-DrB1W6UZ.js","assets/_shared-Bkd5H7AQ.js","assets/_signature-CjZOkVjQ.js","assets/_ui-CRSMQDO_.js","assets/_ui-DArw8I-7.css"];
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
