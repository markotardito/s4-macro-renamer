# Torso S4 Macro Renamer 🎛️

Una web app interattiva per rinominare i macro del tuo Torso S4 direttamente dal file `project.json`.

## Features

✨ Interfaccia moderna e intuitiva
📁 Carica e scarica file direttamente dal browser
✅ Validazione del JSON
💾 Mantiene tutti gli altri dati intatti - modifica SOLO i nomi dei macro
🎯 Supporta 12 macro (8 MACRO + 4 ACTION)

## Come usare

1. **Carica** il tuo `project.json` dal S4
2. **Rinomina** i 12 macro come preferisci
3. **Scarica** il file modificato
4. **Trasferisci** il file nel tuo S4

## Setup Locale

### Requisiti
- Node.js 16+ 
- npm o yarn

### Installazione

```bash
# Installa le dipendenze
npm install

# Avvia il server di sviluppo
npm start
```

L'app sarà disponibile su `http://localhost:3000`

### Build per la produzione

```bash
npm build
```

Questo creerà una cartella `build/` con i file ottimizzati.

## Deploy su Vercel (CONSIGLIATO)

### Metodo 1: Da GitHub (più facile)

1. **Crea un repo GitHub**
   - Vai su [github.com/new](https://github.com/new)
   - Crea un repo chiamato `s4-macro-renamer`

2. **Carica i file**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/s4-macro-renamer.git
   git push -u origin main
   ```

3. **Deploy su Vercel**
   - Vai su [vercel.com](https://vercel.com)
   - Clicca "New Project"
   - Importa il tuo repo GitHub
   - Clicca "Deploy"
   - ✅ Done! Avrai un URL tipo `s4-macro-renamer.vercel.app`

### Metodo 2: Vercel CLI

```bash
npm install -g vercel
vercel
```

Segui le istruzioni interactive.

## Deploy su Netlify

1. **Installa Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Deploy**
   ```bash
   npm build
   netlify deploy --prod --dir=build
   ```

3. ✅ Ottieni un URL live

## Deploy su server proprio

Se hai un server (VPS, Heroku, ecc.):

```bash
# Build
npm run build

# Il contenuto della cartella 'build/' va nel tuo server web (nginx, apache, ecc.)
```

## Troubleshooting

**"npm: command not found"**
- Installa Node.js da [nodejs.org](https://nodejs.org)

**La app non carica i nomi attuali dal file**
- Assicurati che il file JSON abbia la struttura corretta
- Controlla che la sezione `settings.perform_settings` esista

**Errore nel download del file**
- Prova un browser diverso (Chrome, Firefox, Safari)
- Assicurati che il browser non blocchi il download

## Struttura del Progetto

```
.
├── public/
│   └── index.html
├── src/
│   ├── App.jsx          (Componente principale)
│   ├── index.js         (Entry point)
│   └── index.css        (Tailwind CSS)
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## Tecnologie utilizzate

- **React 18** - UI framework
- **Tailwind CSS** - Styling
- **Lucide Icons** - Icone
- **Vercel** - Hosting

## License

MIT

## Support

Per domande o problemi, apri un issue su GitHub! 🙌
