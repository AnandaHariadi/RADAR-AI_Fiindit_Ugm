
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { 
  Upload, Loader2, Image as ImageIcon, CheckCircle2, 
  MapPin, Users, Package, AlertTriangle, ShieldCheck, ChevronRight 
} from 'lucide-react';
import { damageClassificationAnalysis } from '@/ai/flows/damage-classification-analysis-flow';
import { saveAssessment, AssessmentRecord } from '@/lib/store';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AssessmentRecord | null>(null);
  const router = useRouter();
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(selectedFile);
      setResult(null);
    }
  };

  const handleAnalysis = async () => {
    if (!preview || !file) return;
    setIsAnalyzing(true);
    try {
      const analysis = await damageClassificationAnalysis({ photoDataUri: preview });

      const newRecord: AssessmentRecord = {
        ...analysis,
        id: crypto.randomUUID(),
        timestamp: new Date().toISOString(),
        imageUrl: preview,
        fileName: file.name,
        logisticsStatus: 'Pending',
        reportedBy: 'Petugas Lapangan (AI)'
      };

      saveAssessment(newRecord);
      setResult(newRecord);
      toast({ title: "Analisis AI Selesai", description: "Data berhasil diekstrak dan disimpan." });
    } catch (error) {
      toast({ title: "Gagal Menganalisis", variant: "destructive" });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
            <div>
              <h1 className="text-4xl font-black font-headline text-slate-900 tracking-tight">Input Laporan Bencana</h1>
              <p className="text-slate-500 font-medium">Unggah citra untuk analisis tingkat kerusakan dan estimasi logistik otomatis.</p>
            </div>
            <Badge variant="outline" className="px-4 py-1 bg-primary/5 text-primary border-primary/20 font-bold">
              AI ENGINE V2.0 ACTIVE
            </Badge>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Upload Zone */}
            <div className="lg:col-span-5 space-y-6">
              <Card className="shadow-2xl border-none rounded-3xl overflow-hidden">
                <CardHeader className="bg-white border-b border-slate-100">
                  <CardTitle className="text-lg font-bold">Seleksi Data Citra</CardTitle>
                  <CardDescription>Mendukung foto drone, satelit, atau street-view.</CardDescription>
                </CardHeader>
                <CardContent className="p-8">
                  <div 
                    className="border-4 border-dashed border-slate-100 rounded-3xl p-10 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition-all relative h-80 overflow-hidden group"
                    onClick={() => document.getElementById('picture')?.click()}
                  >
                    {preview ? (
                      <Image src={preview} alt="Preview" fill className="object-cover group-hover:scale-105 transition-transform" />
                    ) : (
                      <>
                        <div className="w-20 h-20 bg-primary/5 text-primary rounded-3xl flex items-center justify-center mb-6">
                          <Upload size={40} />
                        </div>
                        <p className="font-bold text-slate-900">Pilih Foto Bencana</p>
                        <p className="text-xs text-slate-400 mt-2">Drag & drop file di sini</p>
                      </>
                    )}
                  </div>
                  <Input id="picture" type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                  
                  <Button 
                    className="w-full h-14 font-black text-lg mt-8 rounded-2xl shadow-xl hover:scale-[1.02] transition-all" 
                    disabled={!file || isAnalyzing}
                    onClick={handleAnalysis}
                  >
                    {isAnalyzing ? (
                      <><Loader2 className="mr-2 h-6 w-6 animate-spin" /> Sedang Menganalisis Citra...</>
                    ) : (
                      <><ShieldCheck className="mr-2 h-6 w-6" /> Proses Deteksi AI</>
                    )}
                  </Button>
                </CardContent>
              </Card>

              <Card className="shadow-lg border-none rounded-3xl bg-slate-900 text-white">
                <CardContent className="p-6 space-y-4">
                  <h4 className="font-bold text-sm uppercase tracking-widest text-primary">Panduan Akurasi</h4>
                  <ul className="text-xs space-y-2 text-slate-300 font-medium">
                    <li className="flex items-start"><CheckCircle2 className="mr-2 h-4 w-4 text-green-500 shrink-0" /> Gunakan foto dengan pencahayaan cukup untuk deteksi material.</li>
                    <li className="flex items-start"><CheckCircle2 className="mr-2 h-4 w-4 text-green-500 shrink-0" /> Aktifkan fitur GPS pada kamera agar metadata lokasi otomatis terbaca.</li>
                    <li className="flex items-start"><CheckCircle2 className="mr-2 h-4 w-4 text-green-500 shrink-0" /> Pastikan objek utama (bangunan/jalan) terlihat jelas.</li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Right: Detailed Analysis Result */}
            <div className="lg:col-span-7">
              {!result ? (
                <div className="flex flex-col items-center justify-center h-full min-h-[500px] border-2 border-dashed border-slate-200 rounded-3xl bg-white/50">
                  <ImageIcon size={80} className="text-slate-200 mb-6" />
                  <p className="text-slate-400 font-bold text-lg">Menunggu Data Input...</p>
                  <p className="text-slate-400 text-sm max-w-xs text-center mt-2">Hasil klasifikasi, estimasi warga, dan kebutuhan logistik akan muncul di panel ini.</p>
                </div>
              ) : (
                <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
                  {/* Status Banner */}
                  <div className={`p-6 rounded-3xl flex items-center justify-between shadow-xl ${
                    result.damageLevel === 'Destroyed' ? 'bg-red-500 text-white' :
                    result.damageLevel === 'Major Damage' ? 'bg-orange-500 text-white' :
                    result.damageLevel === 'Minor Damage' ? 'bg-yellow-500 text-slate-900' : 'bg-green-500 text-white'
                  }`}>
                    <div>
                      <p className="text-xs font-black uppercase tracking-widest opacity-80">Klasifikasi Kerusakan</p>
                      <p className="text-4xl font-black">{result.damageLevel}</p>
                    </div>
                    <AlertTriangle size={64} className="opacity-20" />
                  </div>

                  {/* Core Metrics Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="shadow-md border-none rounded-2xl">
                      <CardContent className="p-4 flex flex-col items-center text-center">
                        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg mb-2"><Users size={20} /></div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Warga Terdampak</p>
                        <p className="text-xl font-black">{result.estimatedAffectedResidents} Jiwa</p>
                      </CardContent>
                    </Card>
                    <Card className="shadow-md border-none rounded-2xl">
                      <CardContent className="p-4 flex flex-col items-center text-center">
                        <div className="p-2 bg-red-50 text-red-600 rounded-lg mb-2"><AlertTriangle size={20} /></div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Skor Urgensi</p>
                        <p className="text-xl font-black">{result.urgencyScore}/100</p>
                      </CardContent>
                    </Card>
                    <Card className="shadow-md border-none rounded-2xl">
                      <CardContent className="p-4 flex flex-col items-center text-center">
                        <div className="p-2 bg-slate-50 text-slate-600 rounded-lg mb-2"><ImageIcon size={20} /></div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Tipe Bangunan</p>
                        <p className="text-xl font-black">{result.buildingType}</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Location Detail */}
                  <Card className="shadow-lg border-none rounded-3xl overflow-hidden">
                    <CardHeader className="bg-slate-50 pb-4">
                      <CardTitle className="text-sm font-bold flex items-center">
                        <MapPin className="mr-2 text-primary" size={16} /> Detail Lokasi & Geospasial
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                          <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Koordinat</p>
                          <p className="text-sm font-bold font-mono">{result.location.latitude.toFixed(6)}, {result.location.longitude.toFixed(6)}</p>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                          <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Sumber Data</p>
                          <p className="text-sm font-bold">{result.location.source}</p>
                        </div>
                      </div>
                      <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                        <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Estimasi Alamat/Wilayah</p>
                        <p className="text-sm font-bold">{result.location.address}</p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Logistics Recommendation */}
                  <Card className="shadow-xl border-none rounded-3xl bg-white border border-slate-100 overflow-hidden">
                    <CardHeader className="bg-primary text-white pb-4">
                      <CardTitle className="text-sm font-bold flex items-center">
                        <Package className="mr-2" size={16} /> Rekomendasi Logistik (AI Generated)
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="flex flex-wrap gap-2">
                        {result.recommendedLogistics.map((item, idx) => (
                          <Badge key={idx} className="bg-slate-100 text-slate-900 hover:bg-slate-200 border-none px-4 py-2 font-bold">
                            {item}
                          </Badge>
                        ))}
                      </div>
                      <div className="mt-6 flex gap-4">
                        <Button className="flex-1 font-bold h-12" onClick={() => router.push('/dashboard')}>
                          Buka Dashboard GIS
                        </Button>
                        <Button variant="outline" className="flex-1 font-bold h-12" onClick={() => router.push('/reports')}>
                          Kelola Logistik
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
