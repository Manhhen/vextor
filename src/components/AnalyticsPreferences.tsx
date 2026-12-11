"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { useState, useSyncExternalStore } from "react";

const CONTAINER_ID = "GTM-5CB9538J";
const MEASUREMENT_ID = "G-HWG1VXJBWT";
const PREFERENCE_KEY = "vextor-analytics";
const PREFERENCE_EVENT = "vextor-analytics-changed";

function subscribe(onChange: () => void) {
  function updateAnalytics() {
    Reflect.set(window, `ga-disable-${MEASUREMENT_ID}`, getPreference() !== "on");
    onChange();
  }

  updateAnalytics();
  window.addEventListener("storage", updateAnalytics);
  window.addEventListener(PREFERENCE_EVENT, updateAnalytics);
  return () => {
    window.removeEventListener("storage", updateAnalytics);
    window.removeEventListener(PREFERENCE_EVENT, updateAnalytics);
  };
}

function getPreference() {
  try {
    const preference = window.localStorage.getItem(PREFERENCE_KEY);
    return preference === "on" || preference === "off" ? preference : "ask";
  } catch {
    return "off";
  }
}

function getServerPreference() {
  return "pending";
}

const analyticsScript = `
(() => {
  if (window.location.hostname !== 'vextor.site') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    'gtm.blocklist': ['ogt_1p_data_v2', 'ccd_em_form', 'ccd_em_site_search', 'customScripts', 'nonGooglePixels']
  });
  window.gtag = function(){ window.dataLayer.push(arguments); };
  var gtag = window.gtag;
  gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });
  gtag('set', { allow_google_signals: false, allow_ad_personalization_signals: false });
  gtag('js', new Date());
  var tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtm.js?id=${CONTAINER_ID}';
  document.head.appendChild(tag);
})();
`;

export function AnalyticsPreferences() {
  const pathname = usePathname();
  const preference = useSyncExternalStore(subscribe, getPreference, getServerPreference);
  const [isOpen, setIsOpen] = useState(false);
  const [storageError, setStorageError] = useState(false);

  if (pathname !== "/" && pathname !== "/quyen-rieng-tu" &&
      !pathname.startsWith("/nhom/") && !pathname.startsWith("/tools/")) {
    return null;
  }

  function savePreference(nextPreference: "on" | "off") {
    try {
      window.localStorage.setItem(PREFERENCE_KEY, nextPreference);
    } catch {
      setStorageError(true);
      return;
    }

    window.dispatchEvent(new Event(PREFERENCE_EVENT));
    if (nextPreference === "off" && preference === "on") {
      for (const name of ["_ga", MEASUREMENT_ID.replace("G-", "_ga_")]) {
        document.cookie = `${name}=; Max-Age=0; Path=/`;
        document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${window.location.hostname}`;
      }
    }

    setStorageError(false);
    setIsOpen(false);
  }

  return (
    <div className="flex shrink-0 flex-wrap items-center gap-x-4 text-sm text-[#565349]">
      <Link href="/quyen-rieng-tu" className="inline-flex min-h-9 items-center hover:underline">
        Quyền riêng tư
      </Link>
      <button type="button" className="min-h-9 cursor-pointer hover:underline" onClick={() => setIsOpen(!isOpen)}>
        Tùy chọn đo lường
      </button>
      {preference === "on" && <Script id="vextor-google-tag" strategy="afterInteractive">{analyticsScript}</Script>}
      {(isOpen || preference === "ask") && (
        <section aria-label="Tùy chọn đo lường" className="fixed inset-x-4 bottom-4 z-50 max-w-md rounded-xl border border-[#d9d4c9] bg-[#faf8f3] p-4 shadow-lg sm:left-auto">
          <p className="font-semibold text-[#26241f]">Đo lường lượt truy cập</p>
          <p className="mt-1">Vextor dùng Google Analytics để biết trang nào được sử dụng nhiều. Bạn có thể dùng mọi công cụ dù chọn tắt đo lường.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => savePreference("off")} className="min-h-10 cursor-pointer rounded-md border border-[#a4371c] px-3 text-[#a4371c]">Tắt đo lường</button>
            <button type="button" onClick={() => savePreference("on")} className="min-h-10 cursor-pointer rounded-md bg-[#a4371c] px-3 text-white">Bật đo lường</button>
          </div>
          {storageError && <p role="status" className="mt-2">Trình duyệt không cho lưu tùy chọn đo lường.</p>}
        </section>
      )}
    </div>
  );
}
