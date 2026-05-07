import { motion } from 'motion/react';
import { MapPin, Phone, Clock, CreditCard, Car } from 'lucide-react';

export default function Contact() {
  const contactInfo = [
    { icon: <MapPin className="text-amber" />, label: "Location", value: "45A Berkshire Rd, Forrestfield WA 6058, Australia" },
    { icon: <Phone className="text-amber" />, label: "Call Us", value: "+61 8 9359 5444" },
    { icon: <Clock className="text-amber" />, label: "Opening Hours", value: "Tue-Sun: 8:00 AM - 2:00 PM" },
    { icon: <CreditCard className="text-amber" />, label: "Payments", value: "Credit / Debit / NFC Accepted" },
    { icon: <Car className="text-amber" />, label: "Parking", value: "Free Parking Available" }
  ];

  return (
    <section id="contact" className="py-32 bg-gooseberry lg:pb-0 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-20 lg:items-center">
          <div className="lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="px-4 py-1 bg-navy text-white font-black text-xs uppercase tracking-widest inline-block rounded-full mb-6 border-2 border-navy"
            >
              Holla At Us
            </motion.div>
            <h2 className="font-display text-5xl md:text-8xl text-navy font-black uppercase mb-12">
              Come <span className="text-tomato italic">Say Hi</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-16">
              {contactInfo.map((info, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-white p-6 rounded-[30px] border-4 border-navy shadow-[6px_6px_0_0_#1B2D41] flex gap-4"
                >
                  <div className="mt-1 p-2 bg-gooseberry rounded-xl border-2 border-navy">
                    {info.icon}
                  </div>
                  <div>
                    <h4 className="font-display text-[12px] font-black uppercase tracking-widest text-navy/30 mb-1">{info.label}</h4>
                    <p className="font-sans text-lg text-navy font-bold leading-tight">{info.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-6 mb-16 lg:mb-32">
              <a 
                href="tel:+61893595444" 
                className="btn-pop bg-sky border-navy text-sm font-black"
              >
                CALL US
              </a>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Gracie's+Cafe+Forrestfield" 
                target="_blank"
                className="btn-pop-red text-sm font-black"
              >
                GET DIRECTIONS
              </a>
            </div>
          </div>

          <div className="lg:w-1/2 h-[500px] lg:h-[700px] relative">
            <div className="w-full h-full border-8 border-navy rounded-[50px] shadow-[16px_16px_0_0_#1B2D41] overflow-hidden">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3383.6845214436573!2d116.0029303!3d-31.99617!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2a329712ab238f4d%3A0x6a0f6797a3f89025!2sGracie's%20Cafe!5e0!3m2!1sen!2sau!4v1713698400000!5m2!1sen!2sau" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
