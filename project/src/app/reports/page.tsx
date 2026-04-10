
"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getAssessments, AssessmentRecord, getAspirations, Aspiration, updateLogisticsStatus } from '@/lib/store';
import { 
  FileDown, Download, FileText, Filter, Share2, Users, 
  Package, MapPin, Search, ChevronRight, CheckCircle2, Clock 
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';

export default function Reports() {
  const [data, setData] = useState<AssessmentRecord[]>([]);
  const [aspirations, setAspirations] = useState<Aspiration[]>([]);
  const [search, setSearch] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    setData(getAssessments());
    setAspirations(getAspirations());
  }, []);

  const handleUpdateLogistics = (id: string, status: AssessmentRecord['logisticsStatus']) => {
    updateLogisticsStatus(id, status);
    setData(getAssessments());
    toast({ title: "Status Diperbarui", description: `Logistik kini berstatus ${status}` });
  };

  const filteredData = data.filter(d => 
    d.location.address.toLowerCase().includes(search.toLowerCase()) ||
    d.damageLevel.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg">
                <FileText size={24} />
              </div>
              <h1 className="text-4xl font-black font-headline text-slate-900 tracking-tight">Pusat Data & Logistik</h1>
            </div>
            <p className="text-slate-500 font-medium">Rekapitulasi Nasional Kerusakan Bangunan, Data Warga, dan Distribusi Bantuan.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="bg-white font-bold h-12 px-6 rounded-xl shadow-sm">
              <FileDown className="mr-2 h-4 w-4" /> Ekspor CSV
            </Button>
            <Button className="bg-slate-900 text-white font-bold h-12 px-6 rounded-xl shadow-lg">
              <Download className="mr-2 h-4 w-4" /> Unduh Laporan PDF
            </Button>
          </div>
        </div>

        <Tabs defaultValue="kerusakan" className="space-y-8">
          <TabsList className="bg-white border border-slate-200 p-1 rounded-2xl shadow-sm h-14">
            <TabsTrigger value="kerusakan" className="px-8 rounded-xl font-bold data-[state=active]:bg-primary data-[state=active]:text-white h-full">
              Data Kerusakan
            </TabsTrigger>
            <TabsTrigger value="warga" className="px-8 rounded-xl font-bold data-[state=active]:bg-primary data-[state=active]:text-white h-full">
              Warga & Logistik
            </TabsTrigger>
            <TabsTrigger value="aspirasi" className="px-8 rounded-xl font-bold data-[state=active]:bg-primary data-[state=active]:text-white h-full">
              Daftar Aspirasi Rakyat
            </TabsTrigger>
          </TabsList>

          {/* Data Kerusakan Tab */}
          <TabsContent value="kerusakan" className="space-y-6">
             <Card className="shadow-2xl border-none rounded-3xl overflow-hidden">
                <CardHeader className="bg-white p-8 flex flex-row items-center justify-between">
                   <div className="relative max-w-md w-full">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                      <Input 
                        placeholder="Cari lokasi atau klasifikasi..." 
                        className="pl-12 h-12 bg-slate-50 border-slate-100 rounded-xl font-medium"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                      />
                   </div>
                   <div className="flex items-center space-x-2">
                      <Badge className="bg-slate-100 text-slate-600 border-none font-bold px-4 py-2">Total: {filteredData.length}</Badge>
                      <Button variant="ghost" size="icon"><Filter size={20} /></Button>
                   </div>
                </CardHeader>
                <CardContent className="p-0">
                   <Table>
                      <TableHeader>
                         <TableRow className="bg-slate-50/50 border-b border-slate-100 h-16">
                            <TableHead className="font-black text-slate-900 px-8">Waktu / ID</TableHead>
                            <TableHead className="font-black text-slate-900">Klasifikasi</TableHead>
                            <TableHead className="font-black text-slate-900">Wilayah / Alamat</TableHead>
                            <TableHead className="font-black text-slate-900">Warga Terdampak</TableHead>
                            <TableHead className="font-black text-slate-900">Skor Urgensi</TableHead>
                            <TableHead className="text-right px-8 font-black text-slate-900">Aksi</TableHead>
                         </TableRow>
                      </TableHeader>
                      <TableBody>
                         {filteredData.map((r) => (
                            <TableRow key={r.id} className="hover:bg-slate-50 transition-colors h-20 border-b border-slate-50">
                               <TableCell className="px-8">
                                  <p className="font-bold text-sm">{new Date(r.timestamp).toLocaleString('id-ID', { dateStyle: 'medium' })}</p>
                                  <p className="text-[10px] text-slate-400 font-mono">{r.id.slice(0, 8)}</p>
                               </TableCell>
                               <TableCell>
                                  <Badge className={`font-black px-4 py-1.5 rounded-full ${
                                    r.damageLevel === 'Destroyed' ? 'bg-red-100 text-red-600' :
                                    r.damageLevel === 'Major Damage' ? 'bg-orange-100 text-orange-600' :
                                    r.damageLevel === 'Minor Damage' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-600'
                                  }`}>
                                     {r.damageLevel}
                                  </Badge>
                               </TableCell>
                               <TableCell>
                                  <p className="font-bold text-slate-900 flex items-center"><MapPin size={12} className="mr-1 text-primary" /> {r.location.address}</p>
                                  <p className="text-[10px] text-slate-400 font-mono mt-0.5">{r.location.latitude.toFixed(4)}, {r.location.longitude.toFixed(4)}</p>
                               </TableCell>
                               <TableCell>
                                  <p className="font-black text-lg text-slate-900">{r.estimatedAffectedResidents} <span className="text-xs font-medium text-slate-400">Jiwa</span></p>
                               </TableCell>
                               <TableCell>
                                  <div className="flex items-center space-x-2">
                                     <div className="h-2 w-16 bg-slate-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-red-500" style={{ width: `${r.urgencyScore}%` }} />
                                     </div>
                                     <span className="font-bold text-xs">{r.urgencyScore}%</span>
                                  </div>
                               </TableCell>
                               <TableCell className="text-right px-8">
                                  <div className="flex justify-end space-x-2">
                                     <Button variant="ghost" size="icon" className="h-10 w-10 text-slate-400 hover:text-primary"><Share2 size={18} /></Button>
                                     <Button variant="ghost" size="icon" className="h-10 w-10 text-slate-400 hover:text-primary"><Download size={18} /></Button>
                                  </div>
                               </TableCell>
                            </TableRow>
                         ))}
                         {!filteredData.length && (
                            <TableRow>
                               <TableCell colSpan={6} className="h-64 text-center">
                                  <FileText className="mx-auto h-12 w-12 text-slate-200 mb-4" />
                                  <p className="text-slate-400 font-bold text-lg">Tidak Ada Data Ditemukan</p>
                               </TableCell>
                            </TableRow>
                         )}
                      </TableBody>
                   </Table>
                </CardContent>
             </Card>
          </TabsContent>

          {/* Warga & Logistik Tab */}
          <TabsContent value="warga" className="space-y-8">
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Logistics Management Table */}
                <Card className="lg:col-span-2 shadow-xl border-none rounded-3xl overflow-hidden">
                   <CardHeader className="bg-white border-b border-slate-100">
                      <CardTitle className="text-lg font-bold flex items-center"><Package className="mr-2 text-primary" /> Manajemen Bantuan Logistik</CardTitle>
                      <CardDescription>Pemantauan status pengiriman bantuan ke wilayah terdampak.</CardDescription>
                   </CardHeader>
                   <CardContent className="p-0">
                      <Table>
                        <TableHeader>
                          <TableRow className="bg-slate-50/50 h-14">
                            <TableHead className="px-6 font-bold">Wilayah</TableHead>
                            <TableHead className="font-bold">Kebutuhan Utama</TableHead>
                            <TableHead className="font-bold">Status Bantuan</TableHead>
                            <TableHead className="text-right px-6 font-bold">Aksi</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {data.map(r => (
                            <TableRow key={r.id} className="h-20">
                              <TableCell className="px-6 font-bold">{r.location.address}</TableCell>
                              <TableCell>
                                <div className="flex flex-wrap gap-1">
                                  {r.recommendedLogistics.slice(0, 2).map((l, i) => (
                                    <Badge key={i} variant="outline" className="text-[10px] font-bold">{l}</Badge>
                                  ))}
                                  {r.recommendedLogistics.length > 2 && <Badge variant="outline" className="text-[10px]">+{r.recommendedLogistics.length - 2}</Badge>}
                                </div>
                              </TableCell>
                              <TableCell>
                                <Badge className={`font-black flex items-center w-fit ${
                                  r.logisticsStatus === 'Pending' ? 'bg-slate-100 text-slate-500' :
                                  r.logisticsStatus === 'Diproses' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'
                                }`}>
                                  {r.logisticsStatus === 'Pending' ? <Clock size={12} className="mr-1" /> : <CheckCircle2 size={12} className="mr-1" />}
                                  {r.logisticsStatus}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-right px-6">
                                <div className="flex justify-end gap-2">
                                  {r.logisticsStatus === 'Pending' && (
                                    <Button size="sm" className="bg-blue-600 h-8 font-bold text-xs" onClick={() => handleUpdateLogistics(r.id, 'Diproses')}>Proses</Button>
                                  )}
                                  {r.logisticsStatus === 'Diproses' && (
                                    <Button size="sm" className="bg-green-600 h-8 font-bold text-xs" onClick={() => handleUpdateLogistics(r.id, 'Terkirim')}>Selesaikan</Button>
                                  )}
                                  <Button variant="ghost" size="sm" className="h-8 font-bold text-xs">Detail</Button>
                                </div>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                   </CardContent>
                </Card>

                {/* Impact Summary Sidebar */}
                <div className="space-y-6">
                   <Card className="shadow-lg border-none rounded-3xl bg-primary text-white">
                      <CardContent className="p-8 space-y-6">
                         <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center"><Users size={24} /></div>
                            <div>
                               <p className="text-xs font-black uppercase tracking-widest opacity-80">Total Pengungsi</p>
                               <p className="text-4xl font-black">{data.reduce((acc, c) => acc + c.estimatedAffectedResidents, 0).toLocaleString()}</p>
                            </div>
                         </div>
                         <div className="h-1 w-full bg-white/10 rounded-full">
                            <div className="h-full bg-white rounded-full w-[60%]" />
                         </div>
                         <p className="text-xs font-medium opacity-80">Rasio warga tertangani: 60% dari total estimasi pengungsi nasional.</p>
                      </CardContent>
                   </Card>
                   
                   <Card className="shadow-lg border-none rounded-3xl bg-slate-900 text-white">
                      <CardHeader>
                         <CardTitle className="text-md font-bold">Rekomendasi Jalur Evakuasi</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                         {[
                           { name: 'Jalur Pantura', status: 'Aman', color: 'green' },
                           { name: 'Lintas Tengah', status: 'Terputus', color: 'red' },
                           { name: 'Tol Trans Sum', status: 'Padat', color: 'orange' },
                         ].map((j, i) => (
                           <div key={i} className="flex justify-between items-center p-3 bg-white/5 rounded-xl">
                              <span className="text-sm font-bold">{j.name}</span>
                              <Badge className={`bg-${j.color}-500/20 text-${j.color}-500 border-none`}>{j.status}</Badge>
                           </div>
                         ))}
                      </CardContent>
                   </Card>
                </div>
             </div>
          </TabsContent>

          {/* Aspirasi Rakyat Tab */}
          <TabsContent value="aspirasi">
             <Card className="shadow-2xl border-none rounded-3xl overflow-hidden">
                <CardHeader className="bg-white border-b border-slate-100 p-8">
                   <CardTitle className="text-xl font-black">Kotak Aspirasi Rakyat</CardTitle>
                   <CardDescription>Laporan langsung dari masyarakat di lapangan untuk verifikasi cepat.</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                   <Table>
                      <TableHeader>
                         <TableRow className="bg-slate-50/50 h-16">
                            <TableHead className="px-8 font-black">Warga / Pelapor</TableHead>
                            <TableHead className="font-black">Lokasi Terkait</TableHead>
                            <TableHead className="font-black w-1/2">Pesan Aspirasi</TableHead>
                            <TableHead className="text-right px-8 font-black">Waktu</TableHead>
                         </TableRow>
                      </TableHeader>
                      <TableBody>
                         {aspirations.map(a => (
                            <TableRow key={a.id} className="h-20">
                               <TableCell className="px-8 font-bold text-primary">{a.name || 'Anonim'}</TableCell>
                               <TableCell className="font-bold flex items-center mt-6"><MapPin size={14} className="mr-1 text-slate-400" /> {a.location}</TableCell>
                               <TableCell className="text-slate-600 text-sm italic">"{a.message}"</TableCell>
                               <TableCell className="text-right px-8 text-xs text-slate-400 font-medium">
                                  {new Date(a.timestamp).toLocaleString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                               </TableCell>
                            </TableRow>
                         ))}
                         {!aspirations.length && (
                            <TableRow>
                               <TableCell colSpan={4} className="h-64 text-center">
                                  <Users className="mx-auto h-12 w-12 text-slate-200 mb-4" />
                                  <p className="text-slate-400 font-bold">Belum Ada Aspirasi Warga</p>
                               </TableCell>
                            </TableRow>
                         )}
                      </TableBody>
                   </Table>
                </CardContent>
             </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
