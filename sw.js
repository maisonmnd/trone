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
const BUILD = "20261218162835";
const A_GARDER = ["./","assets/Abonnements-DTY7p2DH.css","assets/abonnements-DtYci7Vn.js","assets/Abonnements-y8R8NOWd.js","assets/Academie-C2cgVyOZ.js","assets/Acces-Clg59CIr.js","assets/accord-des-nouvelles-pur-C_Lj1Dr_.js","assets/adresse-de-la-caisse-pur-DTK0ouHz.js","assets/AFaire-BcJ8cLi3.js","assets/afaire-CU740TLu.js","assets/agenda-pur-agrUOwFv.js","assets/agents-donnees-BvzGp3Fo.js","assets/Agents-LEr6pgmX.css","assets/agents-maison-pur-CVfQfzK-.js","assets/Agents-x5rkJqmy.js","assets/album-BnmTWdED.js","assets/album-Cqgw9zmy.css","assets/AlbumDeLaTete-1XEwxihj.js","assets/Analytics-CG57Z0Fr.js","assets/App-DEMnSF1L.js","assets/Appels-DCRga-3K.js","assets/arrivee-pure-DULmgjT7.js","assets/asset-C3YTuUEK.js","assets/Assistants-CKuDhoa_.css","assets/Assistants-CpWkFBHT.js","assets/AtelierDesContenus-C9lES25k.js","assets/AtelierDesContenus-D3-p6F2A.css","assets/Audience-BxprB0-O.js","assets/Aujourdhui-CaRnZs-g.js","assets/Aujourdhui-CitVop5v.js","assets/Aujourdhui-hDgMRlk9.css","assets/auth-BekuAVzs.js","assets/avant-le-fauteuil-lecture-BxNHXCVn.js","assets/AvantLeFauteuil-DqyxX_rI.js","assets/avis-fiches-COC290lS.js","assets/avis-google-pont-DCDL9R8D.js","assets/AvisGoogle-BvycGU9w.js","assets/AvisGoogle-DaPXfwX9.css","assets/BadgeEssai-D6_mVhEs.js","assets/BadgeSuggere-B9Ynvfz5.js","assets/besoins-BNUB-y1_.js","assets/BesoinsEtRegles-B9bAh58s.js","assets/BesoinsEtRegles-BLwxGVV5.css","assets/bilan-B-bfPYR0.css","assets/bilan-Bq5nzoKy.js","assets/BilanMensuel-fSuLgbgt.js","assets/Branches-D6AXTNxN.js","assets/bridges-UgLDhT2M.js","assets/browser-BzBbrBKd.js","assets/cagnotte-BXJuct8w.js","assets/Caisse-BmaS815d.css","assets/caisse-du-jour-pur-C6vPx-E_.css","assets/caisse-du-jour-pur-DZyHStxe.js","assets/caisse-du-soir-B4ukpjuZ.js","assets/Caisse-DZuNtHFK.js","assets/caisse-fluide-pur-D3LTgi7M.js","assets/Caisses-DouvbYRx.js","assets/Calendrier-BiJY9Wdf.css","assets/Calendrier-D7fvymfu.js","assets/calendrier-_AQHqfzO.js","assets/campagnes-pur-BUwKXCSN.js","assets/Carnet-Wf6AZ7iP.js","assets/carte-Bcjnz8UV.js","assets/carte-_W_-xBPj.css","assets/CarteModal-ChxdkMLp.js","assets/CartesCadeaux-BSQVTuhz.js","assets/catalogue-pur-iba9InCO.js","assets/Catalogue-ZCmWqr_v.js","assets/ce-qu-elle-prend-pur-CzECxGOn.js","assets/ce-que-savait-la-fenetre-pur-CEAzmevZ.js","assets/CentreDeCommande-CZ_46GmG.js","assets/CentreDeCommande-Du8kyJhp.css","assets/Cercle-DvRu5h0I.js","assets/certificat-Cti9NpFm.js","assets/certificat-zvlciltM.css","assets/certificats-coffre-CevZB01i.js","assets/chiffre-du-jour-pur-B21RaIRn.js","assets/ChiffreDesPrestations-BUsodBTM.js","assets/Classement-CLKI_e8A.js","assets/classement-Dn312u__.js","assets/classement-pur-DgNYRo7t.js","assets/classement-T9x-HPwd.css","assets/client-mujsZoL7.js","assets/cloture-du-jour-LbVAMVqs.js","assets/ClotureDuTiroir-D3_aWJDe.js","assets/Coffre-nN8GBuDD.js","assets/collecte-mtn-B78BVhQT.js","assets/components-BIbnyND6.js","assets/compte-courant-ByzulCEN.js","assets/compte-PLkjQmL-.js","assets/CompteCourant-D2r_GPFX.js","assets/Comptes-DGtdpkKp.js","assets/compteur-des-remises-pur-tNG2yPjM.js","assets/Comptoir-CLieu2s3.js","assets/consultation-CfIBSRgq.js","assets/consultation-CRW6QcWf.css","assets/Consultations-Dr81ZlaR.js","assets/ConsultationsVisios-BmZGEzC1.js","assets/ConsultationsVisios-DiE-2_mG.css","assets/consultNotes-B4QEApR9.js","assets/contenu-D9PKIu9x.js","assets/contexte-de-la-reponse--xyVujDd.js","assets/Conversations-CkPCu_eX.js","assets/Conversations-D4WwB5Zo.css","assets/cormorant-italique-latin-C-nL33vl.woff2","assets/cormorant-italique-latin-ext-PWzi_-0y.woff2","assets/cormorant-latin-CUoBjw-S.woff2","assets/cormorant-latin-ext-ltf1AbuM.woff2","assets/Creances-tqwpLoy0.js","assets/currency-Cd0clE4P.js","assets/Customers-CizqTAvL.js","assets/Dashboard-BTJPE8sY.css","assets/Dashboard-DO8xNINn.js","assets/dates-nMOxAEyJ.js","assets/DemanderAPerle-BD5NgCRN.css","assets/DemanderAPerle-BtcsYlKu.js","assets/Demandes-BKX6SlI_.js","assets/DepenseEnUnePhrase-BIGRlGqP.css","assets/DepenseEnUnePhrase-CtsbpJJK.js","assets/Depenses-BAGcLs4a.js","assets/depenses-saisie-C9XOY48O.js","assets/devis-7UTOxtO1.css","assets/devis-CBpU_J6d.js","assets/devis-remis-YteSu2oP.js","assets/devise-fon-DX3P0bG4.woff2","assets/DevisEnDirect-DInHQxYF.js","assets/diagnostic-locks-B6TYo3aE.js","assets/diagnostics-au-trone-DbBVJAbt.js","assets/Dictee-C-pUYYFA.css","assets/Dictee-D4rSIM0S.js","assets/dictee-pur-CCHsaBEN.js","assets/Discussions-Bn_Azq3B.js","assets/dist-9vv0te18.js","assets/DOuEllesViennent-DhYzhugb.js","assets/DOuEllesViennent-SWxLqQGk.css","assets/echappe-html-pur-gEhHOM07.js","assets/EditeurDesOffres-CFGbHmA8.js","assets/Encaissements-ZCIVnqGv.js","assets/EnDirect-CiwTP45S.js","assets/enfants-FhU_tVWl.js","assets/Engagements-BotOHcfB.js","assets/Engagements-Cj5S9MhG.css","assets/engagements-coffre-Cn2AzX5x.js","assets/engagements-du-mois-CiDyxhV8.js","assets/EntreDeuxSeances-BjfxJj0D.js","assets/envoi-de-la-piece-D64EE52O.js","assets/Equilibre-C32-Gb8E.js","assets/Equilibre-CVKLMWNx.css","assets/equilibre-du-dirigeant-C4DuNZgf.js","assets/es-B--B5yvN.js","assets/EtoileDeLAvent-BOKXy29L.js","assets/etoiles-pur-D8W59OJs.js","assets/Evaluation-DUnmenkF.js","assets/facture-E-pFsNNy.js","assets/Factures-CXfFVYVj.js","assets/FenetreDeLAgent-BSmEImCV.js","assets/FenetreDesCivilites-CXTdqTut.js","assets/FenetreDesCivilites-zfNk1aak.css","assets/FenetreDuPoint-BraEcOJX.js","assets/Fil-YBFXPT_g.js","assets/finances-C8x7Mn4-.css","assets/fon-BnNP5IOT.js","assets/fon-pur-CgVkbJ8O.js","assets/fournisseurs-DFUn_5lE.js","assets/Fournisseurs-NVQ57cVA.js","assets/foyer-zasK5P6F.js","assets/gamme-payee-DsvruP1r.js","assets/Gerard-Cssa3rSg.js","assets/gerard-donnees-2XvYUd-F.js","assets/Gerard-JFf4T7P8.css","assets/gestes-conversation-Dr8qNLbW.js","assets/gestes-du-dossier-DxoPVovw.js","assets/GestesDuRendezVous-BkvDcHyR.js","assets/heures-des-rappels-pur-BWJPB8OP.js","assets/HomeRituals-BggrXRsh.js","assets/html2canvas.esm-QH1iLAAe.js","assets/ia-atelier-CpkweKbS.js","assets/ia-centre-BSPTrgy2.js","assets/ia-diagnostic-pur-C5DltYi8.js","assets/ia-marque-pur-C5lSdGpx.js","assets/ia-recu-pur-BKEx53GE.js","assets/ia-tableau-pur-CrUhDlYN.js","assets/identite-DWUKqDlq.js","assets/index.es-5TeKMAUz.js","assets/jost-latin-ext-BDUtSsKd.woff2","assets/jost-latin-ObQm3Zd1.woff2","assets/Journal-DkptsEym.js","assets/jspdf.es.min-DjqvYW4a.js","assets/JustePrix-BAPQOTsp.js","assets/kkiapay-BuzMNJPz.js","assets/kkiapay-widget-CgvmrgJz.js","assets/l-equipe-voit-son-mois-pur-DVsDYiS8.js","assets/la-dime-pur-DmRnZP7x.js","assets/la-gamme-au-bon-moment-BrxXsOF8.js","assets/Laboratoire-B2VmZ5-n.js","assets/LaConsultation-BT8xleRw.css","assets/LaConsultation-CqUbFXDF.js","assets/LaJournee-Bn_G0HCt.css","assets/LaJournee-Qs0RbJZx.js","assets/LaMargeReelle-DRHxd51H.css","assets/LaMargeReelle-D_1R1iY_.js","assets/le-caissier-pur-DcAnwqlE.js","assets/le-paiement-pur-CistBJdg.js","assets/le-sceau-pur-3BLk1Tpf.js","assets/le-stock-pur-CIpj2Uju.js","assets/lecture-entiere-C6weYwlf.js","assets/LeDevisEnDirect-Drk-DZMz.css","assets/LeDevisEnDirect-soETuKpY.js","assets/LePoint-B_HurXA0.css","assets/LePoint-DacqbJkF.js","assets/les-paiements-qLhAxx-p.js","assets/LesPaiements-BoEJjddM.js","assets/LesPaiements-C9cEZlne.css","assets/LesRegles-DWuryKgs.js","assets/LettresAuDossier-CVpvTYpc.js","assets/Marketing-Dbn2gCdZ.js","assets/MarketingBranche-DRUFX5J8.js","assets/Marque-BIlTObQA.js","assets/MesPourboires-CENjelyb.css","assets/MesPourboires-l-eX6wmV.js","assets/message-du-foyer-pur-Zeboyv7S.js","assets/MesTaches-Cc4XUDf6.css","assets/MesTaches-Ci57BXKq.js","assets/momo-C2ZVfV9J.js","assets/MonMois-BLe9pkni.css","assets/MonMois-D8hAXv67.js","assets/monograms/mono-argile.png","assets/monograms/mono-copper.png","assets/monograms/mono-indigo-profond.png","assets/monograms/mono-indigo.png","assets/monograms/mono-ivoire.png","assets/monograms/mono-obsidian.png","assets/monograms/mono-or.png","assets/monograms/mono-sable.png","assets/MtnMoMo-CtHuIjXN.js","assets/objectifs-CeSnPK6r.js","assets/objectifs-des-fauteuils-pur-B8M79P56.js","assets/objectifs-du-mois-CutQEd9i.js","assets/Occupation-C1uG-SMl.js","assets/Occupation-DN4LWQ5V.css","assets/opale-CGIcflU4.js","assets/opale-plafond-pur-CR55eExb.js","assets/oreille-B1AMUmZh.js","assets/paie-du-5-pur-DXr52Ca5.js","assets/paie-par-mtn-D1PQ052h.js","assets/PaieParMtn-B5NIZIU5.js","assets/paliers-BNKuIPut.js","assets/pannes-des-moyens-DvGAVufa.js","assets/Parametres-YXpv_Eyc.js","assets/parcours-CwDFchF6.js","assets/Parrainages-gAHAPB_6.css","assets/Parrainages-PytcYjqG.js","assets/PassageAvantLeFauteuil-Dpsrceew.js","assets/pdf-C_axocJA.js","assets/pdf-VJcNm7C7.js","assets/pdf.worker.min-uNib_u9P.js","assets/periode-des-pourboires-pur-Bd3pp30g.js","assets/Personas-DShSB5oE.js","assets/Personnel-BTY0KhkQ.js","assets/photo-Bvhu0ciF.js","assets/pilotage-D8kf1Co8.css","assets/porte-de-l-equipe-BU3sO9FN.js","assets/Pourboires-ChYcgB8j.js","assets/pourboires-de-l-equipe-pur-CXdmvQ54.js","assets/Predictions-CT-Mssq4.js","assets/preload-helper-BRe_O-Rg.js","assets/Prestataires-cOGXTdP1.js","assets/Prets-FbPfj9zR.js","assets/prevision-du-mois-pur-D6sJa5lw.js","assets/PrevisionDuMois-CBE0jCDN.js","assets/PrevisionDuMois-DlFTw3OX.css","assets/Previsions-9BU2Vg1T.css","assets/Previsions-C2TiwWo7.js","assets/previsions-pur-Bru07bmV.js","assets/primes-de-seuil-pur-CQjDyr6_.js","assets/processus-pur-BQfB0v1T.js","assets/programme-du-devis-pur-BYK-ZaBz.js","assets/Projets-C5KWU6km.js","assets/projets-CMCucKvc.js","assets/Projets-COO7WDEE.css","assets/projets-pur-2fUYbQuM.js","assets/protocoles-DOIG8i0I.js","assets/purify.es-BwoZCkIS.js","assets/qr-7SaRaPzf.js","assets/qrcode-QMPRWlhW.js","assets/QrCodes-D0E7O_vy.js","assets/quiz-5qMPWZVi.js","assets/Rapport-D8zsDBc8.js","assets/RattacherUneCarte-CbZlLSWc.js","assets/recherche-des-clientes-pur-C2NYXFgc.js","assets/Recommandations-DJhwmu8P.js","assets/regler-Ba05Gu--.js","assets/regler-D6lVMcdf.css","assets/regler-la-seance-serveur-B3KE-AWG.js","assets/regler-la-seance-t7K2dl4k.js","assets/regler-par-fedapay-pur-D3sonsox.js","assets/releve-des-avis-C9zD1fR2.js","assets/rubis-effets-pur-D417lxbp.js","assets/SalonFoyer-C60NYxUh.js","assets/sante-des-moyens-Ch2U2TVY.js","assets/sceau-aJv9Rls3.js","assets/secretariat-admin-BJgdHpkh.js","assets/Secretariat-Cy79Zw30.css","assets/Secretariat-DrQCEybu.js","assets/seuils-DeJq-K_U.css","assets/seuils-MGf4pGHo.js","assets/Signatures-DNIhVT_F.js","assets/SignerUnPdf-JYdGcR43.js","assets/SonProchainRituel-D46l8lZQ.js","assets/SonProchainRituel-DG_BqWZr.css","assets/SonProgramme-BFhC_otg.js","assets/SonProgramme-BjVt4RRB.css","assets/supabase-CpPSqsH0.js","assets/Synthese-8HYWlcf_.css","assets/Synthese-BQQ0vZQj.js","assets/synthese-graphes-pur-d_uku1W5.js","assets/SyntheseGraphes-CPWxVYYS.js","assets/systeme-BT1eBXHN.css","assets/Tableau-BNIzyyvg.js","assets/tableau-de-bord-donnees-D13zeqPo.js","assets/temps-YdC3bItj.js","assets/Textes-BFUAZ-Gs.js","assets/Textes-DLpOzRbT.css","assets/tiroirs-CkDzpGy0.css","assets/tiroirs-slYAgRPJ.js","assets/tpe-Cnj9g24r.css","assets/tpe-D8RCba-n.js","assets/tpe-de-poche-C_88gpf_.js","assets/tpe-de-poche-pur-DOAr9W_r.js","assets/tpe-kkiapay-pur-CYXTSeXH.js","assets/TpeDePoche-Br2_ZTPy.js","assets/TraceDuMoyen-Co2lvZIC.js","assets/Tresorerie-drleOw50.js","assets/Tresorerie-DZETscyM.css","assets/trone-CVe5vcbK.css","assets/trone-Ds5Iex5k.js","assets/ui-D9O2FC1C.js","assets/une-piece-un-message-DmQ2WWce.js","assets/une-seule-porte-pur-CsAlhnqU.js","assets/useAudiences-CcXXGLt-.js","assets/useClotureDuJour-C23jkb2J.js","assets/vente-DcJGt0MS.css","assets/visios-B8GPfAkD.js","assets/Vitrine-BWilTqQJ.css","assets/Vitrine-CC3qfy1J.js","assets/_admin-DYGSpw7B.js","assets/_contrat-DFclVTY5.js","assets/_piece-BgbC46xA.js","assets/_reuni-CYpzPrPP.js","assets/_shared-BuCq6gn4.js","assets/_signature-CVmPg33f.js","assets/_ui-DArw8I-7.css","assets/_ui-ZThL_srU.js"];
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
