---
titolo: Worldbuilding in Unreal Engine
categoria: Tech Art & VFX
anno: 2026
copertina: copertina.jpg
intro: Un ambiente costruito in Unreal Engine 5 a partire da un concept in bianco e nero, pensato per essere scalabile, vivo e leggero da renderizzare.
crediti: Alberto Taddei · Simone Aronica
contesto: Technical Art for Cinema and Media Industries, Politecnico di Torino (2026)
ruolo: Environment art · Concept e scena · Terraforming e posizionamento asset
software: Unreal Engine 5.7, PCG, Niagara, Lumen, Blender, Upscayl
# (il campo ruolo è scritto da quello che hai detto: correggilo tu. Resta da chiarire chi ha fatto PCG, ottimizzazione e nuvola)
bozza: sì
---
Il primo esercizio del corso chiedeva di costruire un mondo in Unreal Engine. Siamo partiti da un concept in bianco e nero e dai riferimenti, e da lì abbiamo costruito la scena.

## Un terreno che si può allargare

Il terreno è modulare, così si può estendere senza rifare tutto. Per scolpirlo abbiamo usato Landmass, i Landscape Patches e Unreal Water. I materiali si applicano da soli in base a pendenza e altezza, con maschere per la bagnatura. Per nascondere la ripetizione delle texture abbiamo combinato variazione di colore, variazione del tiling, variazione di texture e sfumature in base alla distanza, più il triplanar mapping e i materiali fisici.

## La vegetazione

Foglie e dettagli sono sparsi con PCG, con il Procedural Vegetation Editor e il Nanite Foliage. Un controller unico regola vento e stagione.

## Una scena viva

Vento sui tessuti e sulla vegetazione, acqua, uccelli in Niagara e illuminazione con Lumen. Per tenere tutto leggero abbiamo usato Megalights, voxel che conservano la forma, trasparenza con dithering e rendering a batch.

## Il colore e la luce

Il tonemapper è AgX, caricato con il plugin OCIO. La nebbia è doppia: l'Exponential Height Fog, con il secondo strato e la distanza di partenza per dare profondità sull'asse z, e un piano di nebbia 2D deformato con un'onda sinusoidale e con dithering.

## Il set dressing

Mesh esterne ricolorate, pezzi di terreno 3D posizionati a mano, texture portate a 8K con Upscayl, shader RVT dei materiali Quixel e decal.

<!-- DA COMPLETARE: scrivi cosa hai fatto tu e cosa Simone (campo "ruolo" in alto). Aggiungi 3 o 4 screenshot (concept b/n accanto al risultato finale) e il video "Tech Overview" dall'Assignement 1 su Drive, meglio su YouTube. -->
