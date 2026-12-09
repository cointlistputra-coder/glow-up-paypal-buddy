import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  MessageCircle,
  MousePointer,
  Pause,
  Play,
  Send,
  ShieldCheck,
  ShoppingBag,
  Users,
  XCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { whatsappUrl } from '@/lib/paypal';

type StepItem = {
  step: string;
  title: string;
  desc: string;
};

const STEPS: StepItem[] = [
  {
    step: '01',
    title: 'Buka PayPal & Klik "Kirim"',
    desc: 'Login ke aplikasi atau website resmi PayPal, lalu pilih menu Kirim / Send dan masukkan email tujuan dari admin.',
  },
  {
    step: '02',
    title: 'Masukkan Nominal USD',
    desc: 'Ketik jumlah USD sesuai pesanan pada kalkulator. Pastikan mata uang yang dipilih adalah USD.',
  },
  {
    step: '03',
    title: 'Wajib Pilih "Teman dan Keluarga"',
    desc: 'Saat PayPal menanyakan jenis pengiriman, WAJIB pilih Teman dan Keluarga (Friends & Family) — JANGAN pilih Barang dan Jasa.',
  },
  {
    step: '04',
    title: 'Kirim & Kirim Bukti ke Admin',
    desc: 'Setelah saldo terkirim utuh, screenshot bukti pengiriman lalu kirimkan ke WhatsApp admin untuk proses pencairan/top up 5–15 menit.',
  },
];

