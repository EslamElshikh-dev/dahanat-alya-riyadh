import { Clock3, MapPin } from "lucide-react";
import { businessHours, defaultWhatsAppMessage, site, whatsappUrl } from "@/data/site";

export function BusinessLocation({ id = "location" }: { id?: string }) {
  return <section className="business-location section-space" id={id} aria-labelledby={`${id}-title`}>
    <div className="container-shell location-layout">
      <div className="location-copy">
        <span className="eyebrow">معك في {site.city}</span>
        <h2 className="section-title" id={`${id}-title`}>قريبون منك،<br /><span>لنكمّل تفاصيل لونك.</span></h2>
        <p className="location-intro">تواصل معنا لاختيار المنتج أو مناقشة أعمال الدهانات والتشطيبات داخل الرياض.</p>
        <div className="location-categories"><span>متجر دهانات</span><span>خدمات دهان وتشطيبات</span></div>
      </div>
      <div>
        <div className="location-facts">
          <div className="location-fact"><span className="location-fact-icon"><MapPin size={21} strokeWidth={1.5} /></span><div><h3>نطاق خدماتنا</h3><p>{site.coverage}</p></div></div>
          <div className="location-fact"><span className="location-fact-icon"><Clock3 size={21} strokeWidth={1.5} /></span><div><h3>ساعات العمل · يوميًا</h3><p>{businessHours.display}</p></div></div>
        </div>
        <div className="location-actions"><a className="button button-primary" href={whatsappUrl(defaultWhatsAppMessage)} target="_blank" rel="noopener noreferrer">تواصل معنا على واتساب</a></div>
        <p className="location-note">يسعدنا تواصلك لتأكيد توفر المنتج أو ترتيب معاينة خدمة التنفيذ.</p>
      </div>
    </div>
  </section>;
}
