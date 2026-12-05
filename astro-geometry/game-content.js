// Astro Geometry — localized question bank (GAME_CONTENT)
// 80 geometry questions across 5 levels. Format per level:
//   q: array of translated question strings (parallel to base order)
//   c: optional {index: [translated choices]} only for word choices
// Numeric/degree choices are language-neutral and fall back to base.
// Connected via GamesI18n.lang() (?lang= / SET_LANG).
window.GAME_CONTENT = {
  es: { questions: {
    "1": { q: [
      "¿Cuántos vértices tiene un hexágono?","¿Qué figura tiene 8 lados?","¿Cuántos lados tiene un pentágono?","¿Cuántos vértices tiene un triángulo?","¿Qué figura es un cuadrilátero?","¿Cuántos lados tiene un decágono?","¿Cuántos lados iguales tiene un cuadrado?","¿Qué figura tiene 3 lados?","¿Cuántos vértices tiene un cuadrado?","¿Cuántos ángulos rectos tiene un rectángulo?","¿Cuántos lados tiene un heptágono?","¿Qué figura tiene 6 lados?","¿Cuántos lados iguales tiene un rombo?","¿Cuántos vértices tiene un nonágono?","¿Qué figura tiene 9 lados?","¿Cuántos pares de lados paralelos tiene un paralelogramo?"
    ], c: {
      1:["Hexágono","Heptágono","Octógono","Nonágono"], 4:["Triángulo","Cuadrado","Pentágono","Hexágono"],
      7:["Cuadrado","Triángulo","Pentágono","Hexágono"], 11:["Pentágono","Hexágono","Heptágono","Octógono"],
      14:["Octógono","Nonágono","Decágono","Hendecágono"]
    }},
    "2": { q: [
      "¿Qué ángulo mide exactamente 90°?","Un ángulo agudo es menor que:","Un ángulo obtuso es mayor que:","¿Cuántos grados suman los ángulos de un triángulo?","Un triángulo equilátero tiene:","Un triángulo rectángulo tiene un ángulo de:","Un triángulo isósceles tiene:","¿Cuántos ángulos tiene un cuadrilátero?","Un ángulo llano mide:","Los ángulos complementarios suman:","Los ángulos suplementarios suman:","Un triángulo escaleno tiene:","¿Cuántos grados tiene un ángulo recto?","¿Qué triángulo tiene todos los ángulos menores de 90°?","La suma de los ángulos exteriores de cualquier polígono es:","¿Cuántos grados tiene cada ángulo de un triángulo equilátero?"
    ], c: {
      0:["Agudo","Recto","Obtuso","Llano"], 4:["2 lados iguales","3 lados iguales","4 lados iguales","Sin lados iguales"],
      6:["0 lados iguales","2 lados iguales","3 lados iguales","4 lados iguales"], 11:["0 lados iguales","2 lados iguales","3 lados iguales","Todos los lados iguales"],
      13:["Recto","Obtuso","Agudo","Equilátero"]
    }},
    "3": { q: [
      "¿Qué figura tiene 4 ejes de simetría?","¿Cuántos ejes de simetría tiene un círculo?","Perímetro de un cuadrado de lado 5:","Perímetro de un triángulo equilátero de lado 6:","¿Cuál tiene simetría rotacional?","Perímetro de un rectángulo 4×6:","Un pentágono regular tiene:","Perímetro de un hexágono regular de lado 3:","¿Qué figura tiene 1 eje de simetría?","Perímetro de un octógono regular de lado 4:","Perímetro de un triángulo de lados 3,4,5:","¿Cuántos ejes de simetría tiene un hexágono regular?","Perímetro de un cuadrado de lado 8:","¿Qué figura no tiene ejes de simetría?","Perímetro de un rectángulo 5×9:","¿Cuántos ejes de simetría tiene una cometa?"
    ], c: {
      0:["Triángulo","Cuadrado","Pentágono","Hexágono"], 1:["0","1","Infinita","4"],
      4:["Triángulo escaleno","Cuadrado","Pentágono irregular","Forma aleatoria"],
      6:["3 ejes de simetría","4 ejes de simetría","5 ejes de simetría","Sin simetría"],
      8:["Círculo","Triángulo isósceles","Cuadrado","Hexágono regular"],
      13:["Círculo","Cuadrado","Triángulo escaleno","Triángulo equilátero"]
    }},
    "4": { q: [
      "¿Cuántas aristas tiene un cubo?","¿Cuántas caras tiene un cubo?","¿Cuántos vértices tiene un cubo?","¿Cuántas caras tiene un tetraedro?","¿Cuántas aristas tiene un tetraedro?","¿Cuántas caras tiene un octaedro?","¿Cuántos vértices tiene un octaedro?","¿Cuántas caras tiene un dodecaedro?","¿Cuántas aristas tiene un dodecaedro?","¿Cuántas caras tiene un icosaedro?","¿Cuántos vértices tiene un tetraedro?","¿Cuántas caras de igual forma tiene un cubo?","¿Cuántas aristas tiene un octaedro?","Un tetraedro es un tipo de:","¿Cuántas caras se unen en cada vértice de un cubo?","¿Cuántas aristas se unen en cada vértice de un octaedro?"
    ], c: {
      13:["Pirámide","Prisma","Sólido platónico","Cilindro"]
    }},
    "5": { q: [
      "Identifica el poliedro con 20 caras:","¿Cuántos vértices tiene un icosaedro?","Un cubo es un tipo de:","¿Cuántas caras tiene un prisma triangular?","¿Cuántas caras tiene una pirámide cuadrada?","¿Cuántas aristas tiene un prisma triangular?","¿Cuál NO es un sólido platónico?","¿Cuántos vértices tiene un dodecaedro?","¿Cuántas caras tiene un prisma pentagonal?","¿Cuántas aristas tiene un prisma pentagonal?","¿Cuántas caras tiene un prisma hexagonal?","Una pirámide triangular también se llama:","¿Cuántas aristas tiene un icosaedro?","¿Cuántas diagonales del espacio tiene un cubo?","¿Cuántos vértices tiene un prisma hexagonal?","¿Cuántas caras tiene un prisma rectangular?"
    ], c: {
      0:["Dodecaedro","Icosaedro","Octaedro","Tetraedro"], 2:["Pirámide","Prisma","Sólido platónico","Cilindro"],
      6:["Cubo","Tetraedro","Cilindro","Octaedro"], 11:["Tetraedro","Octaedro","Dodecaedro","Icosaedro"]
    }}
  }},
  pt: { questions: {
    "1": { q: [
      "Quantos vértices tem um hexágono?","Que figura tem 8 lados?","Quantos lados tem um pentágono?","Quantos vértices tem um triângulo?","Que figura é um quadrilátero?","Quantos lados tem um decágono?","Quantos lados iguais tem um quadrado?","Que figura tem 3 lados?","Quantos vértices tem um quadrado?","Quantos ângulos retos tem um retângulo?","Quantos lados tem um heptágono?","Que figura tem 6 lados?","Quantos lados iguais tem um losango?","Quantos vértices tem um nonágono?","Que figura tem 9 lados?","Quantos pares de lados paralelos tem um paralelogramo?"
    ], c: {
      1:["Hexágono","Heptágono","Octógono","Nonágono"], 4:["Triângulo","Quadrado","Pentágono","Hexágono"],
      7:["Quadrado","Triângulo","Pentágono","Hexágono"], 11:["Pentágono","Hexágono","Heptágono","Octógono"],
      14:["Octógono","Nonágono","Decágono","Hendecágono"]
    }},
    "2": { q: [
      "Que ângulo mede exatamente 90°?","Um ângulo agudo é menor que:","Um ângulo obtuso é maior que:","Quantos graus há em um triângulo?","Um triângulo equilátero tem:","Um triângulo retângulo tem um ângulo de:","Um triângulo isósceles tem:","Quantos ângulos tem um quadrilátero?","Um ângulo raso mede:","Ângulos complementares somam:","Ângulos suplementares somam:","Um triângulo escaleno tem:","Quantos graus tem um ângulo reto?","Que triângulo tem todos os ângulos menores que 90°?","A soma dos ângulos externos de qualquer polígono é:","Quantos graus tem cada ângulo de um triângulo equilátero?"
    ], c: {
      0:["Agudo","Reto","Obtuso","Raso"], 4:["2 lados iguais","3 lados iguais","4 lados iguais","Sem lados iguais"],
      6:["0 lados iguais","2 lados iguais","3 lados iguais","4 lados iguais"], 11:["0 lados iguais","2 lados iguais","3 lados iguais","Todos os lados iguais"],
      13:["Reto","Obtuso","Agudo","Equilátero"]
    }},
    "3": { q: [
      "Que figura tem 4 eixos de simetria?","Quantos eixos de simetria tem um círculo?","Perímetro de um quadrado de lado 5:","Perímetro de um triângulo equilátero de lado 6:","Qual tem simetria rotacional?","Perímetro de um retângulo 4×6:","Um pentágono regular tem:","Perímetro de um hexágono regular de lado 3:","Que figura tem 1 eixo de simetria?","Perímetro de um octógono regular de lado 4:","Perímetro de um triângulo de lados 3,4,5:","Quantos eixos de simetria tem um hexágono regular?","Perímetro de um quadrado de lado 8:","Que figura não tem eixos de simetria?","Perímetro de um retângulo 5×9:","Quantos eixos de simetria tem uma pipa?"
    ], c: {
      0:["Triângulo","Quadrado","Pentágono","Hexágono"], 1:["0","1","Infinita","4"],
      4:["Triângulo escaleno","Quadrado","Pentágono irregular","Forma aleatória"],
      6:["3 eixos de simetria","4 eixos de simetria","5 eixos de simetria","Sem simetria"],
      8:["Círculo","Triângulo isósceles","Quadrado","Hexágono regular"],
      13:["Círculo","Quadrado","Triângulo escaleno","Triângulo equilátero"]
    }},
    "4": { q: [
      "Quantas arestas tem um cubo?","Quantas faces tem um cubo?","Quantos vértices tem um cubo?","Quantas faces tem um tetraedro?","Quantas arestas tem um tetraedro?","Quantas faces tem um octaedro?","Quantos vértices tem um octaedro?","Quantas faces tem um dodecaedro?","Quantas arestas tem um dodecaedro?","Quantas faces tem um icosaedro?","Quantos vértices tem um tetraedro?","Quantas faces de forma igual tem um cubo?","Quantas arestas tem um octaedro?","Um tetraedro é um tipo de:","Quantas faces se encontram em cada vértice de um cubo?","Quantas arestas se encontram em cada vértice de um octaedro?"
    ], c: {
      13:["Pirâmide","Prisma","Sólido platônico","Cilindro"]
    }},
    "5": { q: [
      "Identifique o poliedro com 20 faces:","Quantos vértices tem um icosaedro?","Um cubo é um tipo de:","Quantas faces tem um prisma triangular?","Quantas faces tem uma pirâmide quadrada?","Quantas arestas tem um prisma triangular?","Qual NÃO é um sólido platônico?","Quantos vértices tem um dodecaedro?","Quantas faces tem um prisma pentagonal?","Quantas arestas tem um prisma pentagonal?","Quantas faces tem um prisma hexagonal?","Uma pirâmide triangular também se chama:","Quantas arestas tem um icosaedro?","Quantas diagonais do espaço tem um cubo?","Quantos vértices tem um prisma hexagonal?","Quantas faces tem um prisma retangular?"
    ], c: {
      0:["Dodecaedro","Icosaedro","Octaedro","Tetraedro"], 2:["Pirâmide","Prisma","Sólido platônico","Cilindro"],
      6:["Cubo","Tetraedro","Cilindro","Octaedro"], 11:["Tetraedro","Octaedro","Dodecaedro","Icosaedro"]
    }}
  }},
  fr: { questions: {
    "1": { q: [
      "Combien de sommets a un hexagone ?","Quelle figure a 8 côtés ?","Combien de côtés a un pentagone ?","Combien de sommets a un triangle ?","Quelle figure est un quadrilatère ?","Combien de côtés a un décagone ?","Combien de côtés égaux a un carré ?","Quelle figure a 3 côtés ?","Combien de sommets a un carré ?","Combien d'angles droits a un rectangle ?","Combien de côtés a un heptagone ?","Quelle figure a 6 côtés ?","Combien de côtés égaux a un losange ?","Combien de sommets a un nonagone ?","Quelle figure a 9 côtés ?","Combien de paires de côtés parallèles a un parallélogramme ?"
    ], c: {
      1:["Hexagone","Heptagone","Octogone","Nonagone"], 4:["Triangle","Carré","Pentagone","Hexagone"],
      7:["Carré","Triangle","Pentagone","Hexagone"], 11:["Pentagone","Hexagone","Heptagone","Octogone"],
      14:["Octogone","Nonagone","Décagone","Hendécagone"]
    }},
    "2": { q: [
      "Quel angle mesure exactement 90° ?","Un angle aigu est inférieur à :","Un angle obtus est supérieur à :","Combien de degrés dans un triangle ?","Un triangle équilatéral a :","Un triangle rectangle a un angle de :","Un triangle isocèle a :","Combien d'angles a un quadrilatère ?","Un angle plat mesure :","Les angles complémentaires somment :","Les angles supplémentaires somment :","Un triangle scalène a :","Combien de degrés a un angle droit ?","Quel triangle a tous ses angles inférieurs à 90° ?","La somme des angles extérieurs de tout polygone est :","Combien de degrés a chaque angle d'un triangle équilatéral ?"
    ], c: {
      0:["Aigu","Droit","Obtus","Plat"], 4:["2 côtés égaux","3 côtés égaux","4 côtés égaux","Aucun côté égal"],
      6:["0 côté égal","2 côtés égaux","3 côtés égaux","4 côtés égaux"], 11:["0 côté égal","2 côtés égaux","3 côtés égaux","Tous les côtés égaux"],
      13:["Droit","Obtus","Aigu","Équilatéral"]
    }},
    "3": { q: [
      "Quelle figure a 4 axes de symétrie ?","Combien d'axes de symétrie a un cercle ?","Périmètre d'un carré de côté 5 :","Périmètre d'un triangle équilatéral de côté 6 :","Laquelle a une symétrie de rotation ?","Périmètre d'un rectangle 4×6 :","Un pentagone régulier a :","Périmètre d'un hexagone régulier de côté 3 :","Quelle figure a 1 axe de symétrie ?","Périmètre d'un octogone régulier de côté 4 :","Périmètre d'un triangle de côtés 3,4,5 :","Combien d'axes de symétrie a un hexagone régulier ?","Périmètre d'un carré de côté 8 :","Quelle figure n'a aucun axe de symétrie ?","Périmètre d'un rectangle 5×9 :","Combien d'axes de symétrie a un cerf-volant ?"
    ], c: {
      0:["Triangle","Carré","Pentagone","Hexagone"], 1:["0","1","Infinie","4"],
      4:["Triangle scalène","Carré","Pentagone irrégulier","Forme aléatoire"],
      6:["3 axes de symétrie","4 axes de symétrie","5 axes de symétrie","Aucune symétrie"],
      8:["Cercle","Triangle isocèle","Carré","Hexagone régulier"],
      13:["Cercle","Carré","Triangle scalène","Triangle équilatéral"]
    }},
    "4": { q: [
      "Combien d'arêtes a un cube ?","Combien de faces a un cube ?","Combien de sommets a un cube ?","Combien de faces a un tétraèdre ?","Combien d'arêtes a un tétraèdre ?","Combien de faces a un octaèdre ?","Combien de sommets a un octaèdre ?","Combien de faces a un dodécaèdre ?","Combien d'arêtes a un dodécaèdre ?","Combien de faces a un icosaèdre ?","Combien de sommets a un tétraèdre ?","Combien de faces de même forme a un cube ?","Combien d'arêtes a un octaèdre ?","Un tétraèdre est un type de :","Combien de faces se rejoignent à chaque sommet d'un cube ?","Combien d'arêtes se rejoignent à chaque sommet d'un octaèdre ?"
    ], c: {
      13:["Pyramide","Prisme","Solide de Platon","Cylindre"]
    }},
    "5": { q: [
      "Identifiez le polyèdre à 20 faces :","Combien de sommets a un icosaèdre ?","Un cube est un type de :","Combien de faces a un prisme triangulaire ?","Combien de faces a une pyramide carrée ?","Combien d'arêtes a un prisme triangulaire ?","Lequel n'est PAS un solide de Platon ?","Combien de sommets a un dodécaèdre ?","Combien de faces a un prisme pentagonal ?","Combien d'arêtes a un prisme pentagonal ?","Combien de faces a un prisme hexagonal ?","Une pyramide triangulaire s'appelle aussi :","Combien d'arêtes a un icosaèdre ?","Combien de diagonales de l'espace a un cube ?","Combien de sommets a un prisme hexagonal ?","Combien de faces a un prisme rectangulaire ?"
    ], c: {
      0:["Dodécaèdre","Icosaèdre","Octaèdre","Tétraèdre"], 2:["Pyramide","Prisme","Solide de Platon","Cylindre"],
      6:["Cube","Tétraèdre","Cylindre","Octaèdre"], 11:["Tétraèdre","Octaèdre","Dodécaèdre","Icosaèdre"]
    }}
  }},
  de: { questions: {
    "1": { q: [
      "Wie viele Ecken hat ein Sechseck?","Welche Figur hat 8 Seiten?","Wie viele Seiten hat ein Fünfeck?","Wie viele Ecken hat ein Dreieck?","Welche Figur ist ein Viereck?","Wie viele Seiten hat ein Zehneck?","Wie viele gleiche Seiten hat ein Quadrat?","Welche Figur hat 3 Seiten?","Wie viele Ecken hat ein Quadrat?","Wie viele rechte Winkel hat ein Rechteck?","Wie viele Seiten hat ein Siebeneck?","Welche Figur hat 6 Seiten?","Wie viele gleiche Seiten hat eine Raute?","Wie viele Ecken hat ein Neuneck?","Welche Figur hat 9 Seiten?","Wie viele Paare paralleler Seiten hat ein Parallelogramm?"
    ], c: {
      1:["Sechseck","Siebeneck","Achteck","Neuneck"], 4:["Dreieck","Quadrat","Fünfeck","Sechseck"],
      7:["Quadrat","Dreieck","Fünfeck","Sechseck"], 11:["Fünfeck","Sechseck","Siebeneck","Achteck"],
      14:["Achteck","Neuneck","Zehneck","Elfeck"]
    }},
    "2": { q: [
      "Welcher Winkel misst genau 90°?","Ein spitzer Winkel ist kleiner als:","Ein stumpfer Winkel ist größer als:","Wie viele Grad hat ein Dreieck?","Ein gleichseitiges Dreieck hat:","Ein rechtwinkliges Dreieck hat einen Winkel von:","Ein gleichschenkliges Dreieck hat:","Wie viele Winkel hat ein Viereck?","Ein gestreckter Winkel misst:","Komplementärwinkel ergeben zusammen:","Supplementärwinkel ergeben zusammen:","Ein ungleichseitiges Dreieck hat:","Wie viele Grad hat ein rechter Winkel?","Welches Dreieck hat nur Winkel unter 90°?","Die Summe der Außenwinkel jedes Polygons ist:","Wie viele Grad hat jeder Winkel eines gleichseitigen Dreiecks?"
    ], c: {
      0:["Spitz","Recht","Stumpf","Gestreckt"], 4:["2 gleiche Seiten","3 gleiche Seiten","4 gleiche Seiten","Keine gleichen Seiten"],
      6:["0 gleiche Seiten","2 gleiche Seiten","3 gleiche Seiten","4 gleiche Seiten"], 11:["0 gleiche Seiten","2 gleiche Seiten","3 gleiche Seiten","Alle Seiten gleich"],
      13:["Recht","Stumpf","Spitz","Gleichseitig"]
    }},
    "3": { q: [
      "Welche Figur hat 4 Symmetrieachsen?","Wie viele Symmetrieachsen hat ein Kreis?","Umfang eines Quadrats mit Seite 5:","Umfang eines gleichseitigen Dreiecks mit Seite 6:","Welche hat Drehsymmetrie?","Umfang eines Rechtecks 4×6:","Ein regelmäßiges Fünfeck hat:","Umfang eines regelmäßigen Sechsecks mit Seite 3:","Welche Figur hat 1 Symmetrieachse?","Umfang eines regelmäßigen Achtecks mit Seite 4:","Umfang eines Dreiecks mit Seiten 3,4,5:","Wie viele Symmetrieachsen hat ein regelmäßiges Sechseck?","Umfang eines Quadrats mit Seite 8:","Welche Figur hat keine Symmetrieachse?","Umfang eines Rechtecks 5×9:","Wie viele Symmetrieachsen hat ein Drachen?"
    ], c: {
      0:["Dreieck","Quadrat","Fünfeck","Sechseck"], 1:["0","1","Unendlich","4"],
      4:["Ungleichseitiges Dreieck","Quadrat","Unregelmäßiges Fünfeck","Zufällige Form"],
      6:["3 Symmetrieachsen","4 Symmetrieachsen","5 Symmetrieachsen","Keine Symmetrie"],
      8:["Kreis","Gleichschenkliges Dreieck","Quadrat","Regelmäßiges Sechseck"],
      13:["Kreis","Quadrat","Ungleichseitiges Dreieck","Gleichseitiges Dreieck"]
    }},
    "4": { q: [
      "Wie viele Kanten hat ein Würfel?","Wie viele Flächen hat ein Würfel?","Wie viele Ecken hat ein Würfel?","Wie viele Flächen hat ein Tetraeder?","Wie viele Kanten hat ein Tetraeder?","Wie viele Flächen hat ein Oktaeder?","Wie viele Ecken hat ein Oktaeder?","Wie viele Flächen hat ein Dodekaeder?","Wie viele Kanten hat ein Dodekaeder?","Wie viele Flächen hat ein Ikosaeder?","Wie viele Ecken hat ein Tetraeder?","Wie viele gleich geformte Flächen hat ein Würfel?","Wie viele Kanten hat ein Oktaeder?","Ein Tetraeder ist eine Art:","Wie viele Flächen treffen sich an jeder Ecke eines Würfels?","Wie viele Kanten treffen sich an jeder Ecke eines Oktaeders?"
    ], c: {
      13:["Pyramide","Prisma","Platonischer Körper","Zylinder"]
    }},
    "5": { q: [
      "Identifiziere den Körper mit 20 Flächen:","Wie viele Ecken hat ein Ikosaeder?","Ein Würfel ist eine Art:","Wie viele Flächen hat ein Dreiecksprisma?","Wie viele Flächen hat eine quadratische Pyramide?","Wie viele Kanten hat ein Dreiecksprisma?","Welcher ist KEIN platonischer Körper?","Wie viele Ecken hat ein Dodekaeder?","Wie viele Flächen hat ein Fünfecksprisma?","Wie viele Kanten hat ein Fünfecksprisma?","Wie viele Flächen hat ein Sechsecksprisma?","Eine Dreieckspyramide heißt auch:","Wie viele Kanten hat ein Ikosaeder?","Wie viele Raumdiagonalen hat ein Würfel?","Wie viele Ecken hat ein Sechsecksprisma?","Wie viele Flächen hat ein Quader?"
    ], c: {
      0:["Dodekaeder","Ikosaeder","Oktaeder","Tetraeder"], 2:["Pyramide","Prisma","Platonischer Körper","Zylinder"],
      6:["Würfel","Tetraeder","Zylinder","Oktaeder"], 11:["Tetraeder","Oktaeder","Dodekaeder","Ikosaeder"]
    }}
  }},
  it: { questions: {
    "1": { q: [
      "Quanti vertici ha un esagono?","Quale figura ha 8 lati?","Quanti lati ha un pentagono?","Quanti vertici ha un triangolo?","Quale figura è un quadrilatero?","Quanti lati ha un decagono?","Quanti lati uguali ha un quadrato?","Quale figura ha 3 lati?","Quanti vertici ha un quadrato?","Quanti angoli retti ha un rettangolo?","Quanti lati ha un ettagono?","Quale figura ha 6 lati?","Quanti lati uguali ha un rombo?","Quanti vertici ha un nonagono?","Quale figura ha 9 lati?","Quante coppie di lati paralleli ha un parallelogramma?"
    ], c: {
      1:["Esagono","Ettagono","Ottagono","Nonagono"], 4:["Triangolo","Quadrato","Pentagono","Esagono"],
      7:["Quadrato","Triangolo","Pentagono","Esagono"], 11:["Pentagono","Esagono","Ettagono","Ottagono"],
      14:["Ottagono","Nonagono","Decagono","Undecagono"]
    }},
    "2": { q: [
      "Quale angolo misura esattamente 90°?","Un angolo acuto è minore di:","Un angolo ottuso è maggiore di:","Quanti gradi ha un triangolo?","Un triangolo equilatero ha:","Un triangolo rettangolo ha un angolo di:","Un triangolo isoscele ha:","Quanti angoli ha un quadrilatero?","Un angolo piatto misura:","Gli angoli complementari sommano:","Gli angoli supplementari sommano:","Un triangolo scaleno ha:","Quanti gradi ha un angolo retto?","Quale triangolo ha tutti gli angoli minori di 90°?","La somma degli angoli esterni di qualsiasi poligono è:","Quanti gradi ha ogni angolo di un triangolo equilatero?"
    ], c: {
      0:["Acuto","Retto","Ottuso","Piatto"], 4:["2 lati uguali","3 lati uguali","4 lati uguali","Nessun lato uguale"],
      6:["0 lati uguali","2 lati uguali","3 lati uguali","4 lati uguali"], 11:["0 lati uguali","2 lati uguali","3 lati uguali","Tutti i lati uguali"],
      13:["Retto","Ottuso","Acuto","Equilatero"]
    }},
    "3": { q: [
      "Quale figura ha 4 assi di simmetria?","Quanti assi di simmetria ha un cerchio?","Perimetro di un quadrato di lato 5:","Perimetro di un triangolo equilatero di lato 6:","Quale ha simmetria rotazionale?","Perimetro di un rettangolo 4×6:","Un pentagono regolare ha:","Perimetro di un esagono regolare di lato 3:","Quale figura ha 1 asse di simmetria?","Perimetro di un ottagono regolare di lato 4:","Perimetro di un triangolo di lati 3,4,5:","Quanti assi di simmetria ha un esagono regolare?","Perimetro di un quadrato di lato 8:","Quale figura non ha assi di simmetria?","Perimetro di un rettangolo 5×9:","Quanti assi di simmetria ha un aquilone?"
    ], c: {
      0:["Triangolo","Quadrato","Pentagono","Esagono"], 1:["0","1","Infinito","4"],
      4:["Triangolo scaleno","Quadrato","Pentagono irregolare","Forma casuale"],
      6:["3 assi di simmetria","4 assi di simmetria","5 assi di simmetria","Nessuna simmetria"],
      8:["Cerchio","Triangolo isoscele","Quadrato","Esagono regolare"],
      13:["Cerchio","Quadrato","Triangolo scaleno","Triangolo equilatero"]
    }},
    "4": { q: [
      "Quanti spigoli ha un cubo?","Quante facce ha un cubo?","Quanti vertici ha un cubo?","Quante facce ha un tetraedro?","Quanti spigoli ha un tetraedro?","Quante facce ha un ottaedro?","Quanti vertici ha un ottaedro?","Quante facce ha un dodecaedro?","Quanti spigoli ha un dodecaedro?","Quante facce ha un icosaedro?","Quanti vertici ha un tetraedro?","Quante facce di forma uguale ha un cubo?","Quanti spigoli ha un ottaedro?","Un tetraedro è un tipo di:","Quante facce si incontrano in ogni vertice di un cubo?","Quanti spigoli si incontrano in ogni vertice di un ottaedro?"
    ], c: {
      13:["Piramide","Prisma","Solido platonico","Cilindro"]
    }},
    "5": { q: [
      "Identifica il poliedro con 20 facce:","Quanti vertici ha un icosaedro?","Un cubo è un tipo di:","Quante facce ha un prisma triangolare?","Quante facce ha una piramide quadrata?","Quanti spigoli ha un prisma triangolare?","Quale NON è un solido platonico?","Quanti vertici ha un dodecaedro?","Quante facce ha un prisma pentagonale?","Quanti spigoli ha un prisma pentagonale?","Quante facce ha un prisma esagonale?","Una piramide triangolare si chiama anche:","Quanti spigoli ha un icosaedro?","Quante diagonali dello spazio ha un cubo?","Quanti vertici ha un prisma esagonale?","Quante facce ha un prisma rettangolare?"
    ], c: {
      0:["Dodecaedro","Icosaedro","Ottaedro","Tetraedro"], 2:["Piramide","Prisma","Solido platonico","Cilindro"],
      6:["Cubo","Tetraedro","Cilindro","Ottaedro"], 11:["Tetraedro","Ottaedro","Dodecaedro","Icosaedro"]
    }}
  }},
  ar: { questions: {
    "1": { q: [
      "كم عدد رؤوس السداسي؟","أي شكل له 8 أضلاع؟","كم عدد أضلاع الخماسي؟","كم عدد رؤوس المثلث؟","أي شكل هو رباعي الأضلاع؟","كم عدد أضلاع العشاري؟","كم عدد الأضلاع المتساوية في المربع؟","أي شكل له 3 أضلاع؟","كم عدد رؤوس المربع؟","كم عدد الزوايا القائمة في المستطيل؟","كم عدد أضلاع السباعي؟","أي شكل له 6 أضلاع؟","كم عدد الأضلاع المتساوية في المعين؟","كم عدد رؤوس التساعي؟","أي شكل له 9 أضلاع؟","كم عدد أزواج الأضلاع المتوازية في المتوازي الأضلاع؟"
    ], c: {
      1:["سداسي","سباعي","ثماني","تساعي"], 4:["مثلث","مربع","خماسي","سداسي"],
      7:["مربع","مثلث","خماسي","سداسي"], 11:["خماسي","سداسي","سباعي","ثماني"],
      14:["ثماني","تساعي","عشاري","حادي عشر"]
    }},
    "2": { q: [
      "أي زاوية تساوي 90° بالضبط؟","الزاوية الحادة أصغر من:","الزاوية المنفرجة أكبر من:","كم درجة في المثلث؟","المثلث المتساوي الأضلاع له:","المثلث القائم الزاوية له زاوية:","المثلث المتساوي الساقين له:","كم عدد زوايا الرباعي؟","الزاوية المستقيمة تساوي:","مجموع الزوايا المتتامة:","مجموع الزوايا المتجاورة:","المثلث غير المتساوي الأضلاع له:","كم درجة في الزاوية القائمة؟","أي مثلث كل زواياه أقل من 90°؟","مجموع الزوايا الخارجية لأي مضلع يساوي:","كم درجة في كل زاوية من زوايا المثلث المتساوي الأضلاع؟"
    ], c: {
      0:["حادة","قائمة","منفرجة","مستقيمة"], 4:["ضلعان متساويان","3 أضلاع متساوية","4 أضلاع متساوية","لا أضلاع متساوية"],
      6:["0 أضلاع متساوية","ضلعان متساويان","3 أضلاع متساوية","4 أضلاع متساوية"], 11:["0 أضلاع متساوية","ضلعان متساويان","3 أضلاع متساوية","كل الأضلاع متساوية"],
      13:["قائمة","منفرجة","حادة","متساوي الأضلاع"]
    }},
    "3": { q: [
      "أي شكل له 4 محاور تماثل؟","كم عدد محاور التماثل للدائرة؟","محيط المربع ذا الضلع 5:","محيط المثلث المتساوي الأضلاع ذا الضلع 6:","أي شكل له تماثل دوراني؟","محيط المستطيل 4×6:","المخمسي المنتظم له:","محيط السداسي المنتظم ذا الضلع 3:","أي شكل له محور تماثل واحد؟","محيط الثماني المنتظم ذا الضلع 4:","محيط المثلث ذي الأضلاع 3,4,5:","كم عدد محاور التماثل للسداسي المنتظم؟","محيط المربع ذا الضلع 8:","أي شكل ليس له محاور تماثل؟","محيط المستطيل 5×9:","كم عدد محاور التماثل للطائرة الورقية؟"
    ], c: {
      0:["مثلث","مربع","خماسي","سداسي"], 1:["0","1","لا نهائي","4"],
      4:["مثلث غير متساوي الأضلاع","مربع","خماسي غير منتظم","شكل عشوائي"],
      6:["3 محاور تماثل","4 محاور تماثل","5 محاور تماثل","لا تماثل"],
      8:["دائرة","مثلث متساوي الساقين","مربع","سداسي منتظم"],
      13:["دائرة","مربع","مثلث غير متساوي الأضلاع","مثلث متساوي الأضلاع"]
    }},
    "4": { q: [
      "كم عدد حواف المكعب؟","كم عدد أوجه المكعب؟","كم عدد رؤوس المكعب؟","كم عدد أوجه رباعي الأسطح؟","كم عدد حواف رباعي الأسطح؟","كم عدد أوجه ثماني الأسطح؟","كم عدد رؤوس ثماني الأسطح؟","كم عدد أوجه المجسم الاثني عشري؟","كم عدد حواف المجسم الاثني عشري؟","كم عدد أوجه المجسم العشريني؟","كم عدد رؤوس رباعي الأسطح؟","كم عدد الأوجه المتطابقة الشكل في المكعب؟","كم عدد حواف ثماني الأسطح؟","رباعي الأسطح هو نوع من:","كم عدد الأوجه تلتقي في كل رأس من رؤوس المكعب؟","كم عدد الحواف تلتقي في كل رأس من رؤوس ثماني الأسطح؟"
    ], c: {
      13:["هرم","منشور","مجسم أفلاطوني","أسطوانة"]
    }},
    "5": { q: [
      "حدد المجسم ذا الـ20 وجهًا:","كم عدد رؤوس المجسم العشريني؟","المكعب هو نوع من:","كم عدد أوجه المنشور المثلثي؟","كم عدد أوجه الهرم المربع؟","كم عدد حواف المنشور المثلثي؟","ما الذي ليس مجسمًا أفلاطونيًا؟","كم عدد رؤوس المجسم الاثني عشري؟","كم عدد أوجه المنشور الخماسي؟","كم عدد حواف المنشور الخماسي؟","كم عدد أوجه المنشور السداسي؟","الهرم المثلثي يُسمى أيضًا:","كم عدد حواف المجسم العشريني؟","كم عدد الأقطار الفراغية للمكعب؟","كم عدد رؤوس المنشور السداسي؟","كم عدد أوجه متوازي الأضلاع المستطيل؟"
    ], c: {
      0:["اثنا عشري","عشريني","ثماني","رباعي"], 2:["هرم","منشور","مجسم أفلاطوني","أسطوانة"],
      6:["مكعب","رباعي الأسطح","أسطوانة","ثماني الأسطح"], 11:["رباعي الأسطح","ثماني الأسطح","اثنا عشري","عشريني"]
    }}
  }},
  zh: { questions: {
    "1": { q: [
      "六边形有多少个顶点?","哪种图形有8条边?","五边形有多少条边?","三角形有多少个顶点?","哪种图形是四边形?","十边形有多少条边?","正方形有多少条相等的边?","哪种图形有3条边?","正方形有多少个顶点?","长方形有多少个直角?","七边形有多少条边?","哪种图形有6条边?","菱形有多少条相等的边?","九边形有多少个顶点?","哪种图形有9条边?","平行四边形有几对平行边?"
    ], c: {
      1:["六边形","七边形","八边形","九边形"], 4:["三角形","正方形","五边形","六边形"],
      7:["正方形","三角形","五边形","六边形"], 11:["五边形","六边形","七边形","八边形"],
      14:["八边形","九边形","十边形","十一边形"]
    }},
    "2": { q: [
      "哪个角恰好等于90°?","锐角小于:","钝角大于:","三角形内角和是多少度?","等边三角形有:","直角三角形有一个角为:","等腰三角形有:","四边形有多少个角?","平角等于:","余角之和为:","补角之和为:","不等边三角形有:","直角是多少度?","哪个三角形所有角都小于90°?","任意多边形外角和为:","等边三角形每个角是多少度?"
    ], c: {
      0:["锐角","直角","钝角","平角"], 4:["2条相等的边","3条相等的边","4条相等的边","没有相等的边"],
      6:["0条相等的边","2条相等的边","3条相等的边","4条相等的边"], 11:["0条相等的边","2条相等的边","3条相等的边","所有边都相等"],
      13:["直角","钝角","锐角","等边"]
    }},
    "3": { q: [
      "哪种图形有4条对称轴?","圆有多少条对称轴?","边长为5的正方形周长:","边长为6的等边三角形周长:","哪种有旋转对称?","4×6长方形的周长:","正五边形有:","边长为3的正六边形周长:","哪种图形有1条对称轴?","边长为4的正八边形周长:","边长为3,4,5的三角形周长:","正六边形有多少条对称轴?","边长为8的正方形周长:","哪种图形没有对称轴?","5×9长方形的周长:","风筝有多少条对称轴?"
    ], c: {
      0:["三角形","正方形","五边形","六边形"], 1:["0","1","无限","4"],
      4:["不等边三角形","正方形","不规则五边形","随机图形"],
      6:["3条对称轴","4条对称轴","5条对称轴","没有对称"],
      8:["圆","等腰三角形","正方形","正六边形"],
      13:["圆","正方形","不等边三角形","等边三角形"]
    }},
    "4": { q: [
      "正方体有多少条棱?","正方体有多少个面?","正方体有多少个顶点?","四面体有多少个面?","四面体有多少条棱?","八面体有多少个面?","八面体有多少个顶点?","十二面体有多少个面?","十二面体有多少条棱?","二十面体有多少个面?","四面体有多少个顶点?","正方体有多少个形状相同的面?","八面体有多少条棱?","四面体是一种:","正方体每个顶点有几个面相交?","八面体每个顶点有几条棱相交?"
    ], c: {
      13:["棱锥","棱柱","柏拉图立体","圆柱体"]
    }},
    "5": { q: [
      "找出有20个面的多面体:","二十面体有多少个顶点?","正方体是一种:","三棱柱有多少个面?","四棱锥有多少个面?","三棱柱有多少条棱?","哪个不是柏拉图立体?","十二面体有多少个顶点?","五棱柱有多少个面?","五棱柱有多少条棱?","六棱柱有多少个面?","三棱锥也叫做:","二十面体有多少条棱?","正方体有多少条空间对角线?","六棱柱有多少个顶点?","长方体有多少个面?"
    ], c: {
      0:["十二面体","二十面体","八面体","四面体"], 2:["棱锥","棱柱","柏拉图立体","圆柱体"],
      6:["正方体","四面体","圆柱体","八面体"], 11:["四面体","八面体","十二面体","二十面体"]
    }}
  }},
  ja: { questions: {
    "1": { q: [
      "六角形の頂点はいくつ?","8つの辺を持つ図形は?","五角形の辺はいくつ?","三角形の頂点はいくつ?","四角形はどれ?","十角形の辺はいくつ?","正方形の等しい辺はいくつ?","3つの辺を持つ図形は?","正方形の頂点はいくつ?","長方形の直角はいくつ?","七角形の辺はいくつ?","6つの辺を持つ図形は?","ひし形の等しい辺はいくつ?","九角形の頂点はいくつ?","9つの辺を持つ図形は?","平行四辺形の平行な辺の対はいくつ?"
    ], c: {
      1:["六角形","七角形","八角形","九角形"], 4:["三角形","正方形","五角形","六角形"],
      7:["正方形","三角形","五角形","六角形"], 11:["五角形","六角形","七角形","八角形"],
      14:["八角形","九角形","十角形","十一角形"]
    }},
    "2": { q: [
      "ちょうど90°の角は?","鋭角は次より小さい:","鈍角は次より大きい:","三角形の角度の合計は?","正三角形は:","直角三角形の角は:","二等辺三角形は:","四角形の角はいくつ?","平角は:","余角の和は:","補角の和は:","不等辺三角形は:","直角は何度?","すべての角が90°未満の三角形は?","あらゆる多角形の外角の和は:","正三角形の各角は何度?"
    ], c: {
      0:["鋭角","直角","鈍角","平角"], 4:["等しい辺が2つ","等しい辺が3つ","等しい辺が4つ","等しい辺なし"],
      6:["等しい辺が0","等しい辺が2つ","等しい辺が3つ","等しい辺が4つ"], 11:["等しい辺が0","等しい辺が2つ","等しい辺が3つ","すべての辺が等しい"],
      13:["直角","鈍角","鋭角","正三角形"]
    }},
    "3": { q: [
      "対称軸が4本ある図形は?","円の対称軸はいくつ?","一辺5の正方形の周の長さ:","一辺6の正三角形の周の長さ:","回転対称を持つのは?","4×6の長方形の周の長さ:","正五角形は:","一辺3の正六角形の周の長さ:","対称軸が1本の図形は?","一辺4の正八角形の周の長さ:","辺が3,4,5の三角形の周の長さ:","正六角形の対称軸はいくつ?","一辺8の正方形の周の長さ:","対称軸がない図形は?","5×9の長方形の周の長さ:","凧の対称軸はいくつ?"
    ], c: {
      0:["三角形","正方形","五角形","六角形"], 1:["0","1","無限","4"],
      4:["不等辺三角形","正方形","不規則な五角形","ランダムな形"],
      6:["対称軸3本","対称軸4本","対称軸5本","対称なし"],
      8:["円","二等辺三角形","正方形","正六角形"],
      13:["円","正方形","不等辺三角形","正三角形"]
    }},
    "4": { q: [
      "立方体の辺はいくつ?","立方体の面はいくつ?","立方体の頂点はいくつ?","四面体の面はいくつ?","四面体の辺はいくつ?","八面体の面はいくつ?","八面体の頂点はいくつ?","十二面体の面はいくつ?","十二面体の辺はいくつ?","二十面体の面はいくつ?","四面体の頂点はいくつ?","立方体の同じ形の面はいくつ?","八面体の辺はいくつ?","四面体は何の一種?","立方体の各頂点で何面が集まる?","八面体の各頂点で何本の辺が集まる?"
    ], c: {
      13:["角錐","角柱","プラトン立体","円柱"]
    }},
    "5": { q: [
      "20の面を持つ多面体はどれ?","二十面体の頂点はいくつ?","立方体は何の一種?","三角柱の面はいくつ?","四角錐の面はいくつ?","三角柱の辺はいくつ?","プラトン立体でないのは?","十二面体の頂点はいくつ?","五角柱の面はいくつ?","五角柱の辺はいくつ?","六角柱の面はいくつ?","三角錐は別名:","二十面体の辺はいくつ?","立方体の対角線はいくつ?","六角柱の頂点はいくつ?","直方体の面はいくつ?"
    ], c: {
      0:["十二面体","二十面体","八面体","四面体"], 2:["角錐","角柱","プラトン立体","円柱"],
      6:["立方体","四面体","円柱","八面体"], 11:["四面体","八面体","十二面体","二十面体"]
    }}
  }},
  hi: { questions: {
    "1": { q: [
      "षट्भुज के शीर्ष कितने हैं?","किस आकृति के 8 भुजाएँ हैं?","पंचभुज की भुजाएँ कितनी हैं?","त्रिभुज के शीर्ष कितने हैं?","कौन सी आकृति चतुर्भुज है?","दशभुज की भुजाएँ कितनी हैं?","वर्ग की कितनी बराबर भुजाएँ हैं?","किस आकृति की 3 भुजाएँ हैं?","वर्ग के शीर्ष कितने हैं?","आयत में कितने समकोण हैं?","सप्तभुज की भुजाएँ कितनी हैं?","किस आकृति की 6 भुजाएँ हैं?","समचतुर्भुज की कितनी बराबर भुजाएँ हैं?","नवभुज के शीर्ष कितने हैं?","किस आकृति की 9 भुजाएँ हैं?","समांतर चतुर्भुज में समांतर भुजाओं के कितने युग्म हैं?"
    ], c: {
      1:["षट्भुज","सप्तभुज","अष्टभुज","नवभुज"], 4:["त्रिभुज","वर्ग","पंचभुज","षट्भुज"],
      7:["वर्ग","त्रिभुज","पंचभुज","षट्भुज"], 11:["पंचभुज","षट्भुज","सप्तभुज","अष्टभुज"],
      14:["अष्टभुज","नवभुज","दशभुज","एकादशभुज"]
    }},
    "2": { q: [
      "कौन सा कोण ठीक 90° के बराबर है?","न्यून कोण किससे छोटा है:","अधिक कोण किससे बड़ा है:","त्रिभुज में कितने डिग्री होते हैं?","समबाहु त्रिभुज में:","समकोण त्रिभुज में एक कोण होता है:","समद्विबाहु त्रिभुज में:","चतुर्भुज में कितने कोण हैं?","ऋजु कोण बराबर है:","पूरक कोणों का योग:","समीप कोणों का योग:","विषमबाहु त्रिभुज में:","समकोण में कितने डिग्री होते हैं?","किस त्रिभुज के सभी कोण 90° से छोटे हैं?","किसी भी बहुभुज के बाह्य कोणों का योग:","समबाहु त्रिभुज के प्रत्येक कोण में कितने डिग्री होते हैं?"
    ], c: {
      0:["न्यून","सम","अधिक","ऋजु"], 4:["2 बराबर भुजाएँ","3 बराबर भुजाएँ","4 बराबर भुजाएँ","कोई बराबर भुजा नहीं"],
      6:["0 बराबर भुजाएँ","2 बराबर भुजाएँ","3 बराबर भुजाएँ","4 बराबर भुजाएँ"], 11:["0 बराबर भुजाएँ","2 बराबर भुजाएँ","3 बराबर भुजाएँ","सभी भुजाएँ बराबर"],
      13:["सम","अधिक","न्यून","समबाहु"]
    }},
    "3": { q: [
      "किस आकृति के 4 सममिति अक्ष हैं?","वृत्त के सममिति अक्ष कितने हैं?","भुजा 5 वाले वर्ग का परिमाप:","भुजा 6 वाले समबाहु त्रिभुज का परिमाप:","किस आकृति में घूर्णी सममिति है?","4×6 आयत का परिमाप:","सम पंचभुज में:","भुजा 3 वाले सम षट्भुज का परिमाप:","किस आकृति का 1 सममिति अक्ष है?","भुजा 4 वाले सम अष्टभुज का परिमाप:","भुजाओं 3,4,5 वाले त्रिभुज का परिमाप:","सम षट्भुज के सममिति अक्ष कितने हैं?","भुजा 8 वाले वर्ग का परिमाप:","किस आकृति के सममिति अक्ष नहीं हैं?","5×9 आयत का परिमाप:","पतंग के सममिति अक्ष कितने हैं?"
    ], c: {
      0:["त्रिभुज","वर्ग","पंचभुज","षट्भुज"], 1:["0","1","अनंत","4"],
      4:["विषमबाहु त्रिभुज","वर्ग","अनियमित पंचभुज","यादृच्छिक आकृति"],
      6:["3 सममिति अक्ष","4 सममिति अक्ष","5 सममिति अक्ष","कोई सममिति नहीं"],
      8:["वृत्त","समद्विबाहु त्रिभुज","वर्ग","सम षट्भुज"],
      13:["वृत्त","वर्ग","विषमबाहु त्रिभुज","समबाहु त्रिभुज"]
    }},
    "4": { q: [
      "घन के किनारे कितने हैं?","घन के फलक कितने हैं?","घन के शीर्ष कितने हैं?","चतुष्फलक के फलक कितने हैं?","चतुष्फलक के किनारे कितने हैं?","अष्टफलक के फलक कितने हैं?","अष्टफलक के शीर्ष कितने हैं?","द्वादशफलक के फलक कितने हैं?","द्वादशफलक के किनारे कितने हैं?","विंशफलक के फलक कितने हैं?","चतुष्फलक के शीर्ष कितने हैं?","घन के कितने फलक आकार में समान हैं?","अष्टफलक के किनारे कितने हैं?","चतुष्फलक एक प्रकार का है:","घन के प्रत्येक शीर्ष पर कितने फलक मिलते हैं?","अष्टफलक के प्रत्येक शीर्ष पर कितने किनारे मिलते हैं?"
    ], c: {
      13:["पिरामिड","प्रिज़्म","प्लेटोनिक ठोस","बेलन"]
    }},
    "5": { q: [
      "20 फलकों वाले बहुफलक की पहचान करें:","विंशफलक के शीर्ष कितने हैं?","घन एक प्रकार का है:","त्रिभुजाकार प्रिज़्म के फलक कितने हैं?","वर्गाकार पिरामिड के फलक कितने हैं?","त्रिभुजाकार प्रिज़्म के किनारे कितने हैं?","कौन प्लेटोनिक ठोस नहीं है?","द्वादशफलक के शीर्ष कितने हैं?","पंचभुजाकार प्रिज़्म के फलक कितने हैं?","पंचभुजाकार प्रिज़्म के किनारे कितने हैं?","षट्भुजाकार प्रिज़्म के फलक कितने हैं?","त्रिभुजाकार पिरामिड को यह भी कहते हैं:","विंशफलक के किनारे कितने हैं?","घन के कितने दैर्ध्यिक विकर्ण हैं?","षट्भुजाकार प्रिज़्म के शीर्ष कितने हैं?","आयताकार समांतर षट्फलक के फलक कितने हैं?"
    ], c: {
      0:["द्वादशफलक","विंशफलक","अष्टफलक","चतुष्फलक"], 2:["पिरामिड","प्रिज़्म","प्लेटोनिक ठोस","बेलन"],
      6:["घन","चतुष्फलक","बेलन","अष्टफलक"], 11:["चतुष्फलक","अष्टफलक","द्वादशफलक","विंशफलक"]
    }}
  }},
};