export function FfTutorial() {
  const [activeStep, setActiveStep] = useState(2);
  const [isPlaying, setIsPlaying] = useState(true);
  const [serviceTab, setServiceTab] = useState<'convert' | 'topup'>('convert');

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % STEPS.length);
    }, 3600);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const currentStep = STEPS[activeStep] ?? STEPS[0]!;

  return (
    <section className="section site-width" id="tutorial-ff">
      <div className="ff-tutorial-grid">
        <div>
          <span className="eyebrow">ATURAN WAJIB PENGIRIMAN SALDO</span>
          <h2>
            Wajib Gunakan Metode{' '}
            <span className="text-primary">Teman &amp; Keluarga</span>
          </h2>
          <p className="ff-lead">
            Baik untuk transaksi <strong>Convert (Jual Saldo)</strong> maupun{' '}
            <strong>Top Up (Beli Saldo) PayPal</strong>, pengiriman saldo{' '}
            <strong>wajib</strong> menggunakan metode{' '}
            <strong>Teman dan Keluarga (Friends &amp; Family)</strong>, bukan{' '}
            <em>Barang dan Jasa (Goods &amp; Services)</em>.
          </p>

          <div className="ff-tab-group" role="tablist" aria-label="Pilih jenis layanan">
            <button
              type="button"
              role="tab"
              aria-selected={serviceTab === 'convert'}
              className={`ff-tab-btn ${serviceTab === 'convert' ? 'is-active' : ''}`}
              onClick={() => setServiceTab('convert')}
            >
              Aturan Convert PayPal
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={serviceTab === 'topup'}
              className={`ff-tab-btn ${serviceTab === 'topup' ? 'is-active' : ''}`}
              onClick={() => setServiceTab('topup')}
            >
              Aturan Top Up PayPal
            </button>
          </div>

          <div className="ff-tab-box">
            {serviceTab === 'convert' ? (
              <p>
                <strong>Saat Convert Saldo:</strong> Anda wajib mengirim saldo ke email admin
                menggunakan opsi <strong>Teman dan Keluarga</strong> agar saldo masuk utuh
                tanpa potongan fee PayPal dan tidak terkena <em>hold</em> 21 hari, sehingga
                Rupiah dapat langsung cair dalam 5–15 menit.
              </p>
            ) : (
              <p>
                <strong>Saat Top Up Saldo:</strong> Pengiriman saldo PayPal diproses melalui
                jalur <strong>Teman dan Keluarga</strong> agar saldo yang masuk ke akun Anda
                bersih, utuh tanpa potongan biaya penerima, serta terhindar dari penahanan
                dana (<em>pending balance</em>).
              </p>
            )}
          </div>

          <div className="ff-reasons">
            <div className="ff-reason-item">
              <CheckCircle2 size={17} style={{ color: '#059669', flexShrink: 0 }} />
              <span>
                <strong>Saldo Masuk Utuh 100%:</strong> Tidak terpotong biaya admin PayPal
                (fee <em>Goods &amp; Services</em>).
              </span>
            </div>
            <div className="ff-reason-item">
              <Clock size={17} style={{ color: 'var(--primary)', flexShrink: 0 }} />
              <span>
                <strong>Bebas Hold 21 Hari:</strong> Dana langsung tersedia dan dapat
                diproses instan 5–15 menit.
              </span>
            </div>
            <div className="ff-reason-item">
              <AlertTriangle size={17} style={{ color: '#d97706', flexShrink: 0 }} />
              <span>
                <strong>Salah Kirim ke Barang &amp; Jasa:</strong> Jika terlanjur mengirim
                via <em>Barang &amp; Jasa</em>, dana berisiko tertahan / harus di-refund
                terlebih dahulu.
              </span>
            </div>
          </div>
        </div>

        <div className="ff-mockup-card">
          <div className="ff-mockup-topbar">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="ff-dot ff-dot-red" />
              <span className="ff-dot ff-dot-yellow" />
              <span className="ff-dot ff-dot-green" />
              <span className="ff-topbar-title">Simulasi Tutorial PayPal</span>
            </div>

            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="ff-play-btn"
              aria-label={isPlaying ? 'Jeda animasi' : 'Putar animasi'}
            >
              {isPlaying ? <Pause size={12} /> : <Play size={12} />}
              {isPlaying ? 'Jeda' : 'Putar'}
            </button>
          </div>

          <div className="ff-step-pills">
            {STEPS.map((s, idx) => (
              <button
                key={s.step}
                type="button"
                onClick={() => {
                  setActiveStep(idx);
                  setIsPlaying(false);
                }}
                className={`ff-step-pill ${activeStep === idx ? 'is-active' : ''}`}
              >
                Langkah {idx + 1}
              </button>
            ))}
          </div>

          <div className="ff-stage" key={activeStep}>
            {activeStep === 0 && (
              <div className="ff-scene ff-fade-up">
                <div className="ff-pp-header">PayPal • Beranda</div>
                <div className="ff-pp-balance">
                  <small>Saldo Tersedia</small>
                  <strong>$150.00 USD</strong>
                </div>
                <div className="ff-pp-actions">
                  <div className="ff-btn-highlight">
                    <Send size={15} /> Kirim (Send)
                    <span className="ff-cursor">
                      <MousePointer size={18} />
                    </span>
                  </div>
                  <div className="ff-btn-muted">Minta</div>
                </div>
                <div className="ff-mini-hint">
                  Klik menu <strong>Kirim / Send</strong> lalu masukkan email tujuan admin.
                </div>
              </div>
            )}

            {activeStep === 1 && (
              <div className="ff-scene ff-fade-up">
                <div className="ff-pp-header">Kirim ke Tujuan Resmi</div>
                <div className="ff-fake-field">
                  <small>Email PayPal Admin</small>
                  <div className="ff-typing-box">admin@transfercepat...</div>
                </div>
                <div className="ff-fake-field">
                  <small>Nominal Pengiriman</small>
                  <div className="ff-amount-box ff-pulse-soft">$100.00 USD</div>
                </div>
                <div className="ff-mini-hint">
                  Pastikan email &amp; nominal sesuai konfirmasi WhatsApp admin.
                </div>
              </div>
            )}

            {activeStep === 2 && (
              <div className="ff-scene ff-fade-up">
                <div className="ff-pp-header">Pilih Jenis Pembayaran</div>

                <div className="ff-choice ff-choice-good ff-pulse-ring">
                  <div className="ff-choice-icon good">
                    <Users size={18} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div className="ff-choice-head">
                      <strong>Teman dan Keluarga</strong>
                      <span className="ff-badge-good">WAJIB PILIH INI</span>
                    </div>
                    <small>Friends &amp; Family • Utuh tanpa fee • Bebas Hold</small>
                  </div>
                  <CheckCircle2 size={20} style={{ color: '#059669', flexShrink: 0 }} />
                  <span className="ff-cursor ff-cursor-choice">
                    <MousePointer size={18} />
                  </span>
                </div>

                <div className="ff-choice ff-choice-bad">
                  <div className="ff-choice-icon bad">
                    <ShoppingBag size={18} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div className="ff-choice-head">
                      <strong>Barang dan Jasa</strong>
                      <span className="ff-badge-bad">JANGAN DIPILIH</span>
                    </div>
                    <small>Goods &amp; Services • Kena fee &amp; risiko hold 21 hari</small>
                  </div>
                  <XCircle size={20} style={{ color: '#ef4444', flexShrink: 0 }} />
                </div>
              </div>
            )}

            {activeStep === 3 && (
              <div className="ff-scene ff-fade-up" style={{ textAlign: 'center' }}>
                <div className="ff-success-circle ff-pop">
                  <ShieldCheck size={30} />
                </div>
                <strong style={{ fontSize: '16px', display: 'block', marginTop: '10px' }}>
                  Terkirim via Teman &amp; Keluarga!
                </strong>
                <p style={{ fontSize: '11px', color: 'var(--muted-foreground)', marginTop: '6px' }}>
                  Screenshot bukti transaksi lalu kirim ke WhatsApp admin untuk diproses
                  dalam 5–15 menit.
                </p>
                <Button asChild size="sm" style={{ marginTop: '14px' }}>
                  <a
                    href={whatsappUrl(
                      'Halo Admin TransferCepat, saya sudah mengirim saldo via Teman dan Keluarga (Friends & Family). Berikut bukti transaksinya:'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle size={14} /> Kirim Bukti ke Admin <ArrowRight size={14} />
                  </a>
                </Button>
              </div>
            )}
          </div>

          <div className="ff-stage-caption">
            <span className="ff-caption-num">Langkah {currentStep.step}</span>
            <div>
              <strong>{currentStep.title}</strong>
              <p>{currentStep.desc}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
