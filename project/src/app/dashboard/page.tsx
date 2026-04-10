
"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getAssessments, AssessmentRecord } from '@/lib/store';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, 
  PieChart, Pie, AreaChart, Area, Legend 
} from 'recharts';
import { 
  Map as MapIcon, Info, Activity, Users, Package, AlertTriangle, 
  MapPin, TrendingUp, Filter, Maximize2, RefreshCw 
} from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Dashboard() {
  const [data, setData] = useState<AssessmentRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setData(getAssessments());
    setTimeout(() => setLoading(false), 800);
  }, []);

  const stats = {
    total: data.length,
    residents: data.reduce((acc, curr) => acc + curr.estimatedAffectedResidents, 0),
    avgUrgency: data.length ? Math.round(data.reduce((acc, curr) => acc + curr.urgencyScore, 0) / data.length) : 0,
    logisticsRate: data.length ? Math.round((data.filter(d => d.logisticsStatus === 'Terkirim').length / data.length) * 100) : 0,
  };

  const damageData = [
    { name: 'No Damage', value: data.filter(d => d.damageLevel === 'No Damage').length, color: '#22c55e' },
    { name: 'Minor', value: data.filter(d => d.damageLevel === 'Minor Damage').length, color: '#eab308' },
    { name: 'Major', value: data.filter(d => d.damageLevel === 'Major Damage').length, color: '#f97316' },
    { name: 'Destroyed', value: data.filter(d => d.damageLevel === 'Destroyed').length, color: '#ef4444' },
  ];

  const trendData = data.slice().reverse().map((d, i) => ({
    time: new Date(d.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    residents: d.estimatedAffectedResidents,
    urgency: d.urgencyScore
  }));

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        {/* Header Dashboard SITABA-style */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4 bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
          <div>
            <div className="flex items-center space-x-2 mb-1">
              <div className="w-2 h-8 bg-primary rounded-full" />
              <h1 className="text-3xl font-extrabold font-headline text-slate-900 tracking-tight">Statistik Bencana Terkini</h1>
            </div>
            <p className="text-slate-500 font-medium">Monitoring Real-time Data Kerusakan & Logistik Nasional</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" className="bg-white border-slate-200 font-bold">
              <Filter className="mr-2 h-4 w-4" /> Filter Wilayah
            </Button>
            <Button variant="outline" size="sm" className="bg-white border-slate-200 font-bold">
              <RefreshCw className="mr-2 h-4 w-4" /> Refresh Data
            </Button>
            <Button size="sm" className="bg-primary font-bold">
              Download Dashboard (PDF)
            </Button>
          </div>
        </div>

        {/* Row 1: KPI Cards - Super High Density */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { label: 'Kejadian Bencana', value: stats.total, sub: 'Laporan Masuk', icon: Activity, color: 'blue' },
            { label: 'Estimasi Terdampak', value: stats.residents, sub: 'Jiwa Terdata', icon: Users, color: 'orange' },
            { label: 'Rata-rata Urgensi', value: `${stats.avgUrgency}%`, sub: 'Skala Prioritas', icon: AlertTriangle, color: 'red' },
            { label: 'Realisasi Logistik', value: `${stats.logisticsRate}%`, sub: 'Distribusi Bantuan', icon: Package, color: 'green' },
          ].map((kpi, i) => (
            <Card key={i} className="border-none shadow-md rounded-3xl overflow-hidden">
              <CardContent className="p-0">
                <div className={`h-1.5 w-full bg-${kpi.color}-500`} />
                <div className="p-6 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">{kpi.label}</p>
                    <p className="text-3xl font-black text-slate-900">{kpi.value}</p>
                    <p className="text-xs font-medium text-slate-400 mt-1">{kpi.sub}</p>
                  </div>
                  <div className={`p-4 rounded-2xl bg-${kpi.color}-50 text-${kpi.color}-600`}>
                    <kpi.icon size={28} />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Row 2: Charts & Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Main Visual: Map simulated */}
          <Card className="lg:col-span-8 shadow-xl rounded-3xl border-none overflow-hidden h-[600px] flex flex-col">
            <CardHeader className="bg-white border-b border-slate-100 flex flex-row items-center justify-between p-6">
              <div>
                <CardTitle className="text-lg font-bold flex items-center">
                  <MapIcon className="mr-2 text-primary" size={20} /> Sebaran Titik Bencana (GIS View)
                </CardTitle>
                <CardDescription>Visualisasi koordinat lapangan berdasarkan metadata citra satelit & mobile.</CardDescription>
              </div>
              <Button variant="ghost" size="icon"><Maximize2 size={18} /></Button>
            </CardHeader>
            <CardContent className="flex-1 p-0 relative bg-slate-200">
               {/* Simplified Mock Map */}
               <div className="w-full h-full bg-[url('https://picsum.photos/seed/map/1200/800')] bg-cover opacity-60 flex items-center justify-center">
                 {data.map((point, i) => (
                   <div 
                     key={point.id} 
                     className="absolute animate-pulse cursor-pointer group"
                     style={{ 
                       top: `${20 + (i * 12) % 60}%`, 
                       left: `${10 + (i * 20) % 80}%` 
                     }}
                   >
                     <div className={`w-6 h-6 rounded-full border-4 border-white shadow-lg ${
                       point.damageLevel === 'Destroyed' ? 'bg-red-500' :
                       point.damageLevel === 'Major Damage' ? 'bg-orange-500' :
                       point.damageLevel === 'Minor Damage' ? 'bg-yellow-500' : 'bg-green-500'
                     }`} />
                     <div className="hidden group-hover:block absolute top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white p-3 rounded-xl text-xs whitespace-nowrap z-50 shadow-2xl">
                        <p className="font-bold">{point.damageLevel}</p>
                        <p className="opacity-70">{point.location.address}</p>
                        <p className="mt-1">Warga: {point.estimatedAffectedResidents} Jiwa</p>
                     </div>
                   </div>
                 ))}
                 {!data.length && (
                   <div className="text-center">
                     <MapIcon size={64} className="mx-auto text-slate-400 mb-4 opacity-30" />
                     <p className="text-slate-500 font-bold">Data Spasial Belum Tersedia</p>
                   </div>
                 )}
               </div>
               
               {/* Map Overlay Info */}
               <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white max-w-xs">
                 <h4 className="text-sm font-bold mb-3">Legenda Tingkat Kerusakan</h4>
                 <div className="grid grid-cols-2 gap-3">
                   {damageData.map(d => (
                     <div key={d.name} className="flex items-center space-x-2">
                       <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.color }} />
                       <span className="text-[10px] font-bold text-slate-700">{d.name}</span>
                     </div>
                   ))}
                 </div>
               </div>
            </CardContent>
          </Card>

          {/* Right Panel: Distribution & Trends */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Pie Chart: Damage Distribution */}
            <Card className="shadow-lg border-none rounded-3xl overflow-hidden">
              <CardHeader className="pb-2">
                <CardTitle className="text-md font-bold">Distribusi Kerusakan</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[220px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={damageData}
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {damageData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: '10px', fontWeight: 'bold' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Area Chart: Residents Impact Trend */}
            <Card className="shadow-lg border-none rounded-3xl overflow-hidden">
              <CardHeader className="pb-2">
                <CardTitle className="text-md font-bold">Tren Dampak Warga</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-[200px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={trendData}>
                      <defs>
                        <linearGradient id="colorRes" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="time" hide />
                      <YAxis hide />
                      <Tooltip />
                      <Area type="monotone" dataKey="residents" stroke="#3b82f6" fillOpacity={1} fill="url(#colorRes)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 flex items-center justify-between text-xs font-bold text-slate-500">
                  <div className="flex items-center"><TrendingUp size={14} className="mr-1 text-blue-500" /> +12% vs Kemarin</div>
                  <div className="text-slate-400">Terakhir Update: {new Date().toLocaleTimeString()}</div>
                </div>
              </CardContent>
            </Card>

            {/* Logistics Summary */}
            <Card className="shadow-lg border-none rounded-3xl bg-slate-900 text-white">
              <CardContent className="p-6">
                <h4 className="font-bold mb-4 flex items-center"><Package size={18} className="mr-2 text-primary" /> Kebutuhan Logistik Prioritas</h4>
                <div className="space-y-4">
                  {[
                    { item: 'Makanan Instan', req: '1.2k Paket', progress: 65 },
                    { item: 'Obat-obatan', req: '800 Box', progress: 40 },
                    { item: 'Tenda Darurat', req: '250 Unit', progress: 90 },
                  ].map((l, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between text-[10px] font-bold">
                        <span>{l.item} ({l.req})</span>
                        <span>{l.progress}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-primary" style={{ width: `${l.progress}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

          </div>
        </div>
      </div>
    </div>
  );
}
