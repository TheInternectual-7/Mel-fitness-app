import React, { useState, useEffect } from 'react';
import datiIniziali from './dati.json';

const tutteLeRicette = [
  { nome: "Riso Basmati (80g) con Macinato Magro (150g), Zucchine e Olio EVO", kcal: 650, ingredienti: ["80g riso basmati", "150g macinato magro di bovino", "2 zucchine grandi", "15g olio EVO"] },
  { nome: "Pasta Integrale (80g) al Tonno (120g) con Pomodorini e Olio EVO", kcal: 620, ingredienti: ["80g pasta integrale", "120g tonno al naturale", "150g pomodorini ciliegino", "15g olio EVO"] },
  { nome: "Pane Tostato (100g) con Carpaccio di Manzo (150g), Rucola, Grana e Olio EVO", kcal: 640, ingredienti: ["100g pane integrale", "150g carpaccio di manzo", "rucola q.b.", "30g grana", "10g olio EVO"] },
  { nome: "Piadina Light all'Acqua con Fesa di Tacchino (140g), Mozzarella Leggera e Rucola", kcal: 610, ingredienti: ["1 piadina all'acqua", "140g fesa di tacchino", "125g mozzarella leggera", "rucola q.b."] },
  { nome: "Zuppa di Ceci (150g) in umido con Rosmarino, Olio EVO e Pane Tostato (80g)", kcal: 630, ingredienti: ["150g ceci cotti", "80g pane di tipo 2", "100g passata pomodoro", "15g olio EVO"] },
  { nome: "Frittata al forno (3 uova) con Patate (200g), Broccoli e Olio EVO", kcal: 660, ingredienti: ["3 uova intere bio", "200g patate", "150g broccoli", "10g olio EVO"] },
  { nome: "Salmone al piatto (150g) con Patate al vapore (200g) ed Erba Cipollina", kcal: 645, ingredienti: ["150g filetto di salmone", "200g patate al vapore", "5g olio EVO"] },
  { nome: "Bocconcini di Pollo (180g) al Curry con Riso Basmati (70g) e Olio EVO", kcal: 655, ingredienti: ["180g petto di pollo", "70g riso basmati", "curry e spezie", "15g olio EVO"] }
];

