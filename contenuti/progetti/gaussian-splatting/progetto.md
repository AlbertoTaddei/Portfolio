---
titolo: Gaussian Splatting
categoria: Tech Art & VFX
anno: 2026
copertina: copertina.jpg
intro: Il castello di Avigliana ricostruito in 3D da centinaia di fotografie con il Gaussian Splatting, confrontato con la fotogrammetria e portato in Unreal Engine.
crediti: Alberto Taddei · Simone Aronica
contesto: Technical Art for Cinema and Media Industries, Politecnico di Torino (2026)
software: COLMAP, LichtFeld Studio, SuperSplat, Brush, RealityScan, Blender, Unreal Engine 5
# ruolo: DA COMPLETARE (cosa hai fatto tu, diviso da quello di Simone)
bozza: sì
---
Il Gaussian Splatting ricostruisce una scena 3D a partire da fotografie. Invece di una mesh di poligoni, lo spazio è descritto da milioni di macchie colorate (le gaussiane): riflessi e dettagli minuti vengono meglio che con la fotogrammetria, e il modello si naviga in tempo reale.

Per il quarto esercizio del corso, "Recreating Life", abbiamo scelto il castello di Avigliana e ci siamo dati una regola: solo fotografie, niente video, e tutta la lavorazione in locale, senza servizi online.

## La cattura

Prima del sopralluogo abbiamo studiato l'area con uno scouting virtuale. Poi siamo andati con tre macchine diverse, per vedere cosa dà ciascuna: una Insta360 X5 (360°), un drone DJI Mini 4K e una Canon 400D. In totale più di 1700 immagini, tra panoramiche, riprese aeree e dettagli.

## Pulizia dei dati

Il dataset era troppo grande per un primo splat, quindi abbiamo scritto uno script che scarta le immagini con persone ben visibili (modello YOLOv8), quelle sfocate (varianza del Laplaciano) e quelle troppo simili alle precedenti (hash delle immagini). Ne sono rimaste circa 740.

In media il 32% di ogni foto era cielo, un dato inutile per noi, perché il cielo in motore si ricrea con uno skybox. Un secondo script crea una maschera del cielo con il modello SegFormer-B5. Le immagini 360° vengono prima trasformate in fotogrammi piani, con 6 camere virtuali per immagine.

## La pipeline

COLMAP calcola le pose delle camere, LichtFeld Studio addestra lo splat, SuperSplat serve per la pulizia a mano, Brush per vederlo al volo. Per il confronto con la fotogrammetria abbiamo riusato il lavoro di COLMAP in RealityScan e poi ripulito la mesh in Blender.

## Cosa abbiamo scoperto

Abbiamo provato quattro set di input: ogni camera da sola e tutte insieme.

- La 360° è la più equilibrata: prende bene sia le parti lontane sia quelle vicine, con pochissimo sforzo.
- Il drone va bene per le zone lontane e irraggiungibili, ma con i contrasti forti produce solo rumore.
- La Canon non ha preso quasi niente di lontano, però ha reso benissimo le texture, anche nelle zone ad alto contrasto.
- Tutte insieme danno il risultato più promettente, ma anche la pulizia più lunga.

Lo splat finale ha circa 3 milioni di gaussiane. L'area centrale ne contiene 2,75 milioni, il 92% dell'informazione. Con la stessa ricostruzione la mesh di fotogrammetria è venuta di 8 milioni di vertici, ridotti a circa un milione. Dove la mesh ha dei buchi lo splat è più trasparente, mentre le ringhiere, che per la mesh sono un problema, nello splat vengono bene.

## In Unreal Engine

In Unreal Engine 5 abbiamo usato NanoGS su una versione semplificata dello splat, perché quella intera era pesante anche per una RTX 5070. Il risultato è più sfocato che in Brush, anche con il TAA spento: la tecnica è promettente, ma il rendering non ci è sembrato ancora maturo.

## Due errori da non rifare

Con una camera piatta un movimento orbitale rende meglio di uno assiale, ed è per questo che catturare un oggetto è più facile che catturare un ambiente. E non si cambiano le regole a metà: avevamo deciso di fare solo foto, poi per recuperare la parte nord del castello, rimasta scoperta per mancanza di tempo, abbiamo girato un video con la 360° in spalla. Non è servito a niente.

<!-- DA COMPLETARE: aggiungi uno screenshot dello splat e il link al video (Video_Gaussian.mp4 su Drive, meglio su YouTube). Poi scrivi nel campo "ruolo" in alto cosa hai fatto tu e cosa Simone. -->
