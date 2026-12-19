---
titolo: Simulazioni acustiche in Blender — AuVi a confronto con Odeon
categoria: Others
anno: 2025
copertina: copertina.jpg
intro: Un confronto tra AuVi, un add-on open source per Blender, e Odeon, lo standard professionale, nel calcolo della risposta all'impulso di una stanza.
software: Blender, AuVi, Odeon
crediti: Lorenzo Avataneo · Gaia Campisi · Alberto Taddei
contesto: Ingegneria del suono 2024/2025, Politecnico di Torino
---
Una simulazione acustica serve a ottenere la risposta all'impulso di un ambiente, con costi contenuti, tempi ridotti e la possibilità di prevedere il risultato prima di costruire. Il progetto presenta i principali algoritmi di calcolo geometrico (Image Source, Early Scattering, Ray-Tracing e Radiosity) e li mette alla prova in Blender con l'add-on AuVi.

## Cosa abbiamo fatto

Abbiamo ricreato in Blender la pianta usata per l'esercitazione di Odeon, rispettando le dimensioni, e abbiamo inserito sorgenti e microfoni come empty con il relativo tag. I coefficienti di assorbimento e di scattering dei materiali sono stati impostati a mano, banda per banda. Con il *light sensor* abbiamo visualizzato in 3D il tempo di riverberazione (T60) su un piano all'altezza della stanza.

## Odeon contro AuVi

Odeon resta lo standard professionale per accuratezza e completezza, con tutti i parametri ISO 3382 (EDT, C50, T30…). AuVi è open source, più accessibile e integrato direttamente in Blender: utile per la didattica e per i prototipi rapidi, anche se tende a forme semplici e ha una libreria di materiali limitata.

<!-- LINK DA INSERIRE: nella riga sotto cancella i segni di commento (all'inizio e alla fine) e metti al posto di INCOLLA-QUI il link Canva di sola visualizzazione (finisce con /view). Vedi LINK-DA-CARICARE.md -->
<!-- [Guarda la presentazione completa su Canva](INCOLLA-QUI) -->
