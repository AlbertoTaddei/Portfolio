---
titolo: Ronin
categoria: Tech Art & VFX
anno: 2026
copertina: copertina.jpg
intro: Un cortometraggio in Unreal Engine 5, in bianco e nero come un vecchio film di samurai: un ronin assedia il castello di un daimyo.
contesto: Technical Art for Cinema and Media Industries, Politecnico di Torino (2026)
crediti: Alberto Taddei · Simone Aronica
software: Unreal Engine 5.7, MetaHuman, Rokoko, Niagara, Blender, DaVinci Resolve
ruolo: Animazione · Luci · Regia · Storyboard · Rig · Doppiaggio
bozza: sì
---
Giappone, periodo Sengoku, 1597. Un ronin assedia da solo il castello di Karasuyama e arriva nella stanza di guerra del daimyo, che beve sake mentre fuori il rumore della battaglia si spegne. I due parlano di ordine e di caos, di luce che non esiste senza il buio, poi si battono. La scena finisce sul nero, con il suono delle lame.

## Lo stile

Il riferimento è Kurosawa. Abbiamo girato in 4:3, con la resa di una pellicola Super 35 e un post process in scala di grigi. L'inquadratura di apertura è un 50mm sul castello con il fumo che sale, il primo piano del ronin è un 105mm, il duello un 40mm da terra.

## I personaggi

Ronin e daimyo sono due MetaHuman. I vestiti sono fatti su misura con il Modeling Mode di Unreal e i MetaHuman Wearables, gli accessori sono agganciati ai socket, i capelli sono groom creati in Blender ed esportati con il Groom Exporter.

I dialoghi sono stati scritti in inglese, tradotti con un traduttore automatico e fatti controllare da una persona madrelingua. Le voci giapponesi le abbiamo registrate dopo aver studiato le more, per avere il ritmo giusto.

## L'animazione

Abbiamo confrontato la tuta Rokoko Smartsuit Pro, prestata dal Visionary Lab, con il motion capture basato su AI, e poi sistemato a mano il retargeting e il jitter. Per i volti abbiamo costruito un rig facciale fai da te con Capture Manager e Live Link Hub. Gli oggetti che i personaggi impugnano sono agganciati alle mani con i socket.

## Cinematica e VFX

Le inquadrature sono montate in Sequencer, con un master shot e sottosequenze condivise, una per ogni shot. I sottotitoli sono closed caption in Unreal e vengono incisi nel video finale con DaVinci Resolve. Il render esce da Movie Render Queue.

In Niagara abbiamo fatto la pioggia, con un evento di collisione che genera gli schizzi, e i fuochi che si trasformano in fumo, con curl noise. Solo il fuoco gira su GPU.

<!-- DA COMPLETARE: la tuta mocap: hai indossato tu la tuta (recitato) o l'hai solo preparata? Chi ha scritto la scena? Aggiungi il video finale (su YouTube) e due o tre screenshot. Nel campo "ruolo" in alto scrivi cosa hai fatto tu e cosa Simone. -->
