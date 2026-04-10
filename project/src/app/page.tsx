
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ShieldCheck, MessageSquare, Send, Activity, Package, Users, MapPin, ChevronRight } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { saveAspiration, getAspirations, Aspiration, getAssessments } from '@/lib/store';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const { toast } = useToast();
  const [aspirations, setAspirations] = useState<Aspiration[]>([]);
  const [stats, setStats] = useState({ total: 0, residents: 0, logistics: 0 });
  
  const [formData, setFormData] = useState({ name: '', location: '', message: '' });

  useEffect(() => {
    setAspirations(getAspirations().slice(0, 3));
    const data = getAssessments();
    setStats({
      total: data.length,
      residents: data.reduce((acc, curr) => acc + curr.estimatedAffectedResidents, 0),
      logistics: data.filter(d => d.logisticsStatus === 'Terkirim').length
    });
  }, []);

  const handleSubmitAspiration = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.message) return;
    
    const newAsp: Aspiration = {
      id: crypto.randomUUID(),
      ...formData,
      timestamp: new Date().toISOString()
    };
    saveAspiration(newAsp);
    setAspirations([newAsp, ...aspirations].slice(0, 3));
    setFormData({ name: '', location: '', message: '' });
    toast({ title: "Aspirasi Terkirim", description: "Terima kasih atas laporan Anda." });
  };

  return (
    <div className="flex flex-col bg-slate-50">
      {/* Hero Section */}
      <section className="relative h-[700px] flex items-center justify-center overflow-hidden">
        <Image
          src="https://picsum.photos/seed/radar-hq/1920/1080"
          alt="Disaster Hero"
          fill
          className="object-cover opacity-40 brightness-50"
          priority
          data-ai-hint="emergency rescue"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/30 to-background" />
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <Badge className="mb-6 bg-white/20 backdrop-blur-md text-white border-white/30 px-4 py-1">
            Indonesian Disaster Management Sovereignity
          </Badge>
          <h1 className="font-headline text-5xl md:text-7xl font-extrabold mb-6 text-white leading-tight drop-shadow-lg">
            Sistem Informasi <span className="text-primary-foreground">Tanggap Bencana</span> Terintegrasi
          </h1>
          <p className="text-xl text-white/90 mb-10 max-w-3xl mx-auto leading-relaxed font-medium">
            Meningkatkan kecepatan respon dan akurasi data pemetaan kerusakan pascabencana dengan teknologi AI terkini dan analisis spasial real-time.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="h-16 px-10 text-xl font-bold rounded-2xl shadow-2xl hover:scale-105 transition-transform">
              <Link href="/upload">Input Laporan AI</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="h-16 px-10 text-xl font-bold rounded-2xl bg-white/10 backdrop-blur-md text-white border-white/50 hover:bg-white/20">
              <Link href="/dashboard">Pantau Statistik</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Quick Stats Dashboard Style */}
      <div className="container mx-auto px-4 -mt-20 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Bencana', value: stats.total, icon: Activity, color: 'text-blue-600' },
            { label: 'Warga Terdampak', value: stats.residents, icon: Users, color: 'text-orange-600' },
            { label: 'Logistik Terkirim', value: stats.logistics, icon: Package, color: 'text-green-600' },
            { label: 'Titik Respon', value: stats.total > 0 ? stats.total + 5 : 0, icon: MapPin, color: 'text-red-600' },
          ].map((s, i) => (
            <Card key={i} className="shadow-2xl border-none">
              <CardContent className="p-6 flex items-center space-x-4">
                <div className={`p-4 rounded-2xl bg-slate-100 ${s.color}`}>
                  <s.icon size={32} />
                </div>
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase">{s.label}</p>
                  <p className="text-3xl font-extrabold">{s.value.toLocaleString()}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Main Content: Features & Aspirations */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            
            {/* Left: Features */}
            <div className="lg:col-span-2 space-y-12">
              <div>
                <h2 className="text-4xl font-extrabold mb-4 font-headline text-slate-900">Layanan Unggulan RADAR</h2>
                <div className="h-1.5 w-24 bg-primary rounded-full mb-8" />
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { title: 'AI Damage Classification', desc: 'Klasifikasi tingkat kerusakan gedung dalam hitungan detik menggunakan Computer Vision.', icon: ShieldCheck },
                  { title: 'Logistics Optimization', desc: 'Sistem otomatisasi permintaan bantuan logistik berdasarkan tingkat keparahan wilayah.', icon: Package },
                  { title: 'GIS Mapping', desc: 'Visualisasi sebaran bencana dengan metadata spasial yang akurat dan presisi.', icon: MapPin },
                  { title: 'Population Impact', desc: 'Estimasi jumlah warga terdampak untuk penentuan prioritas evakuasi.', icon: Users },
                ].map((f, i) => (
                  <div key={i} className="group p-8 bg-white rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-300">
                    <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                      <f.icon size={28} />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{f.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Suara Rakyat (Aspirasi) */}
            <div className="space-y-8">
              <Card className="shadow-xl border-none rounded-3xl overflow-hidden bg-primary text-white">
                <CardHeader className="pb-4">
                  <div className="flex items-center space-x-2 mb-2">
                    <MessageSquare size={20} />
                    <CardTitle className="text-lg uppercase tracking-wider font-bold">Suara Rakyat</CardTitle>
                  </div>
                  <CardDescription className="text-primary-foreground/80 font-medium">
                    Saluran aspirasi dan laporan cepat warga terdampak bencana.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmitAspiration} className="space-y-4">
                    <Input 
                      placeholder="Nama Lengkap" 
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/50" 
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                    <Input 
                      placeholder="Lokasi/Kecamatan" 
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/50" 
                      value={formData.location}
                      onChange={e => setFormData({...formData, location: e.target.value})}
                    />
                    <Textarea 
                      placeholder="Apa yang Anda butuhkan atau laporkan?" 
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/50 min-h-[100px]" 
                      value={formData.message}
                      onChange={e => setFormData({...formData, message: e.target.value})}
                    />
                    <Button type="submit" variant="secondary" className="w-full h-12 font-bold group">
                      Kirim Aspirasi <Send size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <div className="space-y-4">
                <h4 className="font-bold text-slate-900 flex items-center">
                  Laporan Terkini <ChevronRight size={16} className="ml-1" />
                </h4>
                {aspirations.map((asp) => (
                  <div key={asp.id} className="p-4 bg-white rounded-2xl border border-slate-100 shadow-sm animate-in fade-in slide-in-from-bottom-2">
                    <p className="text-sm font-bold text-primary mb-1">{asp.name || 'Warga Anonim'}</p>
                    <p className="text-xs text-muted-foreground mb-2 flex items-center">
                      <MapPin size={10} className="mr-1" /> {asp.location}
                    </p>
                    <p className="text-sm text-slate-700 italic">"{asp.message}"</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

import { Badge } from '@/components/ui/badge';
