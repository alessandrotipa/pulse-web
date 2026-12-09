# PULSE Web 2.0
App personale, senza firma Apple. Tutte le schede e lo storico sono locali. Nessun account o server per i dati. Il sito pubblico contiene solo il codice.

## Pubblicazione su GitHub Pages
1. Crea un repository **nuovo**, pubblico, `pulse-web` con README. Non modificare quello nativo privato.
2. Clonalo con GitHub Desktop. Copia nella cartella locale la cartella `site`, la cartella `.github` e questo README. Conferma la sostituzione del README. Commit e Push origin.
3. Nel repository web: Settings → Pages → Build and deployment → Source → GitHub Actions.
4. Actions → Pubblica PULSE Web → Run workflow → main → Run workflow. Se il primo workflow partito automaticamente prima della configurazione Pages è rosso, ripetilo dopo il punto 3.
5. Al termine, Settings → Pages mostra l'URL pubblicato. Aprilo in Safari su iPhone → Condividi → Aggiungi alla schermata Home → Apri come app web (se presente) → Aggiungi.
6. Apri dall'icona con Internet attivo; attendi “Offline pronto”. Prova modalità aereo e riapertura. Il PDF viene letto localmente, tramite PDF.js incluso durante la pubblicazione.

## Formato PDF
Testo selezionabile, colonna unica, ogni giorno un'intestazione `Giorno 1 - Nome allenamento`, ogni esercizio una sola riga `Nome esercizio 4 x 10 - Recupero 90 s`. Intervalli e AMRAP supportati. Scansioni senza testo: incolla testo o crea scheda manualmente. Controlla l'anteprima prima di salvare.

## Dati e limiti
Esporta backup JSON dalla Home e conservalo in File. I dati della versione Swift non sono trasferiti automaticamente. La PWA non offre Live Activity, Dynamic Island o notifiche offline a schermo bloccato. Cronometro e countdown usano timestamp reali; suono solo in primo piano e se autorizzato dal browser. I dati possono essere rimossi da iOS o cancellando i dati del sito. Nessun certificato o rinnovo settimanale; l'hosting deve rimanere attivo per installazione e aggiornamenti. Non caricare PDF personali nel repository.
