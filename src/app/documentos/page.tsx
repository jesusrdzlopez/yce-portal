import type { Metadata } from "next";
import Link from "next/link";
import SitioPublico from "@/components/SitioPublico";
import BotonDescarga from "@/components/BotonDescarga";
import BotonPayPal from "@/components/BotonPayPal";
import { archivoDriveDisponible } from "@/lib/drive";

export const metadata: Metadata = { title: "Documentos | YCE México" };
// Los botones se activan solos cuando el archivo de Drive se hace público.
export const revalidate = 600;

const ID = {
  solicitudInicial: "1Q95dXffqN2_T3kiY3fvZHCgw134hhtYH",
  formularioXlsx: "16jVl35ioJI2QTMJXTuijNTQn4ir0e61p",
  guiaLlenado: "1nt3QEYoTN2coA-1wHSF1WfeT6FOpJQkp",
  consentimiento: "1c17kre_UIQ9XEFxoXggIsAkhv0pFHgV_",
};

const ENLACE_MERCADO_PAGO = "https://mpago.la/2yxtr8R";

function Formato({ texto }: { texto: string }) {
  return (
    <span className="ml-2 inline-block rounded-md bg-blue-50 px-2 py-0.5 align-middle text-xs font-bold tracking-wide text-blue-900">
      {texto}
    </span>
  );
}

function Nota({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3 text-sm leading-relaxed text-slate-600">
      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
      <span>{children}</span>
    </li>
  );
}

function Requisito({
  numero,
  titulo,
  children,
}: {
  numero: number;
  titulo: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <li className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex gap-4">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-900 text-base font-bold text-amber-400">
          {numero}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="font-semibold leading-snug text-slate-900">{titulo}</h2>
          {children}
        </div>
      </div>
    </li>
  );
}

