import React, { useState, useEffect } from 'react';
import datiIniziali from './dati.json';

const tutteLeRicette = [
  { nome: "Riso Basmati (80g) con Macinato Magro (150g) e Zucchine", kcal: 665, ingredienti: ["80g riso basmati", "150g macinato magro", "2 zucchine", "10g olio EVO"] },
  { nome: "Pasta Integrale (80g) al Tonno (120g) e Pomodorini", kcal: 620, ingredienti: ["80g pasta integrale", "120g tonno al naturale", "pomodorini", "15g olio EVO"] },
  { nome: "Pane di Tipo 2 (100g) con Carpaccio di Manzo (150g) e Rucola", kcal: 590, ingredienti: ["100g pane tipo 2", "150g carpaccio manzo", "rucola", "50g grana scaglie", "10g olio"] },
  { nome: "Piadina Light con Fesa di Tacchino (120g) e Mozzarella Leggera", kcal: 610, ingredienti: ["1 piadina all'acqua", "120g fesa tacchino", "1 mozzarella leggera", "foglioline basilico"] },
  { nome: "Ceci in umido (150g) con Fette di Pane Tostato (80g)", kcal: 640, ingredienti: ["150g ceci cotti", "80g pane", "passata di pomodoro", "15g olio EVO"] },
  { nome: "Frittata al forno (3 uova) con Patate (200g) e Broccoli", kcal: 680, ingredienti: ["3 uova intere", "200g patate", "150g broccoli", "10g olio EVO"] },
  { nome: "Salmone al piatto (150g) con Patate al vapore (200g)", kcal: 710, ingredienti: ["150g filetto salmone", "200g patate", "asparagi o verdura verde", "5g olio EVO"] },
  { nome: "Bocconcini di Pollo (180g) al curry con Riso Basmati (70g)", kcal: 650, ingredienti: ["180g petto pollo", "70g riso basmati", "spezie curry", "10g olio EVO"] }
];

