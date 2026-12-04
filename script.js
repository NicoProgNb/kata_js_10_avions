// =====================================================
// Kata JS 10 — Pilotes, avions et vols
// Les questions du TP 7, en JavaScript.
// Suis les TODO dans l'ordre. pilotes, avions et vols viennent de avion.js.
// Chaque fonction RETOURNE son résultat : les affichages sont en bas du fichier.
// =====================================================


// ---------- Partie 1 — Sur une seule table ----------

// TODO 1 — Question 1
// Les numéros des pilotes en service et les villes de départ de leurs vols.
// Retourne un tableau d'objets { numPil, villeDep }.
function pilotesEtVillesDepart() {
    return vols.map(vol => ({
        numPil: vol.numPil,
        villDep: vol.villeDep,
    }))
}

// TODO 2 — Question 2
// Les vols au départ d'Oslo allant à Paris et décollant avant 18 heures.
// Retourne les vols entiers.
function volsOsloParis() {
    return vols.filter(vol => 
        vol.villeDep === "Oslo" && 
        vol.villeAr === "Paris" && 
        vol.heureDep < 18
    )
}

// ---------- Partie 2 — Jointures et calculs ----------

// TODO 3 — Les jointures
// trouverPilote(3) retourne l'objet du pilote numéro 3.
// trouverAvion(4) retourne l'objet de l'avion numéro 4.
function trouverPilote(numPil) {
    return pilotes.find(pilote => pilote.numPil === numPil)
}

function trouverAvion(numAvion) {
    return avions.find(avion => avion.numAvion === numAvion)
}

// TODO 4 — Question 3
// Les villes de départ des vols des pilotes habitant à Nice.
// Retourne un tableau de villes.
function villesDepartPilotesNice() {
    return vols
        .filter(vol => trouverPilote(vol.numPil).adresse === "Nice")
        .map(vol => vol.villeDep)
}

// TODO 5 — Question 4
// a. dureeVol(vol) retourne la durée d'un vol, en heures.
// b. dureeMoyenneVersParis() retourne le temps moyen d'un vol à destination de Paris.
function dureeVol(vol) {
    return vol.heureAr - vol.heureDep
}

function dureeMoyenneVersParis() {
    const dureeVolParis = vols
        .filter(vol => vol.villeAr === 'Paris')
        .map(vol => dureeVol(vol))

    let total = 0
    dureeVolParis.forEach(dureeVolParis => {
        total += dureeVolParis
    })

    return total / dureeVolParis.length
}

// TODO 6 — Question 5
// Le nombre de vols de chaque pilote.
// Retourne un tableau d'objets { nomPil, nbVols }.
function nombreDeVolsParPilote() {
    const resultat = []

    pilotes.forEach(pilote => {
        resultat.push({
            nomPil: pilote.nomPil,
            nbVols: vols.filter(vol => vol.numPil === pilote.numPil).length
        })
    })

    return resultat
}

// TODO 7 — Question 6
// Le nom des pilotes qui ont volé sur un avion localisé à Paris,
// chaque nom une seule fois. Retourne un tableau de noms.
function pilotesAvionsDeParis() {
    const resultat = []

    vols.forEach(vol => {
        const pilote = trouverPilote(vol.numPil)
        const avion = trouverAvion(vol.numAvion)
        
        if(avion.loc === 'Paris' && !resultat.includes(pilote.nomPil)) {
            resultat.push(pilote.nomPil)
        }
    })

    return resultat
}

// TODO 8 — Question 7
// Pour chaque avion, son nom et le nombre de vols effectués,
// y compris les avions qui n'ont fait aucun vol.
// Retourne un tableau d'objets { nomAvion, nbVols }.
function nombreDeVolsParAvion() {
    const resultat = []

    avions.forEach(avion => {
        resultat.push({
            nomAvion: avion.nomAvion,
            nbVols: vols.filter(vol => vol.numAvion === avion.numAvion).length
        })
    })

    return resultat
}

// ---------- Affichages (ne pas modifier) ----------

console.log("Question 1")
console.table(pilotesEtVillesDepart())

console.log("Question 2")
console.table(volsOsloParis())

console.log("Question 3")
console.table(villesDepartPilotesNice())

console.log("Question 4")
console.log(dureeMoyenneVersParis())

console.log("Question 5")
console.table(nombreDeVolsParPilote())

console.log("Question 6")
console.table(pilotesAvionsDeParis())

console.log("Question 7")
console.table(nombreDeVolsParAvion())


// =====================================================
// Questions de recul :
// =====================================================
// 1. Pour la question 7, il fallait un LEFT JOIN en SQL pour garder le Concorde. En JS, l'as-tu perdu ? Explique pourquoi.

// >> Pour la question 7, j'ai "logiquement" cherché à ajouté via push dans mon tableau result : pour chaque avion, son nom et son nb de vol. J'affiche donc un résultat pour chaque avion, le concorde apparait même si son nb de vol est à 0.
// =====================================================
// 2. Quelle question as-tu trouvée plus simple en SQL ? Et en JS ? Pourquoi, à ton avis ?

// >> Le plus simple en SQL comme en JS, le plus simple a été la question 1. C'est logique car on affiche quasiment les tableaux Vol/vols presque tels quels. 
// =====================================================
// 3. Pour le TODO 7, tu as parcouru tous les vols, et pour chacun tu as cherché un avion et un pilote. Avec 9 vols, c'est instantané. Et avec un million de vols ? Fais le lien avec le cours sur la complexité de la S7.

// >> Comme il y a un filter dans le forEach, il y a des boucles imbriquées, donc la durée d'execution peut très vite augmenter. 
// =====================================================