const DescrizioneEsercizio = ({ nome }) => {
  const descrizioni = {
    "Squat con Bilanciere": "Assetto stabile, piedi larghezza spalle extraruotati di ~15°. Scendi spingendo indietro il bacino come se dovessi sederti, ginocchia in linea con le punte dei piedi. Mantieni il petto aperto e spingi forte con tutta la pianta del piede.",
    "Panca Piana Bilanciere": "Sdraiata sulla panca, piedi piantati a terra, scapole addotte (unite) e depresse. Porta il bilanciere al petto (linea sotto i capezzoli) controllando la discesa ed estendi le braccia senza perdere l'assetto delle spalle.",
    "Row Machine (Macchina)": "Siediti con il petto ben aderente al cuscino. Afferra le maniglie e tira portando i gomiti indietro, immaginando di stringere una moneta tra le scapole. Rilascia il carico controllando il movimento senza farti strattonare.",
    "Curl con Manubri (Bicipiti)": "In piedi o seduta, gomiti bloccati vicino ai fianchi. Ruota i palmi verso l'alto mentre sollevi i manubri (supinazione). Strizza il bicipite in cima e scendi lentamente distendendo quasi del tutto il braccio.",
    "Plank Addominali": "Posa i gomiti sotto le spalle e solleva il corpo sugli avambracci e sulle punte dei piedi. Spingi l'addome verso l'interno, stringi i glutei e mantieni il corpo in linea retta senza crollare con il bacino.",
    "Stacco Rumeno Manubri": "In piedi, manubri davanti alle cosce. Spingi indietro il bacino mantenendo le gambe semi-tese (ginocchia sbloccate ma fisse). Scendi finché senti allungare i femorali e i glutei, mantenendo la schiena dritta. Risali strizzando i glutei.",
    "Trazioni Assistite (Macchina)": "Afferra la sbarra con presa prona (palmi in avanti) più larga delle spalle. Tira il corpo verso l'alto portando il petto verso la sbarra e i gomiti verso i fianchi. Controlla la discesa in modo fluido.",
    "Shoulder Press Seduta": "Schiene ben appoggiata, manubri all'altezza delle orecchie con i gomiti leggermente inclinati in avanti (non del tutto aperti). Spingi i pesi verso l'alto sopra la testa senza farli toccare e senza incassare il collo.",
    "Leg Press": "Posiziona i piedi sulla pedana (larghezza spalle). Sblocca la sicurezza e piega le ginocchia portandole verso il petto in modo controllato, senza sollevare il sedere dallo schienale. Spingi via la pedana senza bloccare le ginocchia in cima.",
    "Pushdown Cavo Alto (Tricipiti)": "In piedi davanti al cavo, gomiti incollati ai fianchi. Spingi la corda o la sbarra verso il basso distendendo completamente le braccia. Mantieni le spalle ferme ed evita di aiutarti con il peso del corpo.",
    "Affondi Posteriori (Carico)": "In piedi con i manubri lungo i fianchi. Fai un passo lungo all'indietro e scendi in verticale finché il ginocchio posteriore sfiora il pavimento. La gamba anteriore deve formare un angolo di 90°. Torna in posizione spingendo con il tallone anteriore.",
    "Push-Up (Flessioni)": "Mani a terra poco più larghe delle spalle, corpo teso come in un plank. Scendi toccando il pavimento con il petto (i gomiti devono puntare a 45° indietro, non aperti di lato) e spingi via il pavimento per risalire.",
    "Dip (su Panca o Parallele)": "Mani sul bordo della panca vicine ai fianchi, gambe tese o flesse davanti. Scendi flettendo i gomiti fino a formare un angolo di 90°, mantenendo la schiena vicina alla panca, poi spingi forte verso l'alto.",
    "Goblet Squat con Manubrio": "Afferra un manubrio in verticale davanti al petto (tienilo stretto con entrambe le mani). Esegui uno squat profondo mantenendo il busto il più verticale possibile. Gomiti all'interno delle ginocchia nella fase più bassa.",
    "Plank Laterale": "Sdraiata su un fianco, solleva il bacino appoggiandoti solo sul gomito e sul taglio del piede. Mantieni la linea retta dalla testa ai piedi. Attiva l'obliquo per non far cadere il bacino verso il basso.",
    "Lat Machine": "Afferra la sbarra con presa medio-larga. Tira la sbarra verso la parte alta del petto inclinandoti leggermente all'indietro. Focus sui gomiti che guidano il movimento verso il basso e indietro. Ritorno controllato.",
    "Crunch Addominali / Reverse": "Per il crunch classico: sdraiata, solleva solo le spalle staccando le scapole da terra buttando fuori l'aria. Per il reverse: solleva le gambe e stacca leggermente il bacino da terra portando le ginocchia verso il petto."
  };
  return (
    <div style={{ backgroundColor: '#0d1117', border: '1px solid #30363d', borderRadius: '8px', padding: '12px', marginTop: '10px', fontSize: '0.85rem', color: '#8b949e', textAlign: 'left' }}>
      <strong style={{ color: '#58a6ff', display: 'block', marginBottom: '4px' }}>💡 Tips Esecuzione:</strong>
      {descrizioni[nome] || "Esegui il movimento focalizzandoti sulla massima stabilità."}
    </div>
  );
};

