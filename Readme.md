# 📈 Analyse Boursière — Test t de Student Indépendant (Welch)

> Plateforme d'analyse statistique des marchés financiers : compare les rendements journaliers de deux actions et détermine si leur différence est statistiquement significative, via le test t de Welch.

![badge-flask](https://img.shields.io/badge/-Flask-000000?style=flat-square&logo=flask&logoColor=white)
![badge-nextjs](https://img.shields.io/badge/-Next.js%2016-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![badge-typescript](https://img.shields.io/badge/-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![badge-scipy](https://img.shields.io/badge/-SciPy-8CAAE6?style=flat-square&logo=scipy&logoColor=white)
![badge-status](https://img.shields.io/badge/status-completed-brightgreen?style=flat-square)

## 🎯 Le problème

Face à deux actions boursières, comment savoir si une différence de rendement observée reflète une vraie différence de performance, ou n'est due qu'au hasard de la variabilité des marchés ? Ce projet répond à cette question via l'inférence statistique plutôt que l'intuition.

**Problématique** : existe-t-il une différence statistiquement significative entre les rendements journaliers de deux actions cotées sur le marché américain ?

## 💡 La solution

Une plateforme complète en deux couches :
- **API Flask** implémentant le **test t de Welch** (variante du test t de Student qui ne suppose pas l'égalité des variances entre groupes — essentiel en finance où deux actions peuvent avoir des volatilités très différentes)
- **Dashboard Next.js** interactif avec **5 visualisations statistiques** complémentaires, alimenté en temps réel par Yahoo Finance

## 🏗️ Architecture

```
Yahoo Finance (yfinance)
        │
        ▼
Backend Flask (Python 3.12, port 5000)
   /api/ttest/arrays    → test t depuis deux tableaux
   /api/ttest/tickers   → test t depuis deux tickers
   /api/stock/history   → historique des prix
        │  JSON / HTTP
        ▼
Frontend Next.js 16 + TypeScript (port 3001)
   3 appels API en parallèle (Promise.all)
   5 visualisations (Recharts)
```

## 🧮 Fondement statistique

Test t de Welch (1947) :

```
t = (X̄₁ - X̄₂) / √(s₁²/n₁ + s₂²/n₂)
```

avec degrés de liberté calculés par l'équation de Welch-Satterthwaite. H0 : les moyennes sont égales — rejetée si p-value < α = 0.05.

Les rendements journaliers sont calculés par `rₜ = (Pₜ - Pₜ₋₁) / Pₜ₋₁` à partir des prix de clôture ajustés.

## 🛠️ Stack technique

**Backend** (Khadija Nachid Idrissi)
- Python 3.12, Flask 2.2.5, Flask-CORS
- SciPy (calcul du test t de Welch), NumPy
- yfinance (données Yahoo Finance)

**Frontend** (Rajae Fdili)
- Next.js 16, TypeScript
- Tailwind CSS, Recharts
- Architecture modulaire : `components/dashboard`, `components/charts`, `utils/statistics.ts`

## 📊 Fonctionnalités du dashboard

- **Sélecteur d'actions** : 23 actions réparties en 5 secteurs (Tech, Finance, Santé, Énergie, Consommation), + symbole personnalisé
- **Période configurable** : 1 mois à 2 ans
- **5 visualisations** :
  1. Évolution des prix de clôture
  2. Rendements journaliers (données brutes du test t)
  3. Histogramme comparatif des distributions (vérification visuelle de la normalité)
  4. Boîte à moustaches (quartiles, médiane, outliers) — SVG personnalisé fait maison
  5. Graphique de dispersion (autocorrélation Jour J vs J+1, test d'efficience des marchés)
- **KPIs** : t-statistique, p-value, degrés de liberté, conclusion (rejet ou non de H0)

## 📈 Exemple de résultat : AAPL vs MSFT (1 an)

| Indicateur | Valeur |
|---|---|
| t-statistique | 2.341 |
| p-value | 0.019 |
| Degrés de liberté | 487.2 |
| Conclusion | **Rejet de H0** — différence statistiquement significative |

AAPL affiche un rendement moyen légèrement supérieur à MSFT (0.120% vs 0.073% par séance) mais aussi une volatilité plus élevée (σ = 1.285% vs 1.123%). Au niveau de confiance 95%, cette différence n'est pas due au hasard.

## 🚧 Difficultés rencontrées

- Configuration CORS entre Flask et Next.js
- Format de données `yfinance` nécessitant `.values.flatten()`
- Implémentation d'un boxplot SVG personnalisé sans librairie externe

## 🚀 Pistes d'amélioration

- Ajouter d'autres tests statistiques (ANOVA, Shapiro-Wilk, test de Levene)
- Déploiement cloud (Render, Railway) pour un accès public
- Export PDF des résultats
- Comparaison simultanée de plus de deux actions

## 🚀 Installation

```bash
git clone https://github.com/TON_USERNAME/analyse-boursiere-ttest.git
cd analyse-boursiere-ttest

# Backend
cd backend
pip install -r requirements.txt
python app.py   # démarre sur localhost:5000

# Frontend (nouveau terminal)
cd frontend
npm install
npm run dev      # démarre sur localhost:3001
```

## 👥 Contributeurs

- Rajae Fdili
- Khadija Nachid Idrissi

*Encadrant : Pr. Smail Tigani — UEMF, module 2ème année Big Data*

## 📄 Licence

MIT