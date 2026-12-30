import { InstagramIcon, WhatsAppIcon } from "@/components/store/brand-icons";
import { StoreLogo } from "@/components/store/store-logo";
import { CITY, getWhatsAppUrl, INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/store/contact";
import { getStoreWhatsappNumber } from "@/lib/store/whatsapp";

const linkClassName =
  "inline-flex items-center gap-2 rounded outline-none hover:text-brand-yellow focus-visible:ring-2 focus-visible:ring-brand-yellow";

export function StoreFooter() {
  return (
    <footer className="bg-brand-charcoal px-4 py-8 text-off-white lg:px-[120px] lg:py-14">
      <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-start lg:justify-between">
        <StoreLogo className="size-40 lg:size-48" />

        <div className="flex flex-col items-start gap-3 text-[0.9375rem]">
          <h2 className="text-xs font-semibold tracking-[0.15em] text-brand-yellow uppercase">
            Contato
          </h2>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={linkClassName}>
            <InstagramIcon className="size-5" />
            {INSTAGRAM_HANDLE}
          </a>
          <a
            href={getWhatsAppUrl(
              "Olá! Vim pelo site e gostaria de um atendimento.",
              getStoreWhatsappNumber()
            )}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClassName}
          >
            <WhatsAppIcon className="size-5" />
            WhatsApp do vendedor
          </a>
          <p className="self-center text-sm text-light-gray lg:self-start">{CITY}</p>
        </div>
      </div>
    </footer>
  );
}
