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
  ru: { questions: {
    "1": { q: [
      "Сколько вершин у шестиугольника?","У какой фигуры 8 сторон?","Сколько сторон у пятиугольника?","Сколько вершин у треугольника?","Какая фигура — четырёхугольник?","Сколько сторон у десятиугольника?","Сколько равных сторон у квадрата?","У какой фигуры 3 стороны?","Сколько вершин у квадрата?","Сколько прямых углов у прямоугольника?","Сколько сторон у семиугольника?","У какой фигуры 6 сторон?","Сколько равных сторон у ромба?","Сколько вершин у девятиугольника?","У какой фигуры 9 сторон?","Сколько пар параллельных сторон у параллелограмма?"
    ], c: {
      1:["Шестиугольник","Семиугольник","Восьмиугольник","Девятиугольник"], 4:["Треугольник","Квадрат","Пятиугольник","Шестиугольник"],
      7:["Квадрат","Треугольник","Пятиугольник","Шестиугольник"], 11:["Пятиугольник","Шестиугольник","Семиугольник","Восьмиугольник"],
      14:["Восьмиугольник","Девятиугольник","Десятиугольник","Одиннадцатиугольник"]
    }},
    "2": { q: [
      "Какой угол равен ровно 90°?","Острый угол меньше:","Тупой угол больше:","Сколько градусов в треугольнике?","У равностороннего треугольника:","Прямоугольный треугольник имеет угол:","У равнобедренного треугольника:","Сколько углов у четырёхугольника?","Развёрнутый угол равен:","Комплементарные углы в сумме дают:","Сумма смежных углов:","У разностороннего треугольника:","Сколько градусов в прямом угле?","У какого треугольника все углы меньше 90°?","Сумма внешних углов любого многоугольника равна:","Сколько градусов в каждом угле равностороннего треугольника?"
    ], c: {
      0:["Острый","Прямой","Тупой","Развёрнутый"], 4:["2 равные стороны","3 равные стороны","4 равные стороны","Нет равных сторон"],
      6:["0 равных сторон","2 равные стороны","3 равные стороны","4 равные стороны"], 11:["0 равных сторон","2 равные стороны","3 равные стороны","Все стороны равны"],
      13:["Прямой","Тупой","Острый","Равносторонний"]
    }},
    "3": { q: [
      "У какой фигуры 4 оси симметрии?","Сколько осей симметрии у круга?","Периметр квадрата со стороной 5:","Периметр равностороннего треугольника со стороной 6:","У какой фигуры вращательная симметрия?","Периметр прямоугольника 4×6:","У правильного пятиугольника:","Периметр правильного шестиугольника со стороной 3:","У какой фигуры 1 ось симметрии?","Периметр правильного восьмиугольника со стороной 4:","Периметр треугольника со сторонами 3,4,5:","Сколько осей симметрии у правильного шестиугольника?","Периметр квадрата со стороной 8:","У какой фигуры нет осей симметрии?","Периметр прямоугольника 5×9:","Сколько осей симметрии у воздушного змея?"
    ], c: {
      0:["Треугольник","Квадрат","Пятиугольник","Шестиугольник"], 1:["0","1","Бесконечно","4"],
      4:["Разносторонний треугольник","Квадрат","Неправильный пятиугольник","Случайная фигура"],
      6:["3 оси симметрии","4 оси симметрии","5 осей симметрии","Нет симметрии"],
      8:["Круг","Равнобедренный треугольник","Квадрат","Правильный шестиугольник"],
      13:["Круг","Квадрат","Разносторонний треугольник","Равносторонний треугольник"]
    }},
    "4": { q: [
      "Сколько рёбер у куба?","Сколько граней у куба?","Сколько вершин у куба?","Сколько граней у тетраэдра?","Сколько рёбер у тетраэдра?","Сколько граней у октаэдра?","Сколько вершин у октаэдра?","Сколько граней у додекаэдра?","Сколько рёбер у додекаэдра?","Сколько граней у икосаэдра?","Сколько вершин у тетраэдра?","Сколько одинаковых по форме граней у куба?","Сколько рёбер у октаэдра?","Тетраэдр — это вид:","Сколько граней сходится в каждой вершине куба?","Сколько рёбер сходится в каждой вершине октаэдра?"
    ], c: {
      13:["Пирамида","Призма","Платоново тело","Цилиндр"]
    }},
    "5": { q: [
      "Определите многогранник с 20 гранями:","Сколько вершин у икосаэдра?","Куб — это вид:","Сколько граней у треугольной призмы?","Сколько граней у квадратной пирамиды?","Сколько рёбер у треугольной призмы?","Что НЕ является платоновым телом?","Сколько вершин у додекаэдра?","Сколько граней у пятиугольной призмы?","Сколько рёбер у пятиугольной призмы?","Сколько граней у шестиугольной призмы?","Треугольная пирамида также называется:","Сколько рёбер у икосаэдра?","Сколько пространственных диагоналей у куба?","Сколько вершин у шестиугольной призмы?","Сколько граней у прямоугольного параллелепипеда?"
    ], c: {
      0:["Додекаэдр","Икосаэдр","Октаэдр","Тетраэдр"], 2:["Пирамида","Призма","Платоново тело","Цилиндр"],
      6:["Куб","Тетраэдр","Цилиндр","Октаэдр"], 11:["Тетраэдр","Октаэдр","Додекаэдр","Икосаэдр"]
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
  ko: { questions: {
    "1": { q: [
      "육각형의 꼭짓점은 몇 개?","변이 8개인 도형은?","오각형의 변은 몇 개?","삼각형의 꼭짓점은 몇 개?","사각형은 무엇?","십각형의 변은 몇 개?","정사각형의 같은 변은 몇 개?","변이 3개인 도형은?","정사각형의 꼭짓점은 몇 개?","직사각형의 직각은 몇 개?","칠각형의 변은 몇 개?","변이 6개인 도형은?","마름모의 같은 변은 몇 개?","구각형의 꼭짓점은 몇 개?","변이 9개인 도형은?","평행사변형의 평행한 변의 쌍은 몇 개인가?"
    ], c: {
      1:["육각형","칠각형","팔각형","구각형"], 4:["삼각형","정사각형","오각형","육각형"],
      7:["정사각형","삼각형","오각형","육각형"], 11:["오각형","육각형","칠각형","팔각형"],
      14:["팔각형","구각형","십각형","십일각형"]
    }},
    "2": { q: [
      "정확히 90°인 각은?","예각은 다음보다 작다:","둔각은 다음보다 크다:","삼각형의 각도 합은?","정삼각형은:","직각삼각형의 한 각은:","이등변삼각형은:","사각형의 각은 몇 개?","평각은:","여각의 합은:","보각의 합은:","부등변삼각형은:","직각은 몇 도?","모든 각이 90° 미만인 삼각형은?","모든 다각형의 외각의 합은:","정삼각형의 각은 몇 도?"
    ], c: {
      0:["예각","직각","둔각","평각"], 4:["같은 변 2개","같은 변 3개","같은 변 4개","같은 변 없음"],
      6:["같은 변 0개","같은 변 2개","같은 변 3개","같은 변 4개"], 11:["같은 변 0개","같은 변 2개","같은 변 3개","모든 변이 같음"],
      13:["직각","둔각","예각","정삼각형"]
    }},
    "3": { q: [
      "대칭축이 4개인 도형은?","원의 대칭축은 몇 개?","한 변이 5인 정사각형의 둘레:","한 변이 6인 정삼각형의 둘레:","회전 대칭이 있는 것은?","4×6 직사각형의 둘레:","정오각형은:","한 변이 3인 정육각형의 둘레:","대칭축이 1개인 도형은?","한 변이 4인 정팔각형의 둘레:","변이 3,4,5인 삼각형의 둘레:","정육각형의 대칭축은 몇 개?","한 변이 8인 정사각형의 둘레:","대칭축이 없는 도형은?","5×9 직사각형의 둘레:","연의 대칭축은 몇 개?"
    ], c: {
      0:["삼각형","정사각형","오각형","육각형"], 1:["0","1","무한","4"],
      4:["부등변삼각형","정사각형","부정오각형","임의의 도형"],
      6:["대칭축 3개","대칭축 4개","대칭축 5개","대칭 없음"],
      8:["원","이등변삼각형","정사각형","정육각형"],
      13:["원","정사각형","부등변삼각형","정삼각형"]
    }},
    "4": { q: [
      "정육면체의 모서리는 몇 개?","정육면체의 면은 몇 개?","정육면체의 꼭짓점은 몇 개?","사면체의 면은 몇 개?","사면체의 모서리는 몇 개?","팔면체의 면은 몇 개?","팔면체의 꼭짓점은 몇 개?","십이면체의 면은 몇 개?","십이면체의 모서리는 몇 개?","이십면체의 면은 몇 개?","사면체의 꼭짓점은 몇 개?","정육면체의 같은 모양 면은 몇 개?","팔면체의 모서리는 몇 개?","사면체는 무엇의 일종?","정육면체의 각 꼭짓점에서 몇 면이 만나는가?","팔면체의 각 꼭짓점에서 몇 모서리가 만나는가?"
    ], c: {
      13:["각뿔","각기둥","플라톤 입체","원기둥"]
    }},
    "5": { q: [
      "면이 20개인 다면체는?","이십면체의 꼭짓점은 몇 개?","정육면체는 무엇의 일종?","삼각기둥의 면은 몇 개?","사각뿔의 면은 몇 개?","삼각기둥의 모서리는 몇 개?","플라톤 입체가 아닌 것은?","십이면체의 꼭짓점은 몇 개?","오각기둥의 면은 몇 개?","오각기둥의 모서리는 몇 개?","육각기둥의 면은 몇 개?","삼각뿔은 또한 다음이라고 한다:","이십면체의 모서리는 몇 개?","정육면체의 공간 대각선은 몇 개?","육각기둥의 꼭짓점은 몇 개?","직육면체의 면은 몇 개?"
    ], c: {
      0:["십이면체","이십면체","팔면체","사면체"], 2:["각뿔","각기둥","플라톤 입체","원기둥"],
      6:["정육면체","사면체","원기둥","팔면체"], 11:["사면체","팔면체","십이면체","이십면체"]
    }}
  }}
};