// Avatar CSS Animato per simulare la biomeccanica dell'esercizio
const AvatarEsercizio = ({ tipo }) => {
  useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = `
      @keyframes animSquat {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(30px); }
      }
      @keyframes animBilanciereSquat {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(30px); }
      }
      @keyframes animPanca {
        0%, 100% { transform: translateY(-35px); }
        50% { transform: translateY(5px); }
      }
      @keyframes animRowBusto {
        0%, 100% { transform: rotate(25deg); }
        50% { transform: rotate(35deg); }
      }
      @keyframes animRowBraccia {
        0%, 100% { transform: translateX(15px); }
        50% { transform: translateX(-15px); }
      }
      @keyframes animCurl {
        0%, 100% { transform: rotate(0deg); }
        50% { transform: rotate(-110deg); }
      }
      @keyframes animPlank {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(2px); }
      }
    `;
    document.head.appendChild(styleSheet);
    return () => document.head.removeChild(styleSheet);
  }, []);

  const pistaStile = { width: '100%', height: '140px', backgroundColor: '#0d1117', borderRadius: '12px', display: 'flex', justifyContent: 'center', alignItems: 'center', position: 'relative', border: '1px solid #30363d', overflow: 'hidden' };
  const testa = { width: '16px', height: '16px', backgroundColor: '#ffa657', borderRadius: '50%', position: 'absolute' };
  const busto = { width: '6px', height: '40px', backgroundColor: '#58a6ff', position: 'absolute', borderRadius: '3px' };
  const bilanciere = { height: '4px', backgroundColor: '#8b949e', position: 'absolute', borderRadius: '2px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' };
  const disco = { width: '12px', height: '12px', backgroundColor: '#fa7a55', borderRadius: '2px' };

  // 1. SQUAT / GAMBE
  if (tipo === 'gambe') {
    return (
      <div style={pistaStile}>
        <div style={{ animation: 'animSquat 2s infinite ease-in-out', position: 'absolute', width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          {/* Testa */}
          <div style={{ ...testa, top: '25px' }}></div>
          {/* Busto */}
          <div style={{ ...busto, top: '43px' }}></div>
          {/* Bilanciere sulle spalle */}
          <div style={{ ...bilanciere, width: '70px', top: '42px', left: 'calc(50% - 35px)' }}>
            <div style={disco}></div>
            <div style={disco}></div>
          </div>
        </div>
        {/* Pavimento stabile */}
        <div style={{ position: 'absolute', bottom: '25px', width: '100px', height: '4px', backgroundColor: '#30363d', borderRadius: '2px' }}></div>
      </div>
    );
  }

  // 2. PANCA PIANA / SPINTA ORAZZONTALE O VERTICALE
  if (tipo === 'spinta') {
    return (
      <div style={pistaStile}>
        {/* Panca da palestra */}
        <div style={{ position: 'absolute', width: '75px', height: '6px', backgroundColor: '#30363d', top: '80px', left: 'calc(50% - 40px)' }}></div>
        <div style={{ position: 'absolute', width: '4px', height: '25px', backgroundColor: '#30363d', top: '85px', left: 'calc(50% - 30px)' }}></div>
        <div style={{ position: 'absolute', width: '4px', height: '25px', backgroundColor: '#30363d', top: '85px', left: 'calc(50% + 26px)' }}></div>
        
        {/* Corpo disteso immobile */}
        <div style={{ ...testa, top: '63px', left: 'calc(50% - 53px)' }}></div>
        <div style={{ ...busto, width: '45px', height: '6px', top: '69px', left: 'calc(50% - 32px)' }}></div>
        
        {/* Bilanciere che sale e scende sul petto */}
        <div style={{ animation: 'animPanca 1.8s infinite ease-in-out', position: 'absolute', width: '80px', height: '4px', backgroundColor: '#8b949e', top: '70px', left: 'calc(50% - 40px)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ ...disco, width: '6px', height: '16px' }}></div>
          <div style={{ ...disco, width: '6px', height: '16px' }}></div>
        </div>
      </div>
    );
  }

  // 3. ROW MACHINE / LAT MACHINE / TRAZIONE
  if (tipo === 'trazione') {
    return (
      <div style={pistaStile}>
        {/* Sedile macchina */}
        <div style={{ position: 'absolute', width: '30px', height: '4px', backgroundColor: '#30363d', top: '90px', left: 'calc(50% - 25px)' }}></div>
        {/* Struttura Macchina davanti */}
        <div style={{ position: 'absolute', width: '4px', height: '70px', backgroundColor: '#21262d', top: '25px', left: 'calc(50% + 25px)' }}></div>

        {/* Busto che flette leggermente */}
        <div style={{ animation: 'animRowBusto 2s infinite ease-in-out', transformOrigin: 'bottom center', position: 'absolute', width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ ...testa, top: '25px', left: 'calc(50% - 15px)' }}></div>
          <div style={{ ...busto, top: '43px', left: 'calc(50% - 10px)' }}></div>
        </div>

        {/* Cavo/Maniglia che viene tirata */}
        <div style={{ animation: 'animRowBraccia 2s infinite ease-in-out', position: 'absolute', width: '35px', height: '3px', backgroundColor: '#58a6ff', top: '55px', left: 'calc(50% - 5px)' }}>
          <div style={{ width: '3px', height: '12px', backgroundColor: '#8b949e', position: 'absolute', right: 0, top: '-5px' }}></div>
        </div>
      </div>
    );
  }

  // 4. CURL BICIPITI / BRACCIA
  if (tipo === 'braccia') {
    return (
      <div style={pistaStile}>
        {/* Corpo Fisso */}
        <div style={{ ...testa, top: '25px', left: 'calc(50% - 15px)' }}></div>
        <div style={{ ...busto, top: '43px', left: 'calc(50% - 10px)' }}></div>
        
        {/* Avambraccio che ruota sul gomito */}
        <div style={{ position: 'absolute', top: '56px', left: 'calc(50% - 8px)', width: '3px', height: '22px', backgroundColor: '#ffa657', animation: 'animCurl 1.5s infinite ease-in-out', transformOrigin: 'top center' }}>
          {/* Manubrio/Peso finale */}
          <div style={{ width: '10px', height: '10px', backgroundColor: '#fa7a55', borderRadius: '50%', position: 'absolute', bottom: '-5px', left: '-4px' }}></div>
        </div>
      </div>
    );
  }

  // 5. PLANK / ISOMETRIA
  return (
    <div style={pistaStile}>
      <div style={{ animation: 'animPlank 1s infinite ease-in-out', position: 'absolute', width: '100%', height: '100%' }}>
        {/* Corpo perfettamente allineato in orizzontale */}
        <div style={{ ...testa, top: '58px', left: 'calc(50% + 35px)' }}></div>
        <div style={{ ...busto, width: '70px', height: '6px', top: '64px', left: 'calc(50% - 35px)' }}></div>
        
        {/* Braccio a terra d'appoggio */}
        <div style={{ width: '4px', height: '16px', backgroundColor: '#8b949e', position: 'absolute', top: '70px', left: 'calc(50% + 25px)' }}></div>
        <div style={{ width: '15px', height: '4px', backgroundColor: '#8b949e', position: 'absolute', top: '82px', left: 'calc(50% + 25px)' }}></div>
      </div>
      {/* Pavimento */}
      <div style={{ position: 'absolute', bottom: '50px', width: '120px', height: '4px', backgroundColor: '#30363d', borderRadius: '2px' }}></div>
    </div>
  );
};

function App() {
  const [listaSpesa, setListaSpesa] = useState([]);
  const [schedaAttiva, setSchedaAttiva] = useState('A');
  const [esercizioConGifOpen, setEsercizioConGifOpen] = useState(null);

  const [carichi, setCarichi] = useState(() => {
    const salvati = localStorage.getItem('mel_fitness_carichi');
    return salvati ? JSON.parse(salvati) : datiIniziali.standard_carichi;
  });

  const [menuSettimanale, setMenuSettimanale] = useState([
    { giorno: 'Lunedì', pranzo: tutteLeRicette[0], cena: tutteLeRicette[2], kcalTotali: 1255 },
    { giorno: 'Martedì', pranzo: tutteLeRicette[1], cena: tutteLeRicette[3], kcalTotali: 1230 },
    { giorno: 'Mercoledì', pranzo: tutteLeRicette[4], cena: tutteLeRicette[5], kcalTotali: 1320 },
    { giorno: 'Giovedì', pranzo: tutteLeRicette[6], cena: tutteLeRicette[1], kcalTotali: 1330 },
    { giorno: 'Venerdì', pranzo: tutteLeRicette[7], cena: tutteLeRicette[0], kcalTotali: 1315 },
    { giorno: 'Sabato', pranzo: tutteLeRicette[2], cena: tutteLeRicette[6], kcalTotali: 1300 },
    { giorno: 'Domenica', pranzo: tutteLeRicette[3], cena: { nome: "Cheat Meal! 🍕 (Pasto libero)", kcal: 900, ingredienti: ["Pizza a scelta o cena fuori"] }, kcalTotali: 1510 }
  ]);

  const [nuovoCarico, setNuovoCarico] = useState({ esercizio: '', peso: '' });

  useEffect(() => {
    localStorage.setItem('mel_fitness_carichi', JSON.stringify(carichi));
  }, [carichi]);

  const mescolaMenuSmart = () => {
    const nuovoMenu = menuSettimanale.map((item) => {
      if (item.giorno === 'Domenica') return item;
      let pranzo, cena, sommaKcal, tentativi = 0;
      do {
        pranzo = tutteLeRicette[Math.floor(Math.random() * tutteLeRicette.length)];
        cena = tutteLeRicette[Math.floor(Math.random() * tutteLeRicette.length)];
        sommaKcal = pranzo.kcal + cena.kcal;
        tentativi++;
      } while ((pranzo.nome === cena.nome || sommaKcal < 1200 || sommaKcal > 1400) && tentativi < 100);
      return { ...item, pranzo: pranzo, cena: cena, kcalTotali: sommaKcal };
    });
    setMenuSettimanale(nuovoMenu);
    setListaSpesa([]);
  };

  const generaSpesaDomenica = () => {
    let tuttiIngredienti = [];
    menuSettimanale.forEach(item => {
      tuttiIngredienti = [...tuttiIngredienti, ...item.pranzo.ingredienti, ...item.cena.ingredienti];
    });
    setListaSpesa([...new Set(tuttiIngredienti)]);
  };

  const gestisciSalvataggioCarico = (nomeEsercizio) => {
    if (!nuovoCarico.peso || nuovoCarico.esercizio !== nomeEsercizio) return;
    setCarichi(prev => ({ ...prev, [nomeEsercizio]: parseFloat(nuovoCarico.peso) }));
    setNuovoCarico({ esercizio: '', peso: '' });
  };

  const toggleGif = (nomeEsercizio) => {
    if (esercizioConGifOpen === nomeEsercizio) {
      setEsercizioConGifOpen(null);
    } else {
      setEsercizioConGifOpen(nomeEsercizio);
    }
  };

  const schedeCodice = {
    A: [
      { nome: "Squat con Bilanciere", serie: 4, rep: 6, nota: "Gambe (Cosce e Glutei) - Focus spinta pesante", tipo: "gambe" },
      { nome: "Panca Piana Bilanciere", serie: 4, rep: 8, nota: "Petto - Spinta fondamentale con movimento controllato", tipo: "spinta" },
      { nome: "Row Machine (Macchina)", serie: 4, rep: 8, nota: "Dorso - Trazione orizzontale guidata e stabile", tipo: "trazione" },
      { nome: "Curl con Manubri (Bicipiti)", serie: 3, rep: 10, nota: "Braccia - Isolamento bicipiti con rotazione", tipo: "braccia" },
      { nome: "Plank Addominali", serie: 3, rep: "45s", nota: "Core - Stabilità e addome profondo", tipo: "isometria" }
    ],
    B: [
      { nome: "Stacco Rumeno Manubri", serie: 4, rep: 8, nota: "Glutei e Femorali - Catena posteriore", tipo: "gambe" },
      { nome: "Trazioni Assistite (Macchina)", serie: 4, rep: 8, nota: "Dorso - Focus trazione verticale", tipo: "trazione" },
      { nome: "Shoulder Press Seduta", serie: 3, rep: 10, nota: "Spalle - Spinta verticale con manubri", tipo: "spinta" },
      { nome: "Leg Press", serie: 3, rep: 12, nota: "Gambe e Glutei - Spinta controllata alla macchina", tipo: "gambe" },
      { nome: "Pushdown Cavo Alto (Tricipiti)", serie: 3, rep: 12, nota: "Braccia - Isolamento tricipiti con corda", tipo: "braccia" }
    ],
    C: [
      { nome: "Affondi Posteriori (Carico)", serie: 4, rep: 8, nota: "Gambe - Focus forza a gamba singola", tipo: "gambe" },
      { nome: "Push-Up (Flessioni)", serie: 3, rep: 'Max', nota: "Petto e Braccia - Controllo a corpo libero", tipo: "spinta" },
      { nome: "Dip (su Panca o Parallele)", serie: 3, rep: 10, nota: "Tricipiti, Spalle e Petto - Ottimo multiarticolare", tipo: "spinta" },
      { nome: "Goblet Squat con Manubrio", serie: 3, rep: 12, nota: "Gambe - Squat profondo con carico al petto", tipo: "gambe" },
      { nome: "Plank Laterale", serie: 3, rep: "30s", nota: "Core - Stabilità obliqua", tipo: "isometria" }
    ],
    D: [
      { nome: "Leg Press", serie: 4, rep: 10, nota: "Gambe e Glutei - Focus carico progressivo pesante", tipo: "gambe" },
      { nome: "Lat Machine", serie: 4, rep: 10, nota: "Dorso - Trazione verticale classica", tipo: "trazione" },
      { nome: "Panca Piana Bilanciere (Richiamo)", serie: 3, rep: 10, nota: "Petto - Variante di spinta più stabile", tipo: "spinta" },
      { nome: "Stacco Rumeno Leggero", serie: 3, rep: 12, nota: "Femorali/Glutei - Lavoro di allungamento controllato", tipo: "gambe" },
      { nome: "Crunch Addominali / Reverse", serie: 3, rep: 15, nota: "Core - Focus addome", tipo: "isometria" }
    ]
  };

  const ruotaScheda = () => {
    const ordine = ['A', 'B', 'C', 'D'];
    const prossimoIndice = (ordine.indexOf(schedaAttiva) + 1) % ordine.length;
    setSchedaAttiva(ordine[prossimoIndice]);
    setEsercizioConGifOpen(null);
  };

  const eserciziOggi = schedeCodice[schedaAttiva];

  const styles = {
    container: { fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif', padding: '20px', backgroundColor: '#0d1117', color: '#c9d1d9', minHeight: '100vh', maxWidth: '480px', margin: '0 auto', boxSizing: 'border-box' },
    header: { textAlign: 'center', marginBottom: '25px' },
    title: { color: '#f0f6fc', fontSize: '2rem', fontWeight: '800', margin: '0' },
    card: { backgroundColor: '#161b22', border: '1px solid #30363d', borderRadius: '16px', padding: '20px', marginBottom: '20px', display: 'flex', flexDirection: 'column', alignItems: 'stretch' },
    cardTitle: { margin: '0 0 15px 0', fontSize: '1.2rem', fontWeight: '700', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    toggleBtn: { backgroundColor: '#1f6feb', border: 'none', color: '#fff', padding: '8px 14px', borderRadius: '20px', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 'bold' },
    exerciseBlock: { borderBottom: '1px solid #21262d', paddingBottom: '14px', marginBottom: '14px', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', textAlign: 'left' },
    exerciseTopRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', marginBottom: '6px', width: '100%' },
    infoCol: { display: 'flex', flexDirection: 'column', flex: '1', alignItems: 'flex-start', textAlign: 'left', cursor: 'pointer' },
    badge: { backgroundColor: '#21262d', color: '#58a6ff', padding: '4px 10px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold', border: '1px solid #30363d', whiteSpace: 'nowrap', alignSelf: 'flex-start' },
    inputRow: { display: 'flex', gap: '8px', marginTop: '10px', alignItems: 'center', width: '100%', justifyContent: 'flex-start' },
    input: { backgroundColor: '#0d1117', border: '1px solid #30363d', borderRadius: '6px', color: '#fff', padding: '6px 10px', fontSize: '0.85rem', width: '75px', boxSizing: 'border-box' },
    saveBtn: { backgroundColor: '#21262d', border: '1px solid #30363d', color: '#58a6ff', borderRadius: '6px', padding: '6px 12px', fontSize: '0.8rem', cursor: 'pointer', fontWeight: '600' },
    dayRow: { padding: '12px 0', borderBottom: '1px solid #21262d', textAlign: 'left' },
    button: { backgroundColor: '#238636', color: '#fff', border: 'none', padding: '12px', borderRadius: '12px', fontSize: '1rem', fontWeight: '700', cursor: 'pointer', width: '100%' },
    shuffleBtn: { backgroundColor: '#ffa657', color: '#0d1117', border: 'none', padding: '8px 14px', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 'bold', cursor: 'pointer' },
    kcalBadge: { fontSize: '0.75rem', backgroundColor: '#238636', color: '#fff', padding: '3px 8px', borderRadius: '6px', fontWeight: 'bold' },
    gifContainer: { width: '100%', marginTop: '10px', boxSizing: 'border-box' }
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
          <button style={styles.toggleBtn} onClick={ruotaScheda}>
            Prossima Scheda ➡️
          </button>
        </div>
        <div style={{color: '#fff', fontSize: '0.85rem', backgroundColor: '#bf4b21', padding: '6px 12px', borderRadius: '6px', marginBottom: '15px', fontWeight: 'bold', alignSelf: 'flex-start', textTransform: 'uppercase'}}>
          🏋️‍♂️ FULL BODY - SCHEDA {schedaAttiva} (~60 min)
        </div>
        
        {eserciziOggi.map((es, index) => {
          const haCaricoTracciato = carichi[es.nome] !== undefined;
          const isGifOpen = esercizioConGifOpen === es.nome;
          
          return (
            <div key={index} style={styles.exerciseBlock}>
              <div style={styles.exerciseTopRow}>
                <div style={styles.infoCol} onClick={() => toggleGif(es.nome)}>
                  <div style={{color: '#f0f6fc', fontWeight: '600', fontSize: '0.95rem', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '6px'}}>
                    {es.nome} <span style={{fontSize: '0.7rem', color: '#8b949e'}}>{isGifOpen ? '▲' : '▼'}</span>
                  </div>
                  <div style={{fontSize: '0.75rem', color: '#8b949e', marginTop: '2px', lineHeight: '1.3', textAlign: 'left'}}>{es.nota}</div>
                  {haCaricoTracciato && (
                    <div style={{fontSize: '#0.8rem', color: '#58a6ff', marginTop: '6px', fontWeight: '600', textAlign: 'left'}}>
                      🎯 Carico Precedente: {carichi[es.nome]} kg
                    </div>
                  )}
                </div>
                <span style={styles.badge}>{es.serie}x{es.rep}</span>
              </div>

              {/* CONTENITORE AVATAR BIOMECCANICO NATIVO */}
              {isGifOpen && (
                <div style={styles.gifContainer}>
                  <AvatarEsercizio tipo={es.tipo} />
                </div>
              )}

              <div style={styles.inputRow}>
                <input 
                  type="number" 
                  placeholder="Kg" 
                  style={styles.input} 
                  value={nuovoCarico.esercizio === es.nome ? nuovoCarico.peso : ''}
                  onChange={(e) => setNuovoCarico({ esercizio: es.nome, peso: e.target.value })} 
                />
                <button style={styles.saveBtn} onClick={() => gestisciSalvataggioCarico(es.nome)}>
                  Salva Carico
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* CARD DIETA */}
      <section style={styles.card}>
        <div style={styles.cardTitle}>
          <span style={{color: '#ffa657'}}>📅 DIETA BILANCIATA</span>
          <button style={styles.shuffleBtn} onClick={mescolaMenuSmart}>
            Mescola Menu 🔀
          </button>
        </div>
        <div>
          {menuSettimanale.map((item, index) => (
            <div key={index} style={styles.dayRow}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px'}}>
                <span style={{color: '#58a6ff', fontWeight: '600', fontSize: '0.9rem'}}>{item.giorno}</span>
                <span style={styles.kcalBadge}>{item.kcalTotali} kcal</span>
              </div>
              <div style={{fontSize: '#0.85rem', color: '#e6edf3', lineHeight: '1.4', textAlign: 'left'}}>☀️ <span style={{color: '#8b949e'}}>Pranzo:</span> {item.pranzo.nome}</div>
              <div style={{fontSize: '#0.85rem', color: '#e6edf3', marginTop: '3px', lineHeight: '1.4', textAlign: 'left'}}>🌙 <span style={{color: '#8b949e'}}>Cena:</span> {item.cena.nome}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CARD SPESA */}
      <section style={styles.card}>
        <h2 style={{margin: '0 0 15px 0', fontSize: '1.2rem', color: '#3fb950', textAlign: 'left'}}>🛒 DOMENICA LOGISTICA</h2>
        <button style={styles.button} onClick={generaSpesaDomenica}>
          Genera Lista della Spesa
        </button>

        {listaSpesa.length > 0 && (
          <div style={{marginTop: '15px', backgroundColor: '#0d1117', padding: '12px', borderRadius: '12px', border: '1px dashed #238636', textAlign: 'left'}}>
            <ul style={{ margin: 0, paddingLeft: '15px', fontSize: '0.85rem', lineHeight: '1.6', color: '#c9d1d9', textAlign: 'left' }}>
              {listaSpesa.map((ing, i) => <li key={i}>{ing}</li>)}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}

export default App;