function App() {
  const [listaSpesa, setListaSpesa] = useState([]);
  const [schedaAttiva, setSchedaAttiva] = useState('A');
  const [esercizioAperto, setEsercizioAperto] = useState(null);
  const [statoEdizione, setStatoEdizione] = useState({ giorno: null, pasto: null, valore: "" });

  const [carichi, setCarichi] = useState(() => {
    const salvati = localStorage.getItem('mel_fitness_carichi');
    return salvati ? JSON.parse(salvati) : datiIniziali.standard_carichi;
  });

  const [menuSettimanale, setMenuSettimanale] = useState(() => {
    const menuSalvato = localStorage.getItem('mel_fitness_menu');
    return menuSalvato ? JSON.parse(menuSalvato) : [
      { giorno: 'Lunedì', pranzo: tutteLeRicette[0], cena: tutteLeRicette[2], kcalTotali: 1290 },
      { giorno: 'Martedì', pranzo: tutteLeRicette[1], cena: tutteLeRicette[3], kcalTotali: 1230 },
      { giorno: 'Mercoledì', pranzo: tutteLeRicette[4], cena: tutteLeRicette[5], kcalTotali: 1290 },
      { giorno: 'Giovedì', pranzo: tutteLeRicette[6], cena: tutteLeRicette[1], kcalTotali: 1265 },
      { giorno: 'Venerdì', pranzo: tutteLeRicette[7], cena: tutteLeRicette[0], kcalTotali: 1305 },
      { giorno: 'Sabato', pranzo: tutteLeRicette[2], cena: tutteLeRicette[6], kcalTotali: 1285 },
      { giorno: 'Domenica', pranzo: tutteLeRicette[3], cena: { nome: "Cheat Meal! 🍕 (Pasto libero)", kcal: 900, ingredienti: ["Pizza a scelta o cena fuori"] }, kcalTotali: 1510 }
    ];
  });

  const [nuovoCarico, setNuovoCarico] = useState({ esercizio: '', weight: '' });

  useEffect(() => {
    localStorage.setItem('mel_fitness_carichi', JSON.stringify(carichi));
  }, [carichi]);

  useEffect(() => {
    localStorage.setItem('mel_fitness_menu', JSON.stringify(menuSettimanale));
  }, [menuSettimanale]);

  const mescolaMenuSmart = () => {
    const nuovoMenu = menuSettimanale.map((item) => {
      if (item.giorno === 'Domenica') return item;
      let pranzo, cena, sommaKcal, tentativi = 0;
      do {
        pranzo = tutteLeRicette[Math.floor(Math.random() * tutteLeRicette.length)];
        cena = tutteLeRicette[Math.floor(Math.random() * tutteLeRicette.length)];
        sommaKcal = pranzo.kcal + cena.kcal;
        tentativi++;
      } while ((pranzo.nome === cena.nome || sommaKcal < 1200 || sommaKcal > 1350) && tentativi < 100);
      return { ...item, pranzo: pranzo, cena: cena, kcalTotali: sommaKcal };
    });
    setMenuSettimanale(nuovoMenu);
    setListaSpesa([]);
    setStatoEdizione({ giorno: null, pasto: null, valore: "" });
  };

  const salvaModificaRicetta = (giorno, pasto) => {
    const nuovoMenu = menuSettimanale.map(item => {
      if (item.giorno === giorno) {
        const pastoAggiornato = { ...item[pasto] };
        pastoAggiornato.nome = statoEdizione.valore;
        
        const parti = statoEdizione.valore.split(/ e |, |\+ /i);
        pastoAggiornato.ingredienti = parti.map(p => p.trim()).filter(p => p.length > 0);

        return { ...item, [pasto]: pastoAggiornato };
      }
      return item;
    });
    setMenuSettimanale(nuovoMenu);
    setStatoEdizione({ giorno: null, pasto: null, valore: "" });
  };

  const generaSpesaDomenica = () => {
    let tuttiIngredienti = [];
    menuSettimanale.forEach(item => {
      tuttiIngredienti = [...tuttiIngredienti, ...item.pranzo.ingredienti, ...item.cena.ingredienti];
    });
    setListaSpesa([...new Set(tuttiIngredienti)]);
  };

  const gestisciSalvataggioCarico = (nomeEsercizio) => {
    if (!nuovoCarico.weight || nuovoCarico.esercizio !== nomeEsercizio) return;
    setCarichi(prev => ({ ...prev, [nomeEsercizio]: parseFloat(nuovoCarico.weight) }));
    setNuovoCarico({ esercizio: '', weight: '' });
  };

  const toggleDescrizione = (nomeEsercizio) => {
    setEsercizioAperto(esercizioAperto === nomeEsercizio ? null : nomeEsercizio);
  };

  const generaLinkCalendar = () => {
    const dataOggi = new Date().toISOString().replace(/-|:|\.\d\d\d/g, "").split("T")[0];
    const titolo = encodeURIComponent(`M_Hub: Allenamento Scheda ${schedaAttiva} 🏋️‍♂️`);
    let corpoDettagli = `Full Body - Scheda ${schedaAttiva}\n\nEsercizi Programmati:\n`;
    schedeCodice[schedaAttiva].forEach(es => {
      const pesoAttuale = carichi[es.nome] ? `${carichi[es.nome]} kg` : 'Nessun peso';
      corpoDettagli += `- ${es.nome} (${es.serie}x${es.rep}) -> Target: ${pesoAttuale}\n`;
    });
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${titolo}&dates=${dataOggi}T183000/${dataOggi}T193000&details=${encodeURIComponent(corpoDettagli)}&sf=true&output=xml`;
  };

  const generaLinkCalendarSpesa = () => {
    const oggi = new Date();
    const giorniAllaDomenica = (7 - oggi.getDay()) % 7;
    const prossimaDomenica = new Date(oggi);
    prossimaDomenica.setDate(oggi.getDate() + (giorniAllaDomenica === 0 ? 7 : giorniAllaDomenica));
    const dataDomenicaStr = prossimaDomenica.toISOString().replace(/-|:|\.\d\d\d/g, "").split("T")[0];
    
    const titolo = encodeURIComponent("🛒 M_Hub: Logistica & Spesa Settimanale");
    let corpoDettagli = "Lista della Spesa Generata:\n\n";
    listaSpesa.forEach(ing => { corpoDettagli += `[ ] ${ing}\n`; });
    
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${titolo}&dates=${dataDomenicaStr}T103000/${dataDomenicaStr}T113000&details=${encodeURIComponent(corpoDettagli)}&sf=true&output=xml`;
  };

  const schedeCodice = {
    A: [
      { nome: "Squat con Bilanciere", serie: 4, rep: 6, nota: "Gambe (Cosce/Glutei) - Focus spinta pesante" },
      { nome: "Panca Piana Bilanciere", serie: 4, rep: 8, nota: "Petto - Spinta fondamentale controllata" },
      { nome: "Row Machine (Macchina)", serie: 4, rep: 8, nota: "Dorso - Trazione orizzontale guidata" },
      { nome: "Curl con Manubri (Bicipiti)", serie: 3, rep: 10, nota: "Braccia - Isolamento bicipiti" },
      { nome: "Plank Addominali", serie: 3, rep: "45s", nota: "Core - Stabilità e addome profondo" }
    ],
    B: [
      { nome: "Stacco Rumeno Manubri", serie: 4, rep: 8, nota: "Glutei e Femorali - Catena posteriore" },
      { nome: "Trazioni Assistite (Macchina)", serie: 4, rep: 8, nota: "Dorso - Focus trazione verticale" },
      { nome: "Shoulder Press Seduta", serie: 3, rep: 10, nota: "Spalle - Spinta verticale con manubri" },
      { nome: "Leg Press", serie: 3, rep: 12, nota: "Gambe e Glutei - Spinta controllata alla macchina" },
      { nome: "Pushdown Cavo Alto (Tricipiti)", serie: 3, rep: 12, nota: "Braccia - Isolamento tricipiti con corda" }
    ],
    C: [
      { nome: "Affondi Posteriori (Carico)", serie: 4, rep: 8, nota: "Gambe - Focus forza a gamba singola" },
      { nome: "Push-Up (Flessioni)", serie: 3, rep: 'Max', nota: "Petto e Braccia - Controllo a corpo libero" },
      { nome: "Dip (su Panca o Parallele)", serie: 3, rep: 10, nota: "Tricipiti, Spalle e Petto" },
      { nome: "Goblet Squat con Manubrio", serie: 3, rep: 12, nota: "Gambe - Squat profondo carico al petto" },
      { nome: "Plank Laterale", serie: 3, rep: "30s", nota: "Core - Stabilità obliqua" }
    ],
    D: [
      { nome: "Leg Press", serie: 4, rep: 10, nota: "Gambe e Glutei - Focus carico progressivo" },
      { nome: "Lat Machine", serie: 4, rep: 10, nota: "Dorso - Trazione verticale classica" },
      { nome: "Panca Piana Bilanciere (Richiamo)", serie: 3, rep: 10, nota: "Petto - Variante di spinta più stabile" },
      { nome: "Stacco Rumeno Leggero", serie: 3, rep: 12, nota: "Femorali/Glutei - Lavoro di allungamento" },
      { nome: "Crunch Addominali / Reverse", serie: 3, rep: 15, nota: "Core - Focus addome" }
    ]
  };

  const ruotaScheda = () => {
    const ordine = ['A', 'B', 'C', 'D'];
    const prossimoIndice = (ordine.indexOf(schedaAttiva) + 1) % ordine.length;
    setSchedaAttiva(ordine[prossimoIndice]);
    setEsercizioAperto(null);
  };

  const styles = {
    container: { fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif', padding: '20px', backgroundColor: '#0d1117', color: '#c9d1d9', minHeight: '100vh', maxWidth: '480px', margin: '0 auto', boxSizing: 'border-box' },
    header: { textAlign: 'center', marginBottom: '25px' },
    title: { color: '#f0f6fc', fontSize: '2rem', fontWeight: '800', margin: '0' },
    card: { backgroundColor: '#161b22', border: '1px solid #30363d', borderRadius: '16px', padding: '20px', marginBottom: '20px', display: 'flex', flexDirection: 'column', alignItems: 'stretch' },
    cardTitle: { margin: '0 0 15px 0', fontSize: '1.2rem', fontWeight: '700', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    toggleBtn: { backgroundColor: '#1f6feb', border: 'none', color: '#fff', padding: '8px 14px', borderRadius: '20px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 'bold' },
    calendarBtn: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#21262d', border: '1px solid #30363d', color: '#e6edf3', padding: '8px 12px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: '600', textDecoration: 'none', gap: '6px', marginBottom: '15px' },
    calendarSpesaBtn: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#21262d', border: '1px solid #30363d', color: '#3fb950', padding: '10px 14px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 'bold', textDecoration: 'none', gap: '6px', marginTop: '12px', width: '100%', boxSizing: 'border-box' },
    exerciseBlock: { borderBottom: '1px solid #21262d', paddingBottom: '14px', marginBottom: '14px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' },
    exerciseTopRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', width: '100%' },
    infoCol: { display: 'flex', flexDirection: 'column', flex: '1', alignItems: 'flex-start', cursor: 'pointer' },
    badge: { backgroundColor: '#21262d', color: '#58a6ff', padding: '4px 10px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold', border: '1px solid #30363d' },
    inputRow: { display: 'flex', gap: '8px', marginTop: '10px', width: '100%' },
    input: { backgroundColor: '#0d1117', border: '1px solid #30363d', borderRadius: '6px', color: '#fff', padding: '6px 10px', fontSize: '0.85rem', width: '75px' },
    inputEdit: { backgroundColor: '#0d1117', border: '1px solid #1f6feb', borderRadius: '6px', color: '#fff', padding: '6px', fontSize: '0.85rem', flex: 1, marginRight: '6px' },
    saveBtn: { backgroundColor: '#21262d', border: '1px solid #30363d', color: '#58a6ff', borderRadius: '6px', padding: '6px 12px', fontSize: '0.8rem', cursor: 'pointer' },
    dayRow: { padding: '12px 0', borderBottom: '1px solid #21262d', textAlign: 'left' },
    mealLine: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px', fontSize: '0.85rem' },
    editBtn: { background: 'none', border: 'none', color: '#8b949e', cursor: 'pointer', fontSize: '0.85rem', padding: '0 4px' },
    button: { backgroundColor: '#238636', color: '#fff', border: 'none', padding: '12px', borderRadius: '12px', fontSize: '1rem', fontWeight: '700', cursor: 'pointer', width: '100%' },
    shuffleBtn: { backgroundColor: '#ffa657', color: '#0d1117', border: 'none', padding: '8px 14px', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 'bold', cursor: 'pointer' },
    kcalBadge: { fontSize: '0.75rem', backgroundColor: '#238636', color: '#fff', padding: '3px 8px', borderRadius: '6px', fontWeight: 'bold' }
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>M_Hub ☀️</h1>
        <p style={{color: '#8b949e', margin: '5px 0 0 0'}}>Deficit Energetico Controllato | Mel</p>
      </header>

      {/* CARD ALLENAMENTO */}
      <section style={styles.card}>
        <div style={styles.cardTitle}>
          <span style={{color: '#58a6ff'}}>💪 ALLENAMENTO</span>
          <button style={styles.toggleBtn} onClick={ruotaScheda}>Prossima Scheda ➡️</button>
        </div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: '10px'}}>
          <div style={{color: '#fff', fontSize: '0.85rem', backgroundColor: '#bf4b21', padding: '6px 12px', borderRadius: '6px', marginBottom: '15px', fontWeight: 'bold'}}>
            🏋️‍♂️ FULL BODY - SCHEDA {schedaAttiva}
          </div>
          <a href={generaLinkCalendar()} target="_blank" rel="noopener noreferrer" style={styles.calendarBtn}>📅 Pianifica su Calendar</a>
        </div>
        
        {schedeCodice[schedaAttiva].map((es, index) => (
          <div key={index} style={styles.exerciseBlock}>
            <div style={styles.exerciseTopRow}>
              <div style={styles.infoCol} onClick={() => toggleDescrizione(es.nome)}>
                <div style={{color: '#f0f6fc', fontWeight: '600', fontSize: '0.95rem'}}>
                  {es.nome} {esercizioAperto === es.nome ? '▲' : '▼'}
                </div>
                <div style={{fontSize: '0.75rem', color: '#8b949e', marginTop: '2px'}}>{es.nota}</div>
                {carichi[es.nome] !== undefined && (
                  <div style={{fontSize: '0.85rem', color: '#58a6ff', marginTop: '6px', fontWeight: '600'}}>
                    🎯 Carico Precedente: {carichi[es.nome]} kg
                  </div>
                )}
              </div>
              <span style={styles.badge}>{es.serie}x{es.rep}</span>
            </div>
            {esercizioAperto === es.nome && <DescrizioneEsercizio nome={es.nome} />}
            <div style={styles.inputRow}>
              <input type="number" placeholder="Kg" style={styles.input} value={nuovoCarico.esercizio === es.nome ? nuovoCarico.weight : ''} onChange={(e) => setNuovoCarico({ esercizio: es.nome, weight: e.target.value })} />
              <button style={styles.saveBtn} onClick={() => gestisciSalvataggioCarico(es.nome)}>Salva</button>
            </div>
          </div>
        ))}
      </section>

      {/* CARD DIETA */}
      <section style={styles.card}>
        <div style={styles.cardTitle}>
          <span style={{color: '#ffa657'}}>📅 DIETA BILANCIATA</span>
          <button style={styles.shuffleBtn} onClick={mescolaMenuSmart}>Mescola Menu 🔀</button>
        </div>
        <div>
          {menuSettimanale.map((item, index) => (
            <div key={index} style={styles.dayRow}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px'}}>
                <span style={{color: '#58a6ff', fontWeight: '600', fontSize: '0.9rem'}}>{item.giorno}</span>
                <span style={styles.kcalBadge}>{item.kcalTotali} kcal</span>
              </div>
              
              <div style={styles.mealLine}>
                {statoEdizione.giorno === item.giorno && statoEdizione.pasto === 'pranzo' ? (
                  <div style={{display: 'flex', width: '100%', alignItems: 'center'}}>
                    <input type="text" style={styles.inputEdit} value={statoEdizione.valore} onChange={(e) => setStatoEdizione({...statoEdizione, valore: e.target.value})} />
                    <button style={{...styles.saveBtn, color: '#3fb950'}} onClick={() => salvaModificaRicetta(item.giorno, 'pranzo')}>✓</button>
                  </div>
                ) : (
                  <>
                    <span style={{color: '#e6edf3', flex: 1}}><span style={{color: '#8b949e'}}>☀️ Pranzo:</span> {item.pranzo.nome}</span>
                    <button style={styles.editBtn} onClick={() => setStatoEdizione({ giorno: item.giorno, pasto: 'pranzo', valore: item.pranzo.nome })}>✏️</button>
                  </>
                )}
              </div>

              <div style={styles.mealLine}>
                {statoEdizione.giorno === item.giorno && statoEdizione.pasto === 'cena' ? (
                  <div style={{display: 'flex', width: '100%', alignItems: 'center'}}>
                    <input type="text" style={styles.inputEdit} value={statoEdizione.valore} onChange={(e) => setStatoEdizione({...statoEdizione, valore: e.target.value})} />
                    <button style={{...styles.saveBtn, color: '#3fb950'}} onClick={() => salvaModificaRicetta(item.giorno, 'cena')}>✓</button>
                  </div>
                ) : (
                  <>
                    <span style={{color: '#e6edf3', flex: 1}}><span style={{color: '#8b949e'}}>🌙 Cena:</span> {item.cena.nome}</span>
                    <button style={styles.editBtn} onClick={() => setStatoEdizione({ giorno: item.giorno, pasto: 'cena', valore: item.cena.nome })}>✏️</button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CARD SPESA */}
      <section style={styles.card}>
        <h2 style={{margin: '0 0 15px 0', fontSize: '1.2rem', color: '#3fb950'}}>🛒 DOMENICA LOGISTICA</h2>
        <button style={styles.button} onClick={generaSpesaDomenica}>Genera Lista della Spesa</button>
        {listaSpesa.length > 0 && (
          <div style={{marginTop: '15px'}}>
            <div style={{backgroundColor: '#0d1117', padding: '12px', borderRadius: '12px', border: '1px dashed #238636'}}>
              <ul style={{ margin: 0, paddingLeft: '15px', fontSize: '0.85rem', lineHeight: '1.6', color: '#c9d1d9' }}>
                {listaSpesa.map((ing, i) => <li key={i}>{ing}</li>)}
              </ul>
            </div>
            <a href={generaLinkCalendarSpesa()} target="_blank" rel="noopener noreferrer" style={styles.calendarSpesaBtn}>📅 Aggiungi Spesa a Calendar</a>
          </div>
        )}
      </section>
    </div>
  );
}

export default App;