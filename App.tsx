
import React, { useState, useMemo } from 'react';
import { Bed, BedStatus, SectorType, PatientAcuity } from './types';
import { MOCK_BEDS, STATUS_COLORS, ACUITY_COLORS } from './constants';
import StatCard from './components/StatCard';
import BedCard from './components/BedCard';
import { 
  Activity, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  LayoutDashboard, 
  Search, 
  Filter, 
  RefreshCcw, 
  Stethoscope,
  Info,
  ChevronRight,
  TrendingUp,
  PieChart as PieChartIcon,
  Plus,
  Trash2,
  Save,
  X,
  Edit2
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';

const App: React.FC = () => {
  const [beds, setBeds] = useState<Bed[]>(MOCK_BEDS);
  const [activeSector, setActiveSector] = useState<SectorType | 'TODOS'>('TODOS');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBed, setSelectedBed] = useState<Bed | null>(null);
  const [isAddingBed, setIsAddingBed] = useState(false);
  
  // Editable Panel Text State
  const [panelTitle, setPanelTitle] = useState('Painel de Fiscalização');
  const [inspectorName, setInspectorName] = useState('Inspetor de Gestão');
  const [isEditingTitle, setIsEditingTitle] = useState(false);

  // Statistics calculation
  const stats = useMemo(() => {
    const total = beds.length;
    const occupied = beds.filter(b => b.status === BedStatus.OCCUPIED).length;
    const available = beds.filter(b => b.status === BedStatus.AVAILABLE).length;
    const cleaning = beds.filter(b => b.status === BedStatus.CLEANING).length;
    const maintenance = beds.filter(b => b.status === BedStatus.MAINTENANCE).length;
    const reserved = beds.filter(b => b.status === BedStatus.RESERVED).length;
    const occupancyRate = total > 0 ? ((occupied / total) * 100).toFixed(1) : '0';

    return { total, occupied, available, cleaning, maintenance, reserved, occupancyRate };
  }, [beds]);

  // Filtering logic
  const filteredBeds = useMemo(() => {
    return beds.filter(bed => {
      const matchesSector = activeSector === 'TODOS' || bed.sector === activeSector;
      const matchesSearch = (bed.patientName?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            bed.number.includes(searchTerm));
      return matchesSector && matchesSearch;
    });
  }, [beds, activeSector, searchTerm]);

  // CRUD Operations
  const handleSaveBed = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const bedData: Partial<Bed> = {
      number: formData.get('number') as string,
      status: formData.get('status') as BedStatus,
      sector: formData.get('sector') as SectorType,
      patientName: formData.get('patientName') as string || undefined,
      acuity: (formData.get('acuity') as PatientAcuity) || PatientAcuity.NONE,
      notes: formData.get('notes') as string,
    };

    if (selectedBed) {
      // Update
      setBeds(beds.map(b => b.id === selectedBed.id ? { ...b, ...bedData } : b));
      setSelectedBed(null);
    } else {
      // Create
      const newBed: Bed = {
        ...bedData as Bed,
        id: Math.random().toString(36).substr(2, 9),
        admissionDate: bedData.status === BedStatus.OCCUPIED ? new Date().toISOString().split('T')[0] : undefined
      };
      setBeds([...beds, newBed]);
      setIsAddingBed(false);
    }
  };

  const handleDeleteBed = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este leito?')) {
      setBeds(beds.filter(b => b.id !== id));
      setSelectedBed(null);
    }
  };

  // Chart data
  const pieData = [
    { name: 'Ocupados', value: stats.occupied, color: '#3b82f6' },
    { name: 'Livres', value: stats.available, color: '#10b981' },
    { name: 'Limpeza', value: stats.cleaning, color: '#f59e0b' },
    { name: 'Manutenção', value: stats.maintenance, color: '#64748b' },
    { name: 'Reservado', value: stats.reserved, color: '#6366f1' }
  ];

  const sectorData = Object.values(SectorType).map(sector => ({
    name: sector,
    ocupacao: beds.filter(b => b.sector === sector && b.status === BedStatus.OCCUPIED).length,
    total: beds.filter(b => b.sector === sector).length,
    disponivel: beds.filter(b => b.sector === sector && b.status === BedStatus.AVAILABLE).length,
  }));

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col hidden md:flex">
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="bg-blue-500 p-2 rounded-lg">
              <Stethoscope size={24} className="text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">MediTrack</h1>
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <p className="text-[10px] font-bold text-slate-500 uppercase px-3 mb-2 tracking-widest">Navegação</p>
          <button className="flex items-center gap-3 w-full p-3 rounded-lg bg-blue-600 text-white font-medium">
            <LayoutDashboard size={18} /> Painel Geral
          </button>
          
          <div className="pt-6">
            <p className="text-[10px] font-bold text-slate-500 uppercase px-3 mb-2 tracking-widest">Setores</p>
            {['TODOS', ...Object.values(SectorType)].map((sector) => (
              <button 
                key={sector}
                onClick={() => setActiveSector(sector as any)}
                className={`flex items-center justify-between w-full p-3 rounded-lg text-sm transition-colors ${activeSector === sector ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
              >
                <span className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${activeSector === sector ? 'bg-blue-400' : 'bg-slate-600'}`}></div>
                  {sector}
                </span>
                <ChevronRight size={14} />
              </button>
            ))}
          </div>
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="bg-slate-800 p-4 rounded-xl text-center">
            <p className="text-[10px] text-slate-400 uppercase tracking-widest mb-1">Status Sistema</p>
            <p className="text-xs font-bold text-emerald-400 flex items-center justify-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
              OPERACIONAL
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto relative">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-white border-b border-slate-200 px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4 group">
            <div className="flex flex-col">
              {isEditingTitle ? (
                <div className="flex items-center gap-2">
                  <input 
                    autoFocus
                    className="text-2xl font-bold text-slate-800 border-b-2 border-blue-500 outline-none"
                    value={panelTitle}
                    onChange={(e) => setPanelTitle(e.target.value)}
                    onBlur={() => setIsEditingTitle(false)}
                    onKeyDown={(e) => e.key === 'Enter' && setIsEditingTitle(false)}
                  />
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <h2 className="text-2xl font-bold text-slate-800">{panelTitle}</h2>
                  <button onClick={() => setIsEditingTitle(true)} className="opacity-0 group-hover:opacity-100 p-1 hover:bg-slate-100 rounded text-slate-400">
                    <Edit2 size={14} />
                  </button>
                </div>
              )}
              <p className="text-slate-500 text-sm">Monitoramento em tempo real da ocupação de leitos.</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Pesquisar leito ou paciente..."
                className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm focus:ring-2 focus:ring-blue-500 transition-all w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button 
              onClick={() => setIsAddingBed(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-all shadow-md active:scale-95"
            >
              <Plus size={18} /> Novo Leito
            </button>
            <div className="h-8 w-[1px] bg-slate-200 hidden md:block"></div>
            <div className="flex items-center gap-3 group relative">
              <div className="text-right hidden sm:block">
                <input 
                  className="text-xs font-bold text-slate-800 leading-none text-right bg-transparent border-none outline-none focus:ring-0 cursor-pointer hover:bg-slate-50 rounded px-1"
                  value={inspectorName}
                  onChange={(e) => setInspectorName(e.target.value)}
                />
                <p className="text-[10px] text-slate-500">Administrador</p>
              </div>
              <img src="https://picsum.photos/40/40?random=1" className="w-10 h-10 rounded-full border-2 border-white shadow-sm" alt="Profile" />
            </div>
          </div>
        </header>

        <div className="p-8">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard label="Total de Leitos" value={stats.total} icon={<LayoutDashboard size={20} />} color="bg-slate-500" />
            <StatCard label="Leitos Ocupados" value={stats.occupied} icon={<Activity size={20} />} color="bg-blue-500" />
            <StatCard label="Disponíveis" value={stats.available} icon={<CheckCircle size={20} />} color="bg-emerald-500" />
            <StatCard label="Em Higienização" value={stats.cleaning} icon={<Clock size={20} />} color="bg-amber-500" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Bar Chart Section */}
            <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-slate-800 flex items-center gap-2">
                  <TrendingUp size={18} className="text-blue-500" /> Ocupação por Setor
                </h3>
              </div>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sectorData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                    <Tooltip 
                      cursor={{fill: '#f8fafc'}}
                      contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                    />
                    <Legend verticalAlign="top" height={36}/>
                    <Bar name="Ocupados" dataKey="ocupacao" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    <Bar name="Disponíveis" dataKey="disponivel" fill="#10b981" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Distribution Chart Section */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col">
              <h3 className="font-bold text-slate-800 flex items-center gap-2 mb-6">
                <PieChartIcon size={18} className="text-indigo-500" /> Distribuição Geral
              </h3>
              <div className="h-[250px] w-full flex-1">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {pieData.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">{item.name}</span>
                    <span className="text-xs font-bold text-slate-700 ml-auto">{item.value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-slate-100 text-center">
                <p className="text-[10px] text-slate-400 uppercase tracking-widest mb-1">Taxa de Ocupação Atual</p>
                <p className="text-3xl font-black text-slate-800">{stats.occupancyRate}%</p>
              </div>
            </div>
          </div>

          {/* Bed Grid Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                Mapa de Leitos <span className="text-slate-400 font-normal text-sm">({filteredBeds.length})</span>
              </h3>
              <div className="flex gap-3">
                 <button className="px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-600 flex items-center gap-2 hover:bg-slate-50 transition-colors">
                  <RefreshCcw size={14} /> Atualizar Leitos
                 </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {filteredBeds.map(bed => (
                <BedCard key={bed.id} bed={bed} onClick={(bed) => setSelectedBed(bed)} />
              ))}
              {filteredBeds.length === 0 && (
                <div className="col-span-full py-20 bg-white rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400">
                  <AlertCircle size={48} className="mb-3 opacity-20" />
                  <p>Nenhum leito encontrado para este filtro.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Modal (Add or Edit) */}
        {(selectedBed || isAddingBed) && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm p-4 overflow-y-auto">
            <div className="bg-white rounded-2xl w-full max-w-md my-8 overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
              <form onSubmit={handleSaveBed}>
                <div className="p-6 border-b border-slate-100 flex justify-between items-start bg-slate-50/50">
                  <div>
                    <h4 className="text-lg font-bold text-slate-800">
                      {isAddingBed ? 'Adicionar Novo Leito' : `Editar Leito ${selectedBed?.number}`}
                    </h4>
                    <p className="text-xs text-slate-500 uppercase font-semibold">Configuração de Fiscalização</p>
                  </div>
                  <button 
                    type="button"
                    onClick={() => { setSelectedBed(null); setIsAddingBed(false); }}
                    className="p-1 hover:bg-slate-200 rounded-full transition-colors"
                  >
                    <X size={24} className="text-slate-400" />
                  </button>
                </div>
                
                <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Número do Leito</label>
                      <input 
                        name="number"
                        required
                        defaultValue={selectedBed?.number}
                        placeholder="Ex: 101"
                        className="w-full p-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Setor</label>
                      <select 
                        name="sector"
                        defaultValue={selectedBed?.sector || SectorType.WARD}
                        className="w-full p-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                      >
                        {Object.values(SectorType).map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Status</label>
                    <select 
                      name="status"
                      defaultValue={selectedBed?.status || BedStatus.AVAILABLE}
                      className="w-full p-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    >
                      {Object.values(BedStatus).map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>

                  <div className="bg-slate-50 rounded-xl p-4 space-y-3 border border-slate-100">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Nome do Paciente (Opcional)</label>
                      <input 
                        name="patientName"
                        defaultValue={selectedBed?.patientName}
                        placeholder="Nome completo..."
                        className="w-full p-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Gravidade (Acuity)</label>
                      <select 
                        name="acuity"
                        defaultValue={selectedBed?.acuity || PatientAcuity.NONE}
                        className="w-full p-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                      >
                        {Object.values(PatientAcuity).map(a => <option key={a} value={a}>{a}</option>)}
                      </select>
                    </div>
                  </div>
                  
                  <div className="space-y-1">
                     <label className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Notas Adicionais</label>
                     <textarea 
                      name="notes"
                      defaultValue={selectedBed?.notes}
                      className="w-full h-24 p-3 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                      placeholder="Observações de fiscalização..."
                     ></textarea>
                  </div>
                </div>

                <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-3">
                  {!isAddingBed && (
                    <button 
                      type="button"
                      onClick={() => handleDeleteBed(selectedBed!.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-1 text-xs font-bold"
                    >
                      <Trash2 size={16} /> Excluir
                    </button>
                  )}
                  <div className="flex gap-3 flex-1 justify-end">
                    <button 
                      type="button"
                      onClick={() => { setSelectedBed(null); setIsAddingBed(false); }}
                      className="px-4 py-2 rounded-lg text-sm font-bold text-slate-600 hover:bg-slate-200 transition-colors"
                    >
                      Cancelar
                    </button>
                    <button 
                      type="submit"
                      className="px-6 py-2 bg-blue-600 rounded-lg text-sm font-bold text-white hover:bg-blue-700 transition-colors shadow-md flex items-center gap-2"
                    >
                      <Save size={18} /> {isAddingBed ? 'Criar Leito' : 'Salvar'}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
