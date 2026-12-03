/* Outil commun aux thèmes « Réussis ton IFSI » : un seul appel déclare le thème, sa fiche, ses questions ouvertes et ses tableaux.
   Toutes les notes sont réécrites pour le jeu ; ce ne sont PAS des cours de l'IFSI de Noa. */
window.IFSI = window.IFSI || { services: [] };
IFSI.rti = t => {
  const C = IFSI.cours = IFSI.cours || {}, O = IFSI.ouvertes = IFSI.ouvertes || [], D = IFSI.dessin;
  const src = 'Réussis ton IFSI — ' + t.cours;
  IFSI.services.push({ id: t.id, domaine: t.domaine || 'B', code: t.code || 'UE B.1', ue: t.ue || 'Sciences biomédicales', cours: true, chapitre: t.chapitre,
    origine: 'Complément hors IFSI : notes écrites à partir du cours « ' + t.cours + ' » de Réussis ton IFSI',
    nom: t.nom + ' (Réussis ton IFSI)', lieu: t.lieu || 'Service de médecine', icone: t.icone, couleur: t.couleur, sources: [src], fiche: t.fiche, questions: t.questions });
  C[t.id] = Object.assign({ doutes: [] }, t.fiche_complete);
  C[t.id].doutes = ['Ce thème vient du site Réussis ton IFSI : en cas de différence, ce sont tes cours de l\'IFSI et tes formateurs qui font foi.'].concat(C[t.id].doutes || []);
  (t.ouvertes || []).forEach((o, i) => O.push(Object.assign({ id: 'o-' + t.id + '-' + (i + 1), theme: t.id, src }, o)));
  (t.tableaux || []).forEach((x, i) => D.ajouter({ id: 's-' + t.id + '-' + (i + 1), theme: t.id, titre: x.titre, source: src + ' (tableau écrit pour le jeu)' },
    x.chaine ? D.chaine({ titre: x.sous || '', w: x.w || 165, parLigne: x.parLigne || 4, etapes: x.chaine }) : D.tableau({ cols: x.cols, larg: x.larg, lignes: x.lignes })));
};
// Petite aide : une ligne de tableau [énoncé affiché, réponse attendue, autres écritures acceptées]
IFSI.rtiL = (aff, n, alt) => ['=' + aff, alt ? { n, alt } : n];
