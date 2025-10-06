import { useEffect, useState } from 'react';
import { X, Loader2 } from 'lucide-react';

interface ZohoFormPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

const ZohoFormPopup = ({ isOpen, onClose }: ZohoFormPopupProps) => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isOpen) {
      setIsLoading(true);
      return;
    }

    const loadZohoForm = () => {
      const container = document.getElementById('zf_div_La1jTI-C2B8-1GznJh8PGbkg9aFGLSuSZuYogGi_j8s');
      if (!container) return;

      container.innerHTML = '';
      setIsLoading(true);

      const iframe = document.createElement('iframe');
      let ifrmSrc = 'https://forms.zohopublic.com/elivate/form/QuoteRequestElivateProZoho/formperma/La1jTI-C2B8-1GznJh8PGbkg9aFGLSuSZuYogGi_j8s?zf_rszfm=1';

      try {
        if (typeof (window as any).ZFAdvLead !== 'undefined' && typeof (window as any).zfutm_zfAdvLead !== 'undefined') {
          const ZFAdvLead = (window as any).ZFAdvLead;
          const zfutm_zfAdvLead = (window as any).zfutm_zfAdvLead;
          for (let prmIdx = 0; prmIdx < ZFAdvLead.utmPNameArr.length; prmIdx++) {
            let utmPm = ZFAdvLead.utmPNameArr[prmIdx];
            utmPm = (ZFAdvLead.isSameDomian && (ZFAdvLead.utmcustPNameArr.indexOf(utmPm) === -1)) ? 'zf_' + utmPm : utmPm;
            const utmVal = zfutm_zfAdvLead.zfautm_gC_enc(ZFAdvLead.utmPNameArr[prmIdx]);
            if (typeof utmVal !== 'undefined' && utmVal !== '') {
              ifrmSrc += (ifrmSrc.indexOf('?') > 0 ? '&' : '?') + utmPm + '=' + utmVal;
            }
          }
        }
        if (typeof (window as any).ZFLead !== 'undefined' && typeof (window as any).zfutm_zfLead !== 'undefined') {
          const ZFLead = (window as any).ZFLead;
          const zfutm_zfLead = (window as any).zfutm_zfLead;
          for (let prmIdx = 0; prmIdx < ZFLead.utmPNameArr.length; prmIdx++) {
            const utmPm = ZFLead.utmPNameArr[prmIdx];
            const utmVal = zfutm_zfLead.zfutm_gC_enc(ZFLead.utmPNameArr[prmIdx]);
            if (typeof utmVal !== 'undefined' && utmVal !== '') {
              ifrmSrc += (ifrmSrc.indexOf('?') > 0 ? '&' : '?') + utmPm + '=' + utmVal;
            }
          }
        }
      } catch (e) {
        console.error('Error processing UTM parameters:', e);
      }

      iframe.src = ifrmSrc;
      iframe.style.border = 'none';
      iframe.style.height = '600px';
      iframe.style.width = '100%';
      iframe.style.transition = 'all 0.5s ease';
      iframe.setAttribute('aria-label', 'Quote Request - Elivate Pro - Zoho');

      iframe.onload = () => {
        setTimeout(() => {
          setIsLoading(false);
        }, 500);
      };

      container.appendChild(iframe);

      const handleMessage = (event: MessageEvent) => {
        const evntData = event.data;
        if (evntData && evntData.constructor === String) {
          const zf_ifrm_data = evntData.split('|');
          if (zf_ifrm_data.length === 2 || zf_ifrm_data.length === 3) {
            const zf_perma = zf_ifrm_data[0];
            const zf_ifrm_ht_nw = (parseInt(zf_ifrm_data[1], 10) + 15) + 'px';
            const iframeEl = document.getElementById('zf_div_La1jTI-C2B8-1GznJh8PGbkg9aFGLSuSZuYogGi_j8s')?.getElementsByTagName('iframe')[0];
            if (iframeEl && iframeEl.src.indexOf('formperma') > 0 && iframeEl.src.indexOf(zf_perma) > 0) {
              const prevIframeHeight = iframeEl.style.height;
              const zf_tout = zf_ifrm_data.length === 3;

              if (prevIframeHeight !== zf_ifrm_ht_nw) {
                if (zf_tout) {
                  setTimeout(() => {
                    iframeEl.style.height = zf_ifrm_ht_nw;
                  }, 500);
                } else {
                  iframeEl.style.height = zf_ifrm_ht_nw;
                }
              }
            }
          }
        }
      };

      window.addEventListener('message', handleMessage);
      return () => window.removeEventListener('message', handleMessage);
    };

    loadZohoForm();
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflowY: 'auto'
      }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-white rounded-xl sm:rounded-2xl shadow-2xl max-h-[90vh] flex flex-col animate-scale-in"
        style={{
          margin: 'auto',
          maxHeight: '90vh'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-gradient-to-r from-gray-900 to-black text-white px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between border-b border-gray-700 z-10 rounded-t-xl sm:rounded-t-2xl flex-shrink-0">
          <h2 className="text-lg sm:text-xl font-bold">Request a Quote</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors duration-200 flex-shrink-0"
            aria-label="Close"
          >
            <X size={20} className="sm:w-6 sm:h-6" />
          </button>
        </div>
        <div className="overflow-y-auto flex-1 p-4 sm:p-6 relative min-h-[400px]">
          {isLoading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-white z-20">
              <Loader2 className="w-12 h-12 sm:w-16 sm:h-16 text-gray-900 animate-spin mb-4" />
              <p className="text-gray-600 text-sm sm:text-base font-medium">Loading form...</p>
              <div className="mt-4 w-48 sm:w-64 h-1 bg-gray-200 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-gray-900 via-gray-600 to-gray-900 animate-progress"></div>
              </div>
            </div>
          )}
          <div
            id="zf_div_La1jTI-C2B8-1GznJh8PGbkg9aFGLSuSZuYogGi_j8s"
            className={`transition-opacity duration-500 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default ZohoFormPopup;
