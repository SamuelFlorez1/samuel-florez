import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2 } from 'lucide-react';

export default function ModalForm({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    nombre: '',
    cuello_de_botella: '',
    facturacion_mensual: '',
    email: '',
    pais_indicador: '+57',
    whatsapp_numero: '',
  });

  React.useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setStep(1);
        setIsSuccess(false);
        setIsSubmitting(false);
        setFormData({ nombre: '', cuello_de_botella: '', facturacion_mensual: '', email: '', pais_indicador: '+57', whatsapp_numero: '' });
      }, 500); 
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const totalSteps = 4;
  const progressPercentage = ((step - 1) / totalSteps) * 100;

  const handleNext = () => setStep((prev) => Math.min(prev + 1, totalSteps));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (step < totalSteps) {
      handleNext();
      return;
    }

    setIsSubmitting(true);
    const payload = {
      nombre: formData.nombre,
      cuello_de_botella: formData.cuello_de_botella,
      facturacion_mensual: formData.facturacion_mensual,
      email: formData.email,
      telefono_completo: `${formData.pais_indicador} ${formData.whatsapp_numero}`
    };

    try {
      const resp = await fetch('https://teamnext.app.n8n.cloud/webhook/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      setIsSuccess(true);
      setTimeout(onClose, 5000);
      
    } catch (err) {
      console.error(err);
      setIsSuccess(true); 
      setTimeout(onClose, 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateField = (field, value) => setFormData(prev => ({ ...prev, [field]: value }));

  return (
    <AnimatePresence>
      <motion.div
        key="overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-[10px] p-4 font-sans"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-md bg-[#0a0a0a] border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
        >
          {!isSuccess && (
            <button onClick={onClose} className="absolute top-5 right-5 z-20 text-gray-500 hover:text-white transition-colors">
              <X size={20} />
            </button>
          )}

          {!isSuccess && (
            <div className="w-full h-[2px] bg-white/5 absolute top-0 left-0 z-20">
              <motion.div className="h-full bg-white" initial={{ width: 0 }} animate={{ width: `${progressPercentage}%` }} transition={{ duration: 0.3 }} />
            </div>
          )}

          <div className="p-8 md:p-10 pt-12 relative z-10">
            {isSuccess ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center text-center py-6">
                <CheckCircle2 size={70} className="text-white mb-6" />
                <h3 className="text-2xl font-bold text-white mb-3 tracking-tight">Recibido, {formData.nombre}.</h3>
                <p className="text-gray-400 leading-relaxed text-sm">
                  Analizaremos tu caso. Te contactaremos vía WhatsApp en menos de 24 horas para tu diagnóstico.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <AnimatePresence mode="wait">

                  {/* PASO 1 */}
                  {step === 1 && (
                    <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex flex-col gap-6">
                      <label className="text-2xl font-medium text-white tracking-tight">¿Cómo te llamas?</label>
                      <input
                        type="text" autoFocus value={formData.nombre} onChange={(e) => updateField('nombre', e.target.value)}
                        placeholder="John Doe"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-white/30 transition-colors"
                        required
                      />
                      <button type="button" onClick={handleNext} disabled={!formData.nombre} className="mt-4 px-5 py-4 rounded-xl bg-white text-black font-semibold disabled:opacity-50 hover:bg-gray-200 transition-colors">
                        Continuar
                      </button>
                    </motion.div>
                  )}

                  {/* PASO 2 */}
                  {step === 2 && (
                    <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex flex-col gap-5">
                      <label className="text-xl md:text-2xl font-medium text-white tracking-tight leading-tight">¿Cuál es el principal cuello de botella de tu formación?</label>
                      <div className="flex flex-col gap-3">
                        {['Leads desaparecen', 'Caos en WhatsApp', 'Dependencia de IG', 'No puedo escalar'].map((option) => (
                          <label key={option} className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${formData.cuello_de_botella === option ? 'border-white/40 bg-white/10' : 'border-white/5 bg-white/5 hover:bg-white/10'}`}>
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${formData.cuello_de_botella === option ? 'border-white' : 'border-gray-600'}`}>
                              {formData.cuello_de_botella === option && <div className="w-2 h-2 bg-white rounded-full" />}
                            </div>
                            <input type="radio" value={option} className="hidden" onChange={(e) => { updateField('cuello_de_botella', e.target.value); setTimeout(handleNext, 300); }} />
                            <span className="text-gray-300">{option}</span>
                          </label>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* PASO 3 */}
                  {step === 3 && (
                    <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex flex-col gap-5">
                      <label className="text-2xl font-medium text-white tracking-tight">¿Rango de facturación mensual?</label>
                      <div className="flex flex-col gap-3">
                        {['<$1k', '$1k-$5k', '$5k-$15k', '>$15k'].map((option) => (
                          <label key={option} className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${formData.facturacion_mensual === option ? 'border-white/40 bg-white/10' : 'border-white/5 bg-white/5 hover:bg-white/10'}`}>
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${formData.facturacion_mensual === option ? 'border-white' : 'border-gray-600'}`}>
                              {formData.facturacion_mensual === option && <div className="w-2 h-2 bg-white rounded-full" />}
                            </div>
                            <input type="radio" value={option} className="hidden" onChange={(e) => { updateField('facturacion_mensual', e.target.value); setTimeout(handleNext, 300); }} />
                            <span className="text-gray-300">{option}</span>
                          </label>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* PASO 4 */}
                  {step === 4 && (
                    <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="flex flex-col gap-6">
                      <label className="text-2xl font-medium text-white tracking-tight">Datos de contacto</label>
                      <div className="space-y-4">
                        <input type="email" value={formData.email} onChange={(e) => updateField('email', e.target.value)} placeholder="Email profesional" className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-white/30" required />
                        <div className="flex gap-3">
                          <input type="text" value={formData.pais_indicador} readOnly className="w-20 text-center bg-white/5 border border-white/10 rounded-xl px-2 py-4 text-white focus:outline-none" required />
                          <input type="tel" value={formData.whatsapp_numero} onChange={(e) => updateField('whatsapp_numero', e.target.value)} placeholder="WhatsApp" className="flex-1 bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-white/30" required />
                        </div>
                      </div>
                      <button type="submit" disabled={isSubmitting || !formData.email || !formData.whatsapp_numero} className="mt-2 w-full px-5 py-4 rounded-xl bg-white text-black font-semibold disabled:opacity-50 hover:bg-gray-200 transition-colors">
                        {isSubmitting ? 'Enviando...' : 'Enviar Solicitud'}
                      </button>
                    </motion.div>
                  )}

                </AnimatePresence>
              </form>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
