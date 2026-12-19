import { useState } from 'react';

// ================= TYPES =================
type TabType = 'perso' | 'groupe';

interface Member {
  prenom: string;
  nom: string;
}

interface FormData {
  concours: string;
  edition: string;
  pole: string;
  date: string;
  ville: string;
  president: string;
  superviseur: string;
  participantNom: string;
  equipeNom: string;
  note: string;
  rang: string;
  membres: Member[];
}

// ================= COMPOSANT =================
export default function CertificateGenerator() {
  const [activeTab, setActiveTab] = useState<TabType>('perso');

  // Date du jour formatée en français
  const today = new Date();
  const dateDuJour = today.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const [formData, setFormData] = useState<FormData>({
    concours: "Concours d'Innovation",
    edition: today.getFullYear().toString(),
    pole: 'Pôle Robotique',
    date: dateDuJour,
    ville: 'Lokossa',
    president: 'Jean Dupont',
    superviseur: 'Rodrigue Ahouandjinou',
    participantNom: 'Kossi Adjovi',
    equipeNom: 'Les Innovateurs',
    note: '18,5 / 20',
    rang: '1ère place',
    membres: [
      { prenom: 'Kossi', nom: 'Adjovi' },
      { prenom: 'Aminata', nom: 'Soglo' },
      { prenom: 'Codjo', nom: 'Houngbédji' },
      { prenom: 'Nadège', nom: 'Dossou' },
    ]
  });

  const handleInputChange = (field: keyof Omit<FormData, 'membres'>, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleMemberChange = (index: number, field: keyof Member, value: string) => {
    const newMembers = [...formData.membres];
    newMembers[index] = { ...newMembers[index], [field]: value };
    setFormData(prev => ({ ...prev, membres: newMembers }));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      {/* ================= STYLES GLOBAUX & IMPRESSION ================= */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,500;1,600&family=Montserrat:wght@300;400;500;600;700;800&family=Dancing+Script:wght@400;500;600;700&family=Oswald:wght@300;400;500;600;700&display=swap');

        body {
          background: radial-gradient(1200px 600px at 10% 0%, rgba(47,111,208,0.35), transparent 60%),
                      radial-gradient(1000px 600px at 90% 100%, rgba(15,43,91,0.45), transparent 60%),
                      linear-gradient(135deg, #0f2b5b 0%, #1e4a94 50%, #2f6fd0 100%);
          min-height: 100vh;
          margin: 0;
        }

        /* --- Styles du certificat (Maquette originale) --- */
        .certificat {
          container-type: inline-size;
          position: relative;
          aspect-ratio: 1.414 / 1;
          overflow: hidden;
          background: radial-gradient(circle at 50% 0%, rgba(47,111,208,0.06), transparent 70%), #ffffff;
          box-shadow: 0 30px 60px -18px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.06);
        }
        .certificat::before, .certificat::after {
          content: ''; position: absolute; pointer-events: none; z-index: 1;
        }
        .certificat::before { inset: 1.2cqw; border: 0.25cqw solid #0f2b5b; }
        .certificat::after { inset: 1.9cqw; border: 0.12cqw solid rgba(47,111,208,0.55); }
        .contenu { position: relative; z-index: 2; height: 100%; }
        .corner {
          position: absolute; width: 1.1cqw; height: 1.1cqw; min-width: 8px; min-height: 8px;
          background: #0f2b5b; transform: rotate(45deg); z-index: 3;
        }
        .corner-hg { top: 0.5cqw; left: 0.5cqw; }
        .corner-hd { top: 0.5cqw; right: 0.5cqw; }
        .corner-bg { bottom: 0.5cqw; left: 0.5cqw; }
        .corner-bd { bottom: 0.5cqw; right: 0.5cqw; }
        .filet { display: flex; align-items: center; gap: 0.8cqw; width: 100%; }
        .filet__line { flex: 1; height: 0.08cqw; background: linear-gradient(90deg, transparent, rgba(47,111,208,0.6)); }
        .filet__line--r { background: linear-gradient(270deg, transparent, rgba(47,111,208,0.6)); }
        .filet__diamond {
          width: 0.9cqw; height: 0.9cqw; min-width: 6px; min-height: 6px;
          background: #2f6fd0; transform: rotate(45deg);
        }
        .tab-btn { transition: all .2s ease; }
        .tab-btn.active { background: #ffffff; color: #0f2b5b; box-shadow: 0 6px 18px -8px rgba(0,0,0,0.4); }

        /* --- Badge rang --- */
        .rang-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.6cqw;
          padding: 0.7cqw 1.8cqw;
          border-radius: 999px;
          background: linear-gradient(135deg, #b8860b, #d4af37, #f0d060);
          color: #0f2b5b;
          font-family: 'Montserrat', sans-serif;
          font-weight: 700;
          font-size: 1.9cqw;
          letter-spacing: 0.04em;
          box-shadow: 0 6px 18px -6px rgba(184,134,11,0.55), inset 0 0 0 0.15cqw rgba(255,255,255,0.45);
        }
        .rang-badge__label {
          font-family: 'Montserrat', sans-serif;
          font-weight: 600;
          font-size: 0.85cqw;
          text-transform: uppercase;
          letter-spacing: 0.22em;
          color: rgba(15,43,91,0.75);
        }
        .rang-badge__value {
          font-family: 'Oswald', sans-serif;
          font-weight: 700;
          font-size: 2.1cqw;
          line-height: 1;
        }

        /* --- Note badge --- */
        .note-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.6cqw;
          padding: 0.7cqw 1.8cqw;
          border-radius: 999px;
          background: linear-gradient(135deg, #0f2b5b, #2f6fd0);
          color: #ffffff;
          font-family: 'Montserrat', sans-serif;
          font-weight: 700;
          font-size: 1.9cqw;
          letter-spacing: 0.04em;
          box-shadow: 0 6px 18px -6px rgba(15,43,91,0.55), inset 0 0 0 0.15cqw rgba(255,255,255,0.25);
        }
        .note-badge__label {
          font-family: 'Montserrat', sans-serif;
          font-weight: 600;
          font-size: 0.85cqw;
          text-transform: uppercase;
          letter-spacing: 0.22em;
          color: rgba(255,255,255,0.75);
        }
        .note-badge__value {
          font-family: 'Oswald', sans-serif;
          font-weight: 700;
          font-size: 2.1cqw;
          line-height: 1;
        }

        /* --- 🖨️ RÈGLES D'IMPRESSION ULTIMES --- */
        @media print {
        @page {
            size: A4 landscape;
            margin: 0;
        }

        html, body {
            margin: 0 !important;
            padding: 0 !important;
            width: 297mm !important;
            height: 210mm !important;
            overflow: hidden !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
        }

        body {
            background: #ffffff !important;
        }

        .no-print { display: none !important; }

        /* Réinitialiser la mise en page externe (flex + padding) */
        .min-h-screen {
            display: block !important;
            padding: 0 !important;
            margin: 0 !important;
            min-height: auto !important;
            gap: 0 !important;
        }

        .w-full.md\:w-2\/3 {
            width: 100% !important;
            padding: 0 !important;
        }

        .overflow-x-auto {
            overflow: visible !important;
            padding: 0 !important;
        }

        /* Forcer le certificat à la taille exacte A4 paysage */
        .certificat {
            width: 297mm !important;
            height: 210mm !important;
            max-width: none !important;
            min-width: none !important;
            margin: 0 !important;
            border-radius: 0 !important;
            box-shadow: none !important;
            overflow: hidden !important;
            page-break-inside: avoid;
            container-type: normal !important;
            position: relative;
        }
        }
      `}</style>

      <div className="min-h-screen flex flex-col md:flex-row p-4 md:p-8 gap-6 font-sans">
        
        {/* ================= PANNEAU DE CONTRÔLE (Caché à l'impression) ================= */}
        <div className="no-print w-full md:w-1/3 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 text-white h-fit">
          <h2 className="font-display text-2xl font-bold mb-6 text-center">Éditeur de Certificat</h2>
          
          <div className="flex items-center gap-2 p-1.5 rounded-full bg-black/20 mb-6">
            <button 
              onClick={() => setActiveTab('perso')}
              className={`tab-btn flex-1 py-2 rounded-full text-sm font-medium ${activeTab === 'perso' ? 'active' : 'text-white/70 hover:text-white'}`}
            >
              👤 Personnel
            </button>
            <button 
              onClick={() => setActiveTab('groupe')}
              className={`tab-btn flex-1 py-2 rounded-full text-sm font-medium ${activeTab === 'groupe' ? 'active' : 'text-white/70 hover:text-white'}`}
            >
              👥 Groupe
            </button>
          </div>

          <div className="space-y-4 text-sm">
            <div>
              <label className="block text-white/70 mb-1">Nom du concours</label>
              <input type="text" value={formData.concours} onChange={(e) => handleInputChange('concours', e.target.value)} className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-white focus:outline-none focus:border-azure" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-white/70 mb-1">Édition</label>
                <input type="text" value={formData.edition} onChange={(e) => handleInputChange('edition', e.target.value)} className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-white focus:outline-none focus:border-azure" />
              </div>
              <div>
                <label className="block text-white/70 mb-1">Pôle</label>
                <input type="text" value={formData.pole} onChange={(e) => handleInputChange('pole', e.target.value)} className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-white focus:outline-none focus:border-azure" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-white/70 mb-1">Ville</label>
                <input type="text" value={formData.ville} onChange={(e) => handleInputChange('ville', e.target.value)} className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-white focus:outline-none focus:border-azure" />
              </div>
              <div>
                <label className="block text-white/70 mb-1">Date</label>
                <input type="text" value={formData.date} onChange={(e) => handleInputChange('date', e.target.value)} className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-white focus:outline-none focus:border-azure" />
              </div>
            </div>

            {activeTab === 'perso' ? (
              <div className="space-y-3">
                <div>
                  <label className="block text-white/70 mb-1">Nom du participant</label>
                  <input type="text" value={formData.participantNom} onChange={(e) => handleInputChange('participantNom', e.target.value)} className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-white focus:outline-none focus:border-azure" />
                </div>
                <div>
                  <label className="block text-white/70 mb-1">Note</label>
                  <input type="text" value={formData.note} onChange={(e) => handleInputChange('note', e.target.value)} className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-white focus:outline-none focus:border-azure" />
                </div>
                <div>
                  <label className="block text-white/70 mb-1">Rang (place)</label>
                  <select value={formData.rang} onChange={(e) => handleInputChange('rang', e.target.value)} className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-white focus:outline-none focus:border-azure">
                    <option className="text-navy" value="1ère place">1ère place</option>
                    <option className="text-navy" value="2ème place">2ème place</option>
                    <option className="text-navy" value="3ème place">3ème place</option>
                  </select>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <label className="block text-white/70 mb-1">Nom de l'équipe</label>
                  <input type="text" value={formData.equipeNom} onChange={(e) => handleInputChange('equipeNom', e.target.value)} className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-white focus:outline-none focus:border-azure" />
                </div>
                <div>
                  <label className="block text-white/70 mb-1">Note de l'équipe</label>
                  <input type="text" value={formData.note} onChange={(e) => handleInputChange('note', e.target.value)} className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-white focus:outline-none focus:border-azure" />
                </div>
                <div>
                  <label className="block text-white/70 mb-1">Rang (place)</label>
                  <select value={formData.rang} onChange={(e) => handleInputChange('rang', e.target.value)} className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-white focus:outline-none focus:border-azure">
                    <option className="text-navy" value="1ère place">1ère place</option>
                    <option className="text-navy" value="2ème place">2ème place</option>
                    <option className="text-navy" value="3ème place">3ème place</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white/70 mb-2">Membres (4)</label>
                  <div className="space-y-2">
                    {formData.membres.map((membre, idx) => (
                      <div key={idx} className="flex gap-2">
                        <input type="text" placeholder="Prénom" value={membre.prenom} onChange={(e) => handleMemberChange(idx, 'prenom', e.target.value)} className="flex-1 bg-white/10 border border-white/20 rounded px-2 py-1.5 text-white text-xs focus:outline-none focus:border-azure" />
                        <input type="text" placeholder="Nom" value={membre.nom} onChange={(e) => handleMemberChange(idx, 'nom', e.target.value)} className="flex-1 bg-white/10 border border-white/20 rounded px-2 py-1.5 text-white text-xs focus:outline-none focus:border-azure" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-white/70 mb-1">Président du jury</label>
                <input type="text" value={formData.president} onChange={(e) => handleInputChange('president', e.target.value)} className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-white focus:outline-none focus:border-azure" />
              </div>
              <div>
                <label className="block text-white/70 mb-1">Superviseur du club</label>
                <input type="text" value={formData.superviseur} onChange={(e) => handleInputChange('superviseur', e.target.value)} className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-white focus:outline-none focus:border-azure" />
              </div>
            </div>

            <div className="pt-4 flex flex-col gap-3">
              <button onClick={handlePrint} className="w-full bg-azure hover:bg-royal text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2">
                🖨️ Imprimer / Sauvegarder en PDF
              </button>
              <p className="text-xs text-white/50 text-center leading-relaxed">
                💡 Dans la fenêtre d'impression :<br/>
                1. Choisissez <strong>"Enregistrer au format PDF"</strong><br/>
                2. Format : <strong>A4 Paysage</strong><br/>
                3. Cochez <strong>"Graphiques d'arrière-plan"</strong>
              </p>
            </div>
          </div>
        </div>

        {/* ================= ZONE DE PRÉVISUALISATION ================= */}
        <div className="w-full md:w-2/3 flex justify-center items-start overflow-x-auto pb-8">
          <div className="w-full max-w-[1040px] min-w-[720px]">
            
            {/* --- CERTIFICAT PERSONNEL --- */}
            {activeTab === 'perso' && (
              <div className="certificat w-full mx-auto my-4 rounded-[4px]">
                <span className="corner corner-hg"></span>
                <span className="corner corner-hd"></span>
                <span className="corner corner-bg"></span>
                <span className="corner corner-bd"></span>

                <div className="contenu flex flex-col items-center px-[7cqw] py-[4cqw]">
                  <header className="flex items-center justify-center">
                    <img src="/assets/logo.png" crossOrigin="anonymous" alt="Digital Innovation Club" className="h-[6cqw] min-h-[40px] max-h-[90px] w-auto max-w-[22cqw] object-contain" />
                  </header>

                  <div className="filet mt-[1.8cqw]">
                    <span className="filet__line"></span>
                    <span className="filet__diamond"></span>
                    <span className="filet__line filet__line--r"></span>
                  </div>

                  <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="font-bold text-navy uppercase text-center tracking-[0.22em] mt-[1.8cqw] text-[3.2cqw] leading-tight">
                    Certificat de participation
                  </h1>

                  <p style={{ fontFamily: "'Montserrat', sans-serif" }} className="italic text-royal/80 text-center mt-[1cqw] text-[1.6cqw]">
                    <span className="not-italic font-semibold text-navy">{formData.concours}</span>
                  </p>

                  <p style={{ fontFamily: "'Montserrat', sans-serif" }} className="uppercase tracking-[0.22em] text-royal/70 text-center mt-[2.2cqw] text-[1.05cqw]">
                    Ce certificat est décerné à
                  </p>

                  <p style={{ fontFamily: "'Dancing Script', cursive" }} className="text-navy text-center mt-[0.6cqw] text-[6cqw] leading-none py-[0.5cqw]">
                    {formData.participantNom}
                  </p>

                  {/* --- RANG + NOTE --- */}
                  

                  <div className="filet mt-[1.2cqw] w-[70%]">
                    <span className="filet__line"></span>
                    <span className="filet__diamond"></span>
                    <span className="filet__line filet__line--r"></span>
                  </div>

                  <p style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-navy/85 text-center mt-[1.6cqw] text-[1.5cqw] leading-relaxed max-w-[72%]">
                    pour avoir participé au concours
                    <span className="font-semibold text-navy"> {formData.concours} </span>,
                    au sein du pôle
                    <span className="font-semibold text-navy"> {formData.pole} </span>,
                    le <span className="font-semibold text-navy">{formData.date}</span>
                    à <span className="font-semibold text-navy">{formData.ville}</span>.
                  </p>

                  <p style={{ fontFamily: "'Montserrat', sans-serif" }} className="italic text-royal/80 text-center mt-[1.2cqw] text-[1.4cqw]">
                    Délivré par <span className="not-italic font-semibold text-navy">Digital Innovation Club</span>
                  </p>

                  <footer className="mt-auto w-full grid grid-cols-3 items-end gap-[2cqw] pt-[1cqw]">
                    <div className="text-center">
                      <p style={{ fontFamily: "'Montserrat', sans-serif" }} className="italic text-navy/85 text-[1.5cqw]">{formData.ville}, le {formData.date}</p>
                      <p style={{ fontFamily: "'Montserrat', sans-serif" }} className="uppercase tracking-[0.22em] text-royal/60 text-[0.85cqw] mt-[0.4cqw]">Date</p>
                    </div>
                    <div className="text-center">
                      <p style={{ fontFamily: "'Dancing Script', cursive" }} className="text-navy text-[2.6cqw] leading-none">{formData.president}</p>
                      <div className="h-[0.1cqw] bg-navy/40 mx-auto w-[70%] mt-[0.5cqw]"></div>
                      <p style={{ fontFamily: "'Montserrat', sans-serif" }} className="uppercase tracking-[0.22em] text-royal/60 text-[0.85cqw] mt-[0.4cqw]">Le Président du jury</p>
                    </div>
                    <div className="text-center">
                      <p style={{ fontFamily: "'Dancing Script', cursive" }} className="text-navy text-[2.6cqw] leading-none">{formData.superviseur}</p>
                      <div className="h-[0.1cqw] bg-navy/40 mx-auto w-[70%] mt-[0.5cqw]"></div>
                      <p style={{ fontFamily: "'Montserrat', sans-serif" }} className="uppercase tracking-[0.22em] text-royal/60 text-[0.85cqw] mt-[0.4cqw]">Le Superviseur du club</p>
                    </div>
                  </footer>
                </div>
              </div>
            )}

            {/* --- CERTIFICAT DE GROUPE --- */}
            {activeTab === 'groupe' && (
              <div className="certificat w-full mx-auto my-4 rounded-[4px]">
                <span className="corner corner-hg"></span>
                <span className="corner corner-hd"></span>
                <span className="corner corner-bg"></span>
                <span className="corner corner-bd"></span>

                <div className="contenu flex flex-col items-center px-[7cqw] py-[3.5cqw]">
                  <header className="flex items-center justify-center">
                    <img src="/assets/logo.png" crossOrigin="anonymous" alt="Digital Innovation Club" className="h-[5.2cqw] min-h-[36px] max-h-[80px] w-auto max-w-[20cqw] object-contain" />
                  </header>

                  <div className="filet mt-[1.5cqw]">
                    <span className="filet__line"></span>
                    <span className="filet__diamond"></span>
                    <span className="filet__line filet__line--r"></span>
                  </div>

                  <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="font-bold text-navy uppercase text-center tracking-[0.22em] mt-[1.5cqw] text-[3cqw] leading-tight">
                    Certificat de participation
                  </h1>

                  <p style={{ fontFamily: "'Montserrat', sans-serif" }} className="italic text-royal/80 text-center mt-[0.9cqw] text-[1.6cqw]">
                    <span className="not-italic font-semibold text-navy">{formData.concours}</span>
                  </p>

                  <p style={{ fontFamily: "'Montserrat', sans-serif" }} className="uppercase tracking-[0.22em] text-royal/70 text-center mt-[1.8cqw] text-[1cqw]">
                    Ce certificat est décerné à l'équipe
                  </p>

                  <p style={{ fontFamily: "'Playfair Display', serif" }} className="font-bold text-navy text-center mt-[0.5cqw] text-[2.8cqw] tracking-[0.1em] uppercase">
                    {formData.equipeNom}
                  </p>

                  {/* --- RANG + NOTE --- */}
                  <div className="flex items-center gap-[1.2cqw] mt-[0.8cqw]">
                    <div className="rang-badge">
                      <span className="rang-badge__label">Rang</span>
                      <span className="rang-badge__value">{formData.rang}</span>
                    </div>
                   
                  </div>

                  <div className="filet mt-[1.2cqw] w-[65%]">
                    <span className="filet__line"></span>
                    <span className="filet__diamond"></span>
                    <span className="filet__line filet__line--r"></span>
                  </div>

                  <p style={{ fontFamily: "'Montserrat', sans-serif" }} className="uppercase tracking-[0.2em] text-royal/70 text-center mt-[1.3cqw] text-[0.95cqw]">
                    Membres de l'équipe
                  </p>

                  <div className="grid grid-cols-4 gap-x-[2.5cqw] gap-y-[0.4cqw] w-full mt-[0.9cqw] px-[2cqw]">
                    {formData.membres.map((m, i) => (
                      <p key={`p-${i}`} style={{ fontFamily: "'Dancing Script', cursive" }} className="text-navy text-center text-[2.9cqw] leading-tight">{m.prenom}</p>
                    ))}
                  </div>
                  <div className="grid grid-cols-4 gap-x-[2.5cqw] w-full px-[2cqw] -mt-[0.2cqw]">
                    {formData.membres.map((m, i) => (
                      <p key={`n-${i}`} style={{ fontFamily: "'Montserrat', sans-serif" }} className="uppercase tracking-[0.15em] text-royal/60 text-center text-[0.75cqw]">{m.nom}</p>
                    ))}
                  </div>

                  <p style={{ fontFamily: "'Montserrat', sans-serif" }} className="text-navy/85 text-center mt-[1.6cqw] text-[1.5cqw] leading-relaxed max-w-[78%]">
                    pour leur participation au 
                    <span className="font-semibold text-navy"> {formData.concours} </span>,
                    au sein du pôle 
                    <span className="font-semibold text-navy"> {formData.pole} </span>,
                    le <span className="font-semibold text-navy">{formData.date} </span>
                    à <span className="font-semibold text-navy">{formData.ville}</span>.
                  </p>

                  <p style={{ fontFamily: "'Montserrat', sans-serif" }} className="italic text-royal/80 text-center mt-[1cqw] text-[1.35cqw]">
                    Délivré par <span className="not-italic font-semibold text-navy">Digital Innovation Club</span>
                  </p>

                  <footer className="mt-auto w-full grid grid-cols-3 items-end gap-[2cqw] pt-[0.8cqw]">
                    <div className="text-center">
                      <p style={{ fontFamily: "'Montserrat', sans-serif" }} className="italic text-navy/85 text-[1.5cqw]">{formData.ville}, le {formData.date}</p>
                      <p style={{ fontFamily: "'Montserrat', sans-serif" }} className="uppercase tracking-[0.22em] text-royal/60 text-[0.8cqw] mt-[0.4cqw]">Date</p>
                    </div>
                    <div className="text-center">
                      <p style={{ fontFamily: "'Dancing Script', cursive" }} className="text-navy text-[2.4cqw] leading-none">{formData.president}</p>
                      <div className="h-[0.1cqw] bg-navy/40 mx-auto w-[70%] mt-[0.5cqw]"></div>
                      <p style={{ fontFamily: "'Montserrat', sans-serif" }} className="uppercase tracking-[0.22em] text-royal/60 text-[0.8cqw] mt-[0.4cqw]">Le Président du jury</p>
                    </div>
                    <div className="text-center">
                      <p style={{ fontFamily: "'Dancing Script', cursive" }} className="text-navy text-[2.4cqw] leading-none">{formData.superviseur}</p>
                      <div className="h-[0.1cqw] bg-navy/40 mx-auto w-[70%] mt-[0.5cqw]"></div>
                      <p style={{ fontFamily: "'Montserrat', sans-serif" }} className="uppercase tracking-[0.22em] text-royal/60 text-[0.8cqw] mt-[0.4cqw]">Le Superviseur du club</p>
                    </div>
                  </footer>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </>
  );
}