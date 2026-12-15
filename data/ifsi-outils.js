/* Outil commun aux thèmes écrits à partir des cours e-Notitia de l'IFSI (UE B.1, référentiel 2026).
   Un seul appel déclare le thème, sa fiche, sa fiche complète, ses questions, ses questions ouvertes et ses tableaux.
   Ce sont les cours de Noa : pas de champ « origine », ils se rangent dans « 📘 Mes cours de l'IFSI », par chapitre (= sous-UE). */
window.IFSI = window.IFSI || { services: [] };
IFSI.ifsi = t => {
  const C = IFSI.cours = IFSI.cours || {}, O = IFSI.ouvertes = IFSI.ouvertes || [], D = IFSI.dessin;
  const sources = t.sources || [];
  const src = 'Cours e-Notitia — ' + (sources[0] || t.nom);
  IFSI.services.push({ id: t.id, domaine: t.domaine || 'B', code: t.code || 'UE B.1', ue: t.ue || 'Sciences biomédicales', cours: true,
    chapitre: t.chapitre, nom: t.nom, lieu: t.lieu || 'Service de médecine', icone: t.icone, couleur: t.couleur,
    sources, fiche: t.fiche, questions: t.questions });
  C[t.id] = Object.assign({ doutes: [] }, t.fiche_complete);
  (t.ouvertes || []).forEach((o, i) => O.push(Object.assign({ id: 'o-' + t.id + '-' + (i + 1), theme: t.id, src }, o)));
  if (D) (t.tableaux || []).forEach((x, i) => D.ajouter({ id: 's-' + t.id + '-' + (i + 1), theme: t.id, titre: x.titre, source: src + ' (tableau écrit pour le jeu)' },
    x.chaine ? D.chaine({ titre: x.sous || '', w: x.w || 165, parLigne: x.parLigne || 4, etapes: x.chaine }) : D.tableau({ cols: x.cols, larg: x.larg, lignes: x.lignes })));
};
