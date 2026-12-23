import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { clients } from "@/content/clients";
import { filled } from "@/lib/content";

export function LogoStrip() {
  const shown = clients.filter((c) => c.permission && filled(c.logo));
  if (shown.length === 0) return null;
  return (
    <section aria-label="Clients" className="border-y border-line py-10">
      <Container>
        <ul className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {shown.map((c) => (
            <li key={c.name}>
              <a href={c.url} target="_blank" rel="noopener noreferrer" className="block opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0">
                <Image src={c.logo} alt={c.name} width={140} height={48} className="h-10 w-auto object-contain" />
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
