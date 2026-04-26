# Orgabusiness — Références les plus vendues (10 jours)

## Paramètres disponibles (passés après /orgabusiness)
- `boutique` : filtre sur une boutique précise (défaut: toutes les boutiques, ex: GRANIT29)
- `zone` : filtre sur une zone/société (défaut: phere)
- `identifiant` : login applicatif (défaut: lpayet)
- `mot_de_passe` : mot de passe applicatif (défaut: 4321)
- `jours` : période glissante en jours (défaut: 10)

## Instructions

Tu vas interroger la base MySQL via le serveur MCP `mysql` pour extraire les références les plus vendues en quantité sur les 10 derniers jours, regroupées par boutique.

### Étape 1 — Découverte du schéma

Exécute dans l'ordre :
```sql
SHOW TABLES;
```

Puis, pour chaque table dont le nom suggère des ventes, lignes de commande, articles, boutiques, magasins ou mouvements de stock, fais un :
```sql
DESCRIBE <nom_table>;
```
et :
```sql
SELECT * FROM <nom_table> LIMIT 3;
```

Identifie :
- La table des **lignes de vente** (colonnes : référence/article, quantité, date, boutique/magasin)
- La table des **ventes/tickets** (colonnes : date, boutique)
- La table des **articles/références** (colonnes : référence, libellé/désignation)
- La table des **boutiques/magasins** si elle existe

### Étape 2 — Construction de la requête

Une fois le schéma connu, construis et exécute une requête du type (adapte les noms de tables et colonnes réels) :

```sql
SELECT
    <col_boutique>                          AS boutique,
    <col_reference>                         AS reference,
    <col_libelle>                           AS libelle,
    SUM(<col_quantite>)                     AS total_qte
FROM <table_lignes_vente> lv
JOIN <table_ventes> v ON v.<col_id> = lv.<col_vente_id>
-- JOIN <table_articles> a ON a.<col_id> = lv.<col_article_id>  (si table séparée)
WHERE <col_date> >= DATE_SUB(CURDATE(), INTERVAL $JOURS DAY)
  AND <col_date> <  DATE_ADD(CURDATE(), INTERVAL 1 DAY)
  -- ET si paramètre boutique fourni :
  -- AND <col_boutique> = '$BOUTIQUE'
GROUP BY <col_boutique>, <col_reference>, <col_libelle>
ORDER BY <col_boutique>, total_qte DESC
LIMIT 50;
```

**Règles d'application des paramètres :**
- `$JOURS` → nombre de jours de la période (défaut 10)
- `$BOUTIQUE` → si précisé, filtre `WHERE ... AND boutique = '$BOUTIQUE'` ; sinon toutes les boutiques
- `$ZONE` / `$IDENTIFIANT` / `$MOT_DE_PASSE` → utilisés si la base comporte une table utilisateurs/zones pour filtrer les droits d'accès aux données

### Étape 3 — Présentation des résultats

Affiche les résultats sous forme de **tableau Markdown** par boutique, trié par quantité décroissante :

| Boutique | Référence | Libellé | Qté vendue |
|----------|-----------|---------|-----------|
| ...      | ...       | ...     | ...       |

Ajoute en-dessous un résumé :
- Période analysée : J-10 à aujourd'hui
- Nombre de références distinctes
- Total général de pièces vendues
- Top 3 références toutes boutiques confondues

### Valeurs par défaut
```
boutique    = (toutes)   — ou GRANIT29 si une seule boutique demandée
zone        = phere
identifiant = lpayet
mot_de_passe = 4321
jours       = 10
```
