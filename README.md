# **GL03** - Réduction de l’impact écologique d’un service numérique de réservation de billet de train : Ferro-Vert 

## Choix du sujet 

Au quotidien, nous prenons le train environ 2 fois par mois, et plus pendant les vacances. Pour réserver ces trains, nous passons par l’application SNCF Connect sur notre téléphone. 

A l’échelle globale en France, 5 millions de personnes prennent le train par jour*, et la majorité de ces passagers utilisent l’application SNCF Connect pour réserver leur billet, le scanner en gare et rester au courant des retards des trains. 

Avec autant d’utilisateurs, l’application se doit d’être la plus neutre en carbone possible. C’est pourquoi nous avons choisi de travailler sur cette application afin de baisser son impact. 

*Source : la [SNCF](https://www.sncf-voyageurs.com/fr/decouvrez-notre-entreprise/sncf-voyageurs/nous-comprendre/) 

## Utilité sociale 

SNCF Connect est aujourd’hui un service incontournable pour prendre le train en France. Grâce au train, les voyages sont accessibles à ceux qui n’ont pas de voiture. Afin de proposer plus d’options de prix et de moyens de transport, l’application propose aussi des bus et du covoiturage. 

Le train remplace la voiture mais aussi l’avion, par exemple pour des trajets comme Paris - Londres, Paris - Bruxelles, vers les grandes capitales d’Europe reliées en train. 

Les utilisateurs peuvent acheter des billets, souscrire à des cartes de réduction, rechercher des itinéraires, s’informer en direct sur leurs trajets. Elle s’utilise à la fois pour les déplacements du quotidien mais aussi pour les voyages et pour les trajets de courte ou longue distance. L’ensemble des éléments sont ainsi dans notre poche, permettant d’y accéder à tout moment. 

Avec la situation actuelle en France, que ce soit écologique ou politique, il est nécessaire de mettre en avant des moyens de transport plus responsables que la voiture et l’avion, comme le train. Avec la hausse du prix du carburant et le réchauffement climatique, il faut orienter et informer les gens sur l’option du train, et rendre le train accessible à tous. 
En France, 55% du réseau ferré est éléctrifié ([source](https://fr.wikipedia.org/wiki/%C3%89lectrification_du_r%C3%A9seau_ferr%C3%A9_en_France)), et le mix énergétique français est décarboné à plus de 95% ([le réseau de Transport d'Electricité](https://www.rte-france.com/actualites/bilan-electrique-2025-conditions-sont-reunies-permettre-france-accelerer-electrification)). Le train est donc la solution la plus écologique.

## Effets de la numérisation 

La numérisation de la réservation de trains et des billets fait que ces derniers ne plus imprimés automatiquement, bien qu’ils restent imprimés parfois par les générations plus âgées sur du papier d’imprimante classique : étant donné que c’est aujourd’hui une minorité des cas, on négligera ce cas. De plus, les billets prenables en gare sont sous forme de ticket de caisse. 

Le bilan en impact écologique de la substitution des billets papiers / tickets par le numérique est difficile à établir. On estime : 

Un billet papier de type ticket de caisse “émet” environ 2g de gaz à effet de serre et 5cl d’eau, tandis qu’un mail avec un billet dématérialisé c’est 5g de gaz à effet de serre et 3cl d’eau (source : La fin du ticket de caisse en papier est-elle vraiment une bonne idée pour <u>la planète ? — Vert ). A cela il faut ajouter l’impact de consultation d’une page Web, assez</u> faible (environ 1g), c’est donc à peu près équivalent. Cependant, si l’utilisateur parcourt de nombreuses pages avant de réserver son train, le numérique peut davantage polluer. 

Aussi, l’application remplace le fait de devoir aller en gare afin d’acheter ses billets, empêchant la pollution de transports, et facilitant la réservation de train. Les gens prennent donc leur billet de moins en moins à la dernière minute et sont plus sereins. Elle permet aussi de faire des économies de papier pour les billets et les cartes. La numérisation permet de désengorger les gares. 

## Scénarios d'usage et impacts 

Nous faisons l’hypothèse que l’utilisateur ouvre une fois l’application pour consulter les billets possibles, comme nous le faisons souvent, pour consulter les horaires et les prix, et dans le second scénario il réserve une option posée précédemment, il paie, et il télécharge son billet 

## Scénario 1: consulter les horaires 

1. L’utilisateur se rend sur son application de train préférée grâce à un favori (donc sans passer par un moteur de recherche). Si nécessaire, il donne son consentement. 

2. Ensuite il entre sa ville d’arrivée, puis sa ville de départ (il choisit d’y aller mercredi à 10h). Puis il clique sur chercher.

3. Il consulte les horaires disponibles. 

4. Il consulte les détails d'un billet.

5. Il revient en arrière. 

## Scénario 2 : réserver une option posée 

1. L’utilisateur se rend sur la SNCF Connect grâce à un favori (donc sans passer par un moteur de recherche). Si nécessaire, il donne son consentement 

2. Il va dans les options posées 

3. Il choisit le trajet qu’il veut payer 

4. Il procède au paiement 

5. Il télécharge et consulte son billet 

## Impact de l'exécution des scénarios auprès de différents services concurrents 

L'EcoIndex d'une page (de A à G) est calculé (sources : [EcoIndex](https://www.ecoindex.fr/comment-ca-marche/), [Octo](https://blog.octo.com/sous-le-capot-de-la-mesure-ecoindex), [GreenIT](https://github.com/cnumr/GreenIT-Analysis/blob/acc0334c712ba68939466c42af1514b5f448e19f/script/ecoIndex.js#L19-L44)) en fonction du positionnement de cette page parmi les pages mondiales concernant :

- le nombre de requêtes lancées,
- le poids des téléchargements,
- le nombre d'éléments du document.

Nous avons choisi de comparer l'impact du scénario 1 des services de réservation de trains en France : [SNCF Connect](https://www.sncf-connect.com/), [1 2 Train](https://www.12train.com/), [Trainline](https://www.thetrainline.com/fr), [Trenitalia](https://trenitalia.fr/), [Renfe](https://www.renfe.com/es/fr), [RATP](https://www.ratp.fr/), et [Transilien](https://www.transilien.com/fr), qui est particulier car on peut seulement consulter les horaires et les dernières informations dessus : on ne peut pas réserver.

Le scénario 2 était plus compliqué à appliquer pour nous dans la mesure où il faut acheter un billet pour le vérifier. Cependant, le scénario 1 était suffisant pour avoir un avant goût des pratiques à adopter ou à éviter.

|Service|Score|Classe|Détails|
|---|---|---|---|
|SNCF Connect|18,59/100|F|[...](./benchmark/SNCF/SNCFConnect.md)|
|1 2 Train|82/100|A|[...](./benchmark/12Train/12Train.md)|
|Trenitalia|20,2/100|F|[...](./benchmark/Trenitalia/Trenitalia.md)|
|Renfe|18/100|F|[...](./benchmark/Renfe/Renfe.md)|
|RATP|23,3/100|F|[...](./benchmark/RATP/RATP.md)|
|Trainline|24/100|F|[...](./benchmark/Trainline/Trainline.md)|
|Transilien|13,03/100|F|[...](./benchmark/Transilien/Transilien.md)|

*Tab 1 : Mesure de l’EcoIndex de la page d’accueil des services de réservation de trains en France.*

Les données des sites 12Train, Renfe et Trainline ont été réalisé avec l'outil EcoIndex. Les sites SNCFConnect, Trenitalia, RATP et Transilien ont été réalisé avec le plugin GreenIT Analysis car ces derniers sont protégés (protection antibot) et étaient inaccessibles pour l'outil.

Dans le détail, les pages d’accueil qui ont les plus mauvais scores sont celles qui incluent : 

- Beaucoup d’images (même optimisées, elles peuvent avoir un impact négatif) 

- Beaucoup de requêtes (pour les traqueurs et les publicités) 

Parmi les services, on remarque “1 2 Train”, qui nous montre qu’il est possible d’améliorer son EcoIndex (A). Même si le site a fait le choix d’être très minime visuellement et dans les fonctionnalités, il reste facile d’utilisation et garde le nécessaire à la réservation de train. Il faut limiter au maximum l'utilisation d'images, et les garder uniquement lorsque c'est vraiment nécessaire : pas seulement mettre des images pour rendre le site visuellement agréable.

## Modèle économique 
Comme nous l'avons vu dans la section précédente, parmi les choix de conception ayant le plus d'impact environnemental, la plupart sont directement liés au modèle économique du service. C'est pourquoi il est nécessaire à ce stade d'analyser leur modèle économique et de définir notre propre modèle permettant une conception plus frugale.

|Service|Visiteur anonyme|
|---|---|
|SNCF Connect|● Publicités (régie intégrée/ partenariats et régie tierce) ● Ventes de billet|
|12 Train|- commission versée par SNCF Voyageurs sur chaque billet vendu (6 centimes par billet) - [https://www.linkedin.com/in/jeanbaptistemarie](source)|
|Trenitalia|● Publicités (régie intégrée) ● Ventes de billet|
|Renfe|● Ventes de billet|
|RATP|● Publicités (régie intégrée) ● Ventes de billet|
|Trainline|● Commissions (5% du prix du billet) ● commission versée par SNCF Voyageurs sur chaque billet vendu (6 centimes par billet)|

Tab. 2 : Offre des services de réservation de train (sans transilien car on ne peut pas réserver dessus).

On voit que la grande majorité des services de réservation de train fonctionnent par la vente de leurs billets, car c’est le site de la compagnie qui gère les trains.
Il faut donc que nous choisissons si on se positionne comme une entreprise qui gère les trains et son propre site, ou si on se positionne comme un revendeur (qui donc ne récupère pas le prix du billet).
Il y a seulement Trainline et 12Train qui sont différents : Trainline ajoute une commission de 5% du prix du billet. 12 Train récupère uniquement la commission reversée par SNCF Voyageurs, ce qui fait que le créateur gagne très peu (6 centimes par billet).

|Source possible de revenus|Montant unitaire|Quantité nécessaire pour financer un 1 salaire|
|---|---|---|
|Affichage d'une publicité (régie tierce)| 0,00046€|7 758 696|
|Diffusion d'une publicité (régie intégrée)|10 000€|0,35|
|Etre le vendeur de billet Commission de SNCF|le prix du billet (45 euros en moyenne, source : [https:// www.vacancesmania.co m/france/quel-est-le-prix- moyen-dun-billet-de-train -en-france/](vacances mania)) 0,06 centimes / billet|59 483 billets vendus par mois|
|Commission de notre site|5% du billet|1590 billets vendus par mois|

Tab. 3 : Source de revenus possibles pour le service d’une réservation de train

L'étude de l'offre des quotidiens nous a permis d'identifier les sources de revenu communément utilisées (cf Tab. 2). Associées à un bref état de l'art (cf. Tab.3), nous avons pu établir que :

1. Pour les entreprises qui gèrent les trains et leur propre site (SNCF Connect, Renfe, Trenitalia, RATP), la majorité de leur source de revenue est le prix du billet de train
2. Pour les revendeurs (Trainline et 12Train), on ne récupère pas le prix du billet mais une faible commission de la part de SNCF Voyageur, ce qui est un petit revenu, donc Trainline prend une commission en plus afin de faire du bénéfice
3. un modèle par commissions semble adapté à financer les salaires de ceux qui maintiendront la plateforme

Nous avons choisi le modèle économique de commissions, semblable à la plateforme Trainline. 

Nous prenons une commission égale à 5% du prix du billet de train.

Par conséquent, pour réduire l'impact écologique du service, nous proposons de :
- de renoncer aux publicités gérées par une régie tierce ou intégrée,
- d'adopter un modèle basé sur les commissions de 5% sur chaque billet (+ la commission donnée par SNCF Voyageurs, qui est plutôt faible),

## Maquette de l'interface et échantillon de données 
Au vu des différents services comparés, des exigences environnementales exprimées plus haut et des scénarios retenus, nous avons défini pour notre prototype une maquette de l'interface et un échantillon de données réalistes.

Les ressources Web possédant une représentation sur notre application seront :

- la page de recherche d'un trajet (avec une HTTP-URI ayant pour chemin `/`)
- un résultat de recherche avec plusieurs trajets correspondants (avec pour chemin `/{parametresDeRecherche}`).
- une page de détails avant paiement d'un trajet (avec pour chemin `/{numéroDeTrajet}`).
- une page pour afficher ses différents billets (avec pour chemin `/{mesBillets}`).

<img width="500" alt="image" src="https://github.com/user-attachments/assets/f80ad929-d95b-48b9-bc71-31624cbebb67" /> <br>
__Fig.1__ : Maquette de l'interface du prototype : __a.__ Page d'accueil de recherche<br>


<img width="500" alt="image" src="https://github.com/user-attachments/assets/26b75b68-76d1-490f-9554-d70c0e2478b0" /><br>
__b.__ Résultats de la recherche, affichage des différents trajets possibles<br>


<img width="500" alt="image" src="https://github.com/user-attachments/assets/853ef1de-39dc-499e-a9e3-209054021a0e" /><br>
__c.__ Ouverture des détails de la recherche<br>


<img width="500" alt="image" src="https://github.com/user-attachments/assets/89921ea9-4d14-485e-b410-6477b6bfaee7" /><br>
__d.__ Détails du voyageur et du trajet avant le paiement<br>


<img width="500" alt="image" src="https://github.com/user-attachments/assets/642f4e31-792d-4d7e-8cdf-6c4aa7c382d4" /><br>
__e.__ Affichage de ses billets<br>

Pour les données utilisées, nous avons utilisé le modèle ci-dessous. Nous en avons généré 10, et avons veillé à ce que l'arrivée soit bien après le départ. Nous avons essayé de créer des données avec une structure similaire à celle utilisée par les services concurrents : gare de départ, gare d'arrivée, type de train, jour et heure de départ et d'arrivée, prix, durée, classes disponibles.

```
{{#*inline "ticket"}}
{
"trainStationDeparture": "{{trainStationDeparture}}",
"trainStationArrival": "{{trainStationArrival}}",
"trainType": "{{random 'TGV' 'TER' 'Intercités' 'Eurostar' 'ICE'}}",
"scheduleDeparture": "{{travelDate}} {{departureTime}}",
"scheduleArrival": "{{travelDate}} {{arrivalTime}}",
"class": "{{random '1ère' '2ème'}}",
"price": {{int minPrice maxPrice '0'}},
"duration": {{duration}}
}
{{/inline}}
{
"tickets": [
{{#repeat 2}}
{{#with (date '2026-11-07' '2027-10-08' 'YYYY-MM-DD') as |travelDate|}}
{{> ticket travelDate=travelDate
trainStationDeparture='Paris Gare de Lyon' trainStationArrival='Lyon Part-Dieu'
trainType=trainType departureTime='08:00' arrivalTime='10:00'
minPrice=35 maxPrice=95 duration=2}},
{{> ticket travelDate=travelDate
trainStationDeparture='Paris Montparnasse' trainStationArrival='Bordeaux Saint-Jean'
trainType=trainType departureTime='09:00' arrivalTime='11:15'
minPrice=39 maxPrice=99 duration=2.25}},
{{> ticket travelDate=travelDate
trainStationDeparture='Lyon Part-Dieu' trainStationArrival='Grenoble'
trainType=trainType departureTime='14:00' arrivalTime='15:30'
minPrice=18 maxPrice=35 duration=1.5}},
{{> ticket travelDate=travelDate
trainStationDeparture='Paris Bercy' trainStationArrival='Clermont-Ferrand'
trainType=trainType departureTime='18:00' arrivalTime='21:30'
minPrice=25 maxPrice=75 duration=3.5}},
{{> ticket travelDate=travelDate
trainStationDeparture='Nantes' trainStationArrival='Rennes'
trainType=trainType departureTime='11:30' arrivalTime='13:00'
minPrice=15 maxPrice=30 duration=1.5}}
{{/with}}
{{/repeat}}
]
}
```

## Implémentation du scénario prioritaire 
### Etape de prototypage : Données chargées de manière statique
Pour cette première version du prototype (v1.0.0) :

- L'échantillon de données est encore chargé dans le code de manière statique
- Nous avons uniquement implémenté la visualisation des résultats d'une recherche, et la visualisation des détails d'un ticket
- Nous n'avons pas implémenté encore la recherche d'un ticket avec les différents champs (date, heure, départ et destination) : étant débutants, nous prenons d'abord en main React, et nous implémenterons la recherche dans un second temps
- Ce scénario nécessite de pouvoir naviguer entre deux types de page : la page de résultats de la recherche et la page de visualisation d'un ticket

### Page de résultats de recherche
Nous avons développé la page de résultats de recherche (cf. Fig. 2) pour qu'elle affiche l'échantillon de données sous une forme proche de ce que prévoyait la maquette.

![home_screen](README_Images/home_screen_v1.0.0.png)
Fig.2 : Prototype de la page de résultats de recherche

Pour l'instant, nous avons choisi un framework de mise en page minimaliste (PicoCSS). Dans la suite du projet, nous verrons si l'impact environnemental du passage à un framework de mise en page plus puissant (comme Bootstrap) est possible, et si nous en trouvons le besoin.

Nous avons ajouté la bibliothèque DayJS afin d'afficher les trains ayant lieu le lendemain différement (il est marqué "Demain" au lieu de la date pour être plus lisible).

Dans l'état actuel du prototype, il est possible d'avoir une première idée de l'impact environnemental du frontend. Il manque encore le chargement dynamique des données, mais nous pouvons déjà évaluer l'impact de l'affichage des données et du framework (React, PicoCSS, DayJS). 

Cette évaluation de l'impact (cf. Tab.4) est déjà encourageante en mode "développement", et un plus en mode "pré-production".


|   | EcoIndex| GES (gCO2e) | Taille du DOM | Requêtes | Taille de la page (ko)
|---|--------:|------------:|--------------:|---------:|---------------------:
| Mode "développement"  | 89 A 🟩 |  1.2 | 87 | 25 | 2 (5605)
| Mode "pré-production" | 92 A 🟩 | 1,2 | 84 | 4 | 1

Tab. 4 : Evaluation de l'impact du prototype de la page d'accueil

# Page des détails d'un ticket
Les pages des articles ont pour HTTP-URI /{id}. L'échantillon de données donne un id pour chaque ticket proposé.

De même que précédemment, nous avons tenté d'implémenter cette page (cf. Fig. 3) conformément à ce que prévoyait la maquette. 

![home_screen](README_Images/ticket_details_v1.0.0.png)
Fig. 3 : Prototype de la page de détails d'un ticket

Avec l'ajout de ce modèle de page et la mise en place de la navigation entre les deux pages, il devient possible d'exécuter le scénario prioritaire (hors recherche) et de mesurer son impact.

|   | EcoIndex| GES (gCO2e) | Taille du DOM | Requêtes | Taille de la page (ko)
|---|--------:|------------:|--------------:|---------:|---------------------:
| 0. Page d'accueil et lancement d'une recherche (pas implémenté)	   |  |  |  |  | 
| 2. Visualisation des trains possibles		   | 89 A 🟩 |  1,2 | 87 | 25 | 2 (5605)
| 3. Choix d'un train et visualisation des détails	| 93 A 🟩 | 1,1 | 26 | 25 | 2 (5605)

__Tab. 5__ : Evaluation de l'impact du scénario "Consulter les horaires" dans le prototype v1.0.0 (en mode développement).

Ces estimations bien qu'artificiellement basses (puisque les données sont chargées de manière statique) sont tout de même à comparer avec celles des services concurrents vues précédemment.

Si nous arrivons à maintenir les émissions en dessous de 1,3 g par page pour notre produit minimum viable, nous pouvons donc espérer proposer une alternative environ 2 fois moins impactante que les sites comme SNCF et Trenitalia, et similaire à 12 Train (actuellement nous sommes à 0,2 g de moins que 12 Train).

## Étape de prototypage : Données statiques chargées de manière dynamique

Pour cette nouvelle version du prototype (`v1.0.1`), identique du point de vue fonctionnel, les données (toujours statiques) sont désormais chargées par le *frontend* à travers le réseau immédiatement après un premier affichage à vide. Ce comportement, plus réaliste, n'a pour effet qu'une requête supplémentaire par page affichée.

Concernant l'évaluation de l'impact environnemental du scénario, par rapport au tableau précédent (cf. Tab.4), les résultats sont similaires : on a encore un score de 89.

### Évolution de l'EcoIndex lors du passage à l'échelle

Produites désormais de manière automatique lors de l'intégration continue, les mesures nécessaires à la production de l'EcoIndex, ``` [avant](https://github.com/UTT-GL03/QVOTIDIE/actions/runs/19211909192/artifacts/4512754147) et [après](https://github.com/UTT-GL03/QVOTIDIE/actions/runs/19224015758/artifacts/4516341581) ``` la simulation du passage à l'échelle retraduisent bien (cf. Tab.6) l'augmentation du poids des téléchargements, mais aussi de l'augmentation du nombre d'éléments de la page des billets.

|   | EcoIndex| GES (gCO2e) | Taille du DOM | Requêtes | Taille de la page (ko)
|---|--------:|------------:|--------------:|---------:|---------------------:
| 1. Consulter les billets |<del>89 A 🟩 </del><br/>61 C | <del>1,2</del><br/>1,78 | <del>87</del><br/>714 | 6 | <del>2 (5605)</del><br/>391.03
| 2. Choisir un billet | <del>93 A 🟩</del><br/>92 A | <del>1,1</del><br/>1,16 | 26 | 25 | <del>2 (5605)</del><br/>26.159
| 3. Retourner aux billets	|<del>89 A 🟩 </del><br/>61 C | <del>1,2</del><br/>1,78 | <del>87</del><br/>714 | 6 | <del>2 (5605)</del><br/>391

__Tab.6__: Effet du passage à l'échelle sur l'impact du scénario "Consulter les horaires" dans le prototype v1.0.1.

On pourrait s'étonner que la baisse de l'EcoIndex soit beaucoup plus forte pour la page des résultats d'une recherche que pour la page des détails d'un billet.
Ceci s'explique par le fait que l'EcoIndex vise à évaluer un impact global, incluant une part de la fabrication et de la fin de vie des terminaux, et que cette part augmente avec le nombre d'éléments de la page.
Pour évaluer plus précisément l'impact de la consultation elle-même nous utiliserons un autre outil de mesure : GreenFrame.
A l'avenir, nous allons également rajouter une pagination des billets de train, car pour l'instant nous en affichons beaucoup plus que nécessaire.

### Mesure de la consommation énergétique liée à la consultation
Le logiciel GreenFrame est capable d'estimer, pour les différents composants de l'architecture, la consommation énergétique :

- du CPU (à partir du temps de calcul),
- de la mémoire vive (à partir de la taille des données mémorisées),
- du disque (à partir de la taille des données lues et écrites),
- du réseau (à partir de la taille des données reçues et envoyées),
- pour le navigateur uniquement, de l'écran (à partir du temps d'exécution du scénario).

| (a) | cpu(Wh) | mem (Wh) | disk (Wh) | network (Wh) | screen (Wh) | total (Wh) | 
| ------------------ | ---------- | ---------- | --------- | ------------------ | ----------- | ------------ |
| Navigateur | 0.0035 | 0.000073 | 0 | <mark>0.0023</mark> | <mark>0.092</mark> | 0.098 |
| Serveur Web | 0.0000045 | 0.0000043 | 0.0 | 0.0020 | 0.0       | 0.0020   |

| (b) | cpu(Wh) | mem (Wh) | disk (Wh) | network (Wh) | screen (Wh) | total (Wh) |
| ------------------ | ---------- | ---------- | --------- | ------------------ | ----------- | ------------ |
| Navigateur | 0.0061   | 0.000063  | 0.0 | 0.054 | 0.068 | 0.071 | 
| Serveur Web | 0.000056 | 0.000022 | 0.0 | 0.054 | 0.0 | 0.0020 |

__Tab.7__: Estimation de la consommation énergétique de la consultation des titres du journal (premier tableau) et d'un article (second tableau).

Les résultats (cf. Tab.7) indiquent que la consommation due à la consultation de l'index (avec ses centaines de ticket) est équivalente à celle d'un article (car dans la même échelle d'impact). 
Autrement dit, l'affichage en lui même de ces données en grand nombre est négligeable par rapport à la transmission de ces données sur le réseau.
Par contre, l'affichage de ces données a bien un impact indirect : en augmentant le temps de lecture, il a un effet déterminant sur le temps d'éclairage de l'écran. De fait, les trois éléments ayant le plus d'impact (à peu près à égalité, le reste étant négligeable), sont ici :

- l'écran du client
- le réseau du client
- le réseau du serveur

### Impact de l'introduction d'une base de données

Afin de réduire l'impact énérgétique du réseau, nous stockons désormais les données de l'application (`v2.0.0`) dans une base de données (*CouchDB*).
Cette évolution nous permet, lors de l'affichage d'un ticket, de charger un seul ticket plutôt que 100.

| | cpu (s)    | screen (s) | mem (B) | disk (B) | network (B) |
| --- | --- | --- | --- | --- | --- |
| Navigateur | <add>0.0601</add> | 17.4 |  1.14e+8 | 0 | <del>1.26e+7</del><br/><add>3.87e+5</add>
| Serveur Web | <add>0.000228</add> | 0 | 6.34e+6  | 0 | <del>1.26e+7</del><br/><add>3.86e+5</add>
| Base de données | <del></del><br/><add>0.0420</add> | 0 | <del>0</del><br/><add>9.39e+7</add> | 0 | <del>0</del><br/><add>1.20e+3</add>

__Tab.8__: Effet sur l'utilisation des ressources de l'introduction d'une base de données dans l'application, lors de la consultation d'un ticket.

Cette amélioration (cf. Tab.8) est assez spectaculaire avec notamment (pour les valeurs significatives) : 

- une réduction de 96 % de la quantité de données chargées par le client,
- une réduction de 87,7% de la charge du CPU sur le client,
- une réduction de 33,3% de la mémoire vive utilisée par le client,
- une utilisation des ressources par la base de données négligeable excepté une consommation très importante de mémoire vive (185 fois la quantité nécessaire pour le serveur Web.

|(a)             | cpu (Wh)   | mem (Wh)   | disk (Wh) | network (Wh)       | screen (Wh) | total (Wh)   |
|--------------- | ---------- | ---------- | --------- | ------------------ | ----------- | ------------ | 
|Navigateur      | '0.0035'    | '0.000073'  | '0.0'     | '0.0023'     | '0.092'     | '0.098'    |
|Serveur Web     | '0.0000045' | '0.0000043' | '0.0'     | '0.0020'     | '0.0'       | '0.0020'   |
|Base de données | '0.0011'    | '0.000066'  | '0.0'     | '0.00029'    | '0.0'       | '0.0014'   |

| (b)             | cpu (Wh)   | mem (Wh)   | disk (Wh) | network (Wh)       | screen (Wh)        | total (Wh) |
| --------------- | ---------- | ---------- | --------- | ------------------ | ------------------ | ---------- | 
| Navigateur      | '0.00075'   | '0.000042'  | '0.0'     | '0.0020'     | '0.068'     | '0.071'    |
| Serveur Web     | '0.0000040' | '0.0000032' | '0.0'     | '0.0020'     | '0.0'       | '0.0020'   |
| Base de données | '0.00074'   | '0.000048'  | '0.0'     | '0.0000061'  | '0.0'       | '0.00079'  |

__Tab.9__: Effet sur la consommation énergétique de l'introduction d'une base de données dans l'application, lors de la consultation des billets disponibles (premier tableau) et d'un billet (second tableau).

Pour la consultation d'un billet, cette forte diminution de l'utilisation des ressources se traduit par une consommation énergétique estimée (cf. Tab.9b) quasiment minimale puisqu'à peine supérieure à celle de l'écran (0.068 Wh pour l'écran et 0.071 Wh au total).

Concernant la consultation des titres (cf. Tab.9a), par contre, l'ajout de la base de données a eu pour seul effet notable de remplacer la consommation du réseau du serveur Web par celle du réseau de la base de données.
Pour réduire cette consommation, nous devons maintenant réduire drastiquement la quantité de données chargées par la page des billets. C'est donc la prochaine action que nous allons prendre.

### Stratégie de limitation du nombre d'éléments affichés
Lorsque l'utilisateur choisit la date du départ, il choisit aussi l'heure de départ (par tranches de 2 heures afin qu'il y ait moins de choix).
Le but est que l'utilisateur n'ait besoin de cliquer sur 'Trajets suivants' afin de trouver un trajet qui lui correspond. Afin d'atteindre cela, nous allons trier par ordre croissant d'heures de départ les trajets affichés, et en afficher entre 10 et 20. Pour décider du nombre de trajets à afficher, nous allons prendre en compte notre propre expérience avec des sites de ventes de billets de train en ligne (comme la SNCF et la RENFE).
Nous avons donc choisi d'en afficher 15.
Le tri choisi nécessite d'indexer préalablement les billets en fonction de leur date et heure de départ.












