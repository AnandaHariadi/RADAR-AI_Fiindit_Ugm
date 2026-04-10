
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck, Database, Globe, Cpu } from 'lucide-react';

export default function About() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold font-headline text-primary mb-4">Tentang RADAR</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Rapid AI Damage Assessment & Response adalah solusi kedaulatan data untuk Indonesia.
          </p>
        </div>

        <div className="grid gap-12">
          <section className="space-y-6">
            <h2 className="text-2xl font-bold border-b pb-2 text-primary">Latar Belakang</h2>
            <p className="text-muted-foreground leading-relaxed">
              Indonesia berada di wilayah Ring of Fire yang sangat rentan terhadap bencana alam. Saat bencana terjadi, kecepatan penilaian kerusakan sangat krusial untuk menentukan strategi penyelamatan dan distribusi bantuan. RADAR hadir untuk memangkas waktu proses asesmen manual yang lambat dan berisiko tinggi bagi relawan.
            </p>
          </section>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="shadow-md">
              <CardHeader className="flex flex-row items-center space-x-4 pb-2">
                <div className="p-2 bg-primary/10 text-primary rounded-lg">
                  <Database size={24} />
                </div>
                <CardTitle className="text-lg">Dataset & Model</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Sistem dilatih menggunakan dataset terbuka berkualitas tinggi seperti <strong>xBD</strong> (satellite imagery for disaster assessment) dan integrasi dengan <strong>OpenStreetMap (OSM)</strong>.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">xBD Dataset</Badge>
                  <Badge variant="secondary">OSM GIS</Badge>
                  <Badge variant="secondary">Transfer Learning</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-md">
              <CardHeader className="flex flex-row items-center space-x-4 pb-2">
                <div className="p-2 bg-primary/10 text-primary rounded-lg">
                  <Cpu size={24} />
                </div>
                <CardTitle className="text-lg">Teknologi Edge AI</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Menggunakan arsitektur model ringan yang dioptimasi untuk berjalan di <strong>CPU-only</strong>. Memastikan operasional tetap lancar tanpa internet (offline capabilities).
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">TensorFlow Lite</Badge>
                  <Badge variant="secondary">Local Inference</Badge>
                  <Badge variant="secondary">Responsive Web App</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          <section className="space-y-6">
            <h2 className="text-2xl font-bold border-b pb-2 text-primary">Visi Kedaulatan Data</h2>
            <div className="bg-primary/5 p-8 rounded-2xl border border-primary/20">
              <div className="flex items-start space-x-4">
                <ShieldCheck className="text-primary mt-1 shrink-0" size={32} />
                <div>
                  <h3 className="text-xl font-bold mb-2">Privasi dan Keamanan Lokal</h3>
                  <p className="text-muted-foreground">
                    RADAR memastikan seluruh data foto warga dan koordinat krusial tidak perlu keluar dari perangkat lokal relawan. Ini krusial untuk menjaga kedaulatan data nasional di area konflik atau bencana strategis, sesuai dengan semangat kemandirian teknologi Indonesia.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="text-center py-12 border-t">
            <h2 className="text-xl font-bold mb-4">Tim Pengembang</h2>
            <div className="flex justify-center space-x-8">
               <div className="flex flex-col items-center">
                 <div className="w-20 h-20 bg-muted rounded-full mb-2 flex items-center justify-center font-bold text-primary border-2 border-primary">RD</div>
                 <span className="text-sm font-semibold">RADAR Core Team</span>
                 <span className="text-xs text-muted-foreground">AI & GIS Eng</span>
               </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
