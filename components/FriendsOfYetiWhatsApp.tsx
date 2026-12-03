import Image from "next/image"
import { ArrowRight } from "lucide-react"

const inviteUrl = "https://chat.whatsapp.com/Gf290Qt4NEp7Chb070Dxmp"

export function FriendsOfYetiWhatsApp() {
  return (
    <section
      aria-label="Friends of YETI on WhatsApp"
      className="mx-auto grid max-w-xl justify-items-center gap-5 rounded-3xl border border-white/10 bg-white/5 px-4 py-6 sm:grid-cols-[1fr_auto] sm:items-center sm:gap-7 sm:px-7 sm:text-left"
    >
      <div className="w-full">
        <h2 className="text-2xl font-bold tracking-tight">Friends of YETI</h2>
        <p className="mt-1 text-sm text-white/75">Stay in touch with the YETI community.</p>
        <a
          href={inviteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-emerald-300 px-5 py-3 text-sm font-bold text-emerald-950 transition-colors hover:bg-emerald-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Join on WhatsApp
          <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
      <figure className="text-center">
        <Image
          src="/friends-of-yeti-whatsapp-qr.png"
          alt="QR code for the Friends of YETI WhatsApp group"
          width={153}
          height={153}
          unoptimized
          className="rounded-lg"
        />
        <figcaption className="mt-2 text-xs text-white/75">Scan to join</figcaption>
      </figure>
    </section>
  )
}
