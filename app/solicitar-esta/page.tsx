import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import EstaForm from './EstaForm'
import JsonLd from '@/components/JsonLd'

export const metadata: Metadata = {
  title: { absolute: 'Solicitar ESTA para EEUU online desde 62 € | Gourmety' },
  description: 'Solicitud del ESTA para EEUU online y en español. Rellenas el formulario, nosotros lo revisamos y lo enviamos a la CBP. Desde 62 €, tasa incluida.',
  alternates: { canonical: 'https://estausa.es/solicitar-esta' },
}

const howToSchema = {
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'Cómo solicitar el ESTA USA con Gourmety',
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Datos personales', text: 'Introduce tu nombre, fecha de nacimiento y dirección tal como aparecen en el pasaporte.' },
    { '@type': 'HowToStep', position: 2, name: 'Datos del pasaporte', text: 'Introduce el número, fecha de expedición y caducidad de tu pasaporte.' },
    { '@type': 'HowToStep', position: 3, name: 'Más información', text: 'Indica otras nacionalidades, datos de tus padres y, si procede, tu empleo, tal como pide la CBP.' },
    { '@type': 'HowToStep', position: 4, name: 'Información del viaje', text: 'Indica la dirección de alojamiento en EE.UU. y datos del vuelo.' },
    { '@type': 'HowToStep', position: 5, name: 'Preguntas de elegibilidad', text: 'Responde las preguntas de elegibilidad de la CBP.' },
    { '@type': 'HowToStep', position: 6, name: 'Confirmación y pago', text: 'Revisa el pedido y realiza el pago. Recibirás el ESTA aprobado por email.' },
  ],
}

export default function SolicitarEstaPage() {
  return (
    <>
      <JsonLd data={howToSchema} />
      <PageHero
        breadcrumb={[{ label:'Inicio', href:'/' }, { label:'Solicitar ESTA' }]}
        title="Solicita tu ESTA para EEUU, en español y con revisión humana"
        subtitle="Rellena tus datos y nosotros lo revisamos y lo enviamos a la CBP."
        pills={['Desde 62€', 'Revisión humana incluida', 'Respuesta hasta 72 h']}
      />
      <EstaForm />
    </>
  )
}