export default async function DocumentosPage() {
  const [solicitud, formulario, guia, consentimiento] = await Promise.all([
    archivoDriveDisponible(ID.solicitudInicial),
    archivoDriveDisponible(ID.formularioXlsx),
    archivoDriveDisponible(ID.guiaLlenado),
    archivoDriveDisponible(ID.consentimiento),
  ]);

  return (
    <SitioPublico activo="/documentos">
      <section className="bg-gradient-to-br from-blue-950 to-blue-800 py-14 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-300">
            Documentos
          </p>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Requisitos para tu expediente</h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-12">
        <p className="mb-6 leading-relaxed text-slate-700">
          Reúne estos documentos digitales en una sola carpeta.
        </p>

        <ol className="space-y-4">
          <Requisito
            numero={1}
            titulo={
              <>
                Formato de solicitud de participación inicial lleno (YCE1401 09/18 SP)
                <Formato texto="PDF" />
              </>
            }
          >
            <ul className="mt-3 space-y-2">
              <Nota>
                Deben firmar el presidente del Club de Leones patrocinador y tu padre o tutor.
                Con sus firmas, tú y tus padres o tutores confirman que entienden y aceptan los
                requisitos y el propósito del campamento.
              </Nota>
              <Nota>La solicitud necesita la aprobación del asesor distrital de CIJ.</Nota>
            </ul>
            <div className="mt-3">
              <BotonDescarga idDrive={ID.solicitudInicial} disponible={solicitud} />
            </div>
          </Requisito>

          <Requisito
            numero={2}
            titulo={
              <>
                Carta de presentación personal para tu posible familia anfitriona
                <Formato texto="PDF" />
              </>
            }
          >
            <ul className="mt-3 space-y-2">
              <Nota>
                Debes incluir información sobre tus intereses, estudios y pasatiempos; miembros de tu
                familia y su ocupación; comunidad de origen; viajes previos; expectativas del
                intercambio; requisitos dietéticos, de salud o religiosos.
              </Nota>
              <Nota>Escríbela en el idioma oficial del intercambio, previamente acordado.</Nota>
              <Nota>
                Se sugiere incluir fotografías tuyas y de tu familia. Son opcionales.
              </Nota>
            </ul>
          </Requisito>

          <Requisito
            numero={3}
            titulo={
              <>
                Fotografía a color del participante
                <Formato texto="PDF" />
              </>
            }
          >
            <ul className="mt-3 space-y-2">
              <Nota>
                Puede ser en tamaño pasaporte, 4:3 o 4 × 6 pulgadas.
              </Nota>
            </ul>
          </Requisito>

          <Requisito
            numero={4}
            titulo={
              <>
                Fotografía o copia digital de tu pasaporte
                <Formato texto="PDF" />
              </>
            }
          >
            <ul className="mt-3 space-y-2">
              <Nota>Debe tener una vigencia de al menos 6 meses en la fecha probable de viaje.</Nota>
            </ul>
          </Requisito>

          <Requisito
            numero={5}
            titulo={
              <>
                Formato de aplicación “APPLICATION &amp; INDEMNITY FORM” completo
                <Formato texto="XLSX" />
                <span className="mx-1 text-slate-400">y</span>
                <span className="text-slate-900">última hoja firmada</span>
                <Formato texto="PDF" />
              </>
            }
          >
            <div className="mt-3">
              <BotonDescarga
                idDrive={ID.formularioXlsx}
                texto="Application form 2026"
                disponible={formulario}
                respaldoLocal="/documentos/Application-Form-2026.xlsx"
              />
            </div>
            <ul className="mt-4 space-y-2">
              <Nota>
                Entrega la hoja de cálculo completa en XLSX y adjunta por separado la última hoja
                en PDF. Puedes imprimirla, recoger las firmas autógrafas y escanearla, o firmarla
                digitalmente.
              </Nota>
            </ul>
            <div className="mt-4 rounded-xl bg-slate-50 p-4">
              <p className="mb-2 text-sm font-medium text-slate-800">
                Aquí tienes una guía de cómo llenarlo
              </p>
              <BotonDescarga
                idDrive={ID.guiaLlenado}
                texto="Guía para llenar el formato de aplicación"
                disponible={guia}
              />
            </div>
          </Requisito>

          <Requisito
            numero={6}
            titulo={
              <>
                Consentimiento para el tratamiento de datos personales y aceptación de condiciones
                de participación en el programa, firmado
                <Formato texto="PDF" />
              </>
            }
          >
            <div className="mt-3">
              <BotonDescarga idDrive={ID.consentimiento} disponible={consentimiento} />
            </div>
            <ul className="mt-4 space-y-2">
              <Nota>
                Puedes enviar solo la última hoja en PDF, impresa y escaneada con las firmas
                autógrafas correspondientes o con firmas digitales.
              </Nota>
            </ul>
          </Requisito>

          <Requisito
            numero={7}
            titulo={
              <>
                Comprobante de pago de la cuota administrativa del Distrito Múltiple B México
                <Formato texto="PDF" />
              </>
            }
          >
            <ul className="mt-3 space-y-2">
              <Nota>El trámite inicia una vez cubierta la totalidad de la cuota.</Nota>
              <Nota>Puedes hacerlo mediante transferencia o depósito bancario a la siguiente cuenta:</Nota>
            </ul>

            <dl className="mt-4 grid gap-x-6 gap-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Banco</dt>
                <dd className="font-semibold text-slate-900">BBVA</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">A nombre de</dt>
                <dd className="font-semibold text-slate-900">JESSICA RODRIGUEZ LOPEZ</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Número de cuenta</dt>
                <dd className="font-mono font-semibold text-slate-900">158 323 4853</dd>
              </div>
              <div>
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">CLABE</dt>
                <dd className="font-mono font-semibold text-slate-900">012 936 01583234853 7</dd>
              </div>
            </dl>

            <p className="mt-5 text-sm text-slate-600">
              También puede hacerse por medio de nuestros métodos digitales:
            </p>
            <div className="mt-3 flex flex-col items-start gap-5 sm:flex-row sm:items-start">
              <a
                href={ENLACE_MERCADO_PAGO}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-3xl bg-[#009EE3] px-8 py-[0.6rem] text-base font-bold text-white hover:bg-[#0088c7]"
              >
                Pagar con Mercado Pago
              </a>
              <BotonPayPal />
            </div>
          </Requisito>
        </ol>

        <section
          aria-labelledby="envio-expediente"
          className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6"
        >
          <h2 id="envio-expediente" className="text-lg font-semibold text-slate-900">
            Cómo enviar tu expediente
          </h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
            <li>
              Envía la carpeta con todos los documentos por correo electrónico al asesor distrital
              de CIJ que corresponda a tu Club de Leones patrocinador. Consulta su correo en el{" "}
              <Link href="/directorio" className="font-semibold text-blue-800 underline">
                Directorio de asesores
              </Link>
              .
            </li>
            <li>
              El asesor distrital verificará que el expediente esté completo y lo remitirá al asesor
              nacional para su revisión y autorización.
            </li>
            <li>El asesor nacional iniciará el trámite cuando reciba el expediente completo.</li>
          </ol>
          <p className="mt-4 text-sm leading-relaxed text-slate-700">
            El campamento al que solicites participar puede pedir requisitos adicionales.
          </p>
        </section>

        <p className="mt-8 rounded-2xl border border-amber-300 bg-amber-50 p-5 font-medium text-amber-900">
          Recuerda no comprar ningún vuelo hasta tener tu carta de aceptación final.
        </p>
      </section>
    </SitioPublico>
  );
}
