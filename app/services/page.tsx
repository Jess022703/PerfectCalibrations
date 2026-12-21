// Services page: one entry per service, with an index in the header
import type { Metadata } from "next";
import Hero from "@/components/Hero";
import { Arrow, QuoteBand } from "@/components/QuoteActions";
import home from "../page.module.css";
import styles from "../inner.module.css";

export const metadata: Metadata = {
  title: "Calibration & Equipment Qualification Services | Perfect Calibrations Inc.",
  description:
    "NIST-traceable instrument calibration, coating machine and tablet press support, and FAT/SAT/IQ/OQ/PQ equipment qualification for pharmaceutical manufacturers.",
};

interface Service {
  id: string;
  title: string;
  summary: string;
  facts: [label: string, detail: string][];
}

const SERVICES: Service[] = [
  {
    id: "instrument-calibration",
    title: "Instrument calibration",
    summary:
      "We test, adjust and certify process instruments with our own reference equipment, which carries traceability certification to NIST, the National Institute of Standards and Technology.",
    facts: [
      ["Pressure", "Gauges, transmitters, switches and differential pressure transmitters"],
      ["Temperature", "Temperature instruments, RTDs and thermocouples"],
      ["Electrical", "Frequency (Hz), current (mA) and voltage (Vdc, Vac)"],
      ["Other", "Humidity, RPM, weight and gas instruments"],
      ["You receive", "A certificate of calibration and full documentation for each instrument, ready for FDA and cGMP audits"],
    ],
  },
  {
    id: "coating-machines",
    title: "Coating machines",
    summary:
      "Tablet coating machines are our core specialty. Our founder has worked on them since 1998, on projects across the Americas, Europe and Asia.",
    facts: [
      ["Machines", "Accela-Cota, Compulab, Continuous Coater, Spectrum, Flex 100 and Manesty"],
      ["On site", "Removal, installation, retrofit, mechanical work, troubleshooting and calibration"],
      ["Support", "Qualification, operator training, drawing evaluation and spare parts"],
      ["Controls", "Control systems and spray control systems"],
      ["Worked at", "Pfizer, Merck, Mylan, AstraZeneca and Patheon"],
    ],
  },
  {
    id: "tablet-presses",
    title: "Tablet presses",
    summary:
      "Calibration, troubleshooting and operator training for tablet compression machines, backed by training at the Manesty facility in Liverpool, UK and at Thomas Engineering.",
    facts: [
      ["Machines", "Manesty, Korsch and GPM presses"],
      ["Controls", "TTS2 press control systems"],
      ["Worked at", "Pfizer Barceloneta and Guayama, Mylan and Blue Caribe"],
    ],
  },
  {
    id: "equipment-qualification",
    title: "Equipment qualification",
    summary:
      "We carry new and existing equipment through the full qualification cycle and deliver the protocols and summary reports your quality team needs for regulatory review.",
    facts: [
      ["Acceptance", "Factory acceptance testing (FAT), site acceptance testing (SAT) and commissioning"],
      ["Qualification", "Installation (IQ), operational (OQ) and performance (PQ)"],
      ["Coordination", "Electrical and mechanical work, cross-wiring verification, start-up, training and follow-up of every pending item"],
    ],
  },
  {
    id: "process-control",
    title: "Process control",
    summary:
      "Installation, troubleshooting and repair of electronic, pneumatic and computerized control systems for production equipment.",
    facts: [
      ["Systems", "Air handling units (AHU), dust collectors, wash-in-place (WIP), exhaust blowers, solution preparation tanks and spray systems"],
      ["Custom work", "Spray systems, AHU and dust collector controls designed for coating machines at customers’ request"],
      ["Packaging", "Full packaging machine installations, including wiring and new drawings"],
    ],
  },
  {
    id: "cgmp-support",
    title: "cGMP compliance support",
    summary:
      "We help you build and maintain a calibration program that stands up to internal quality audits and external inspections, including FDA 21 CFR Part 211.",
    facts: [
      ["Procedures", "Calibration procedures for new instruments and out-of-tolerance procedures"],
      ["Records", "Calibration schedules and instrument master lists"],
      ["Availability", "On-site or remote, in English and Spanish, with 24/7 extended-shift support"],
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className={home.home}>
      <Hero
        title="Calibration, qualification and process control"
        lead="One team for your instruments, coating machines, tablet presses and the records that go with them."
      >
        <nav aria-label="Services on this page" className={styles.index}>
          {SERVICES.map(({ id, title }) => (
            <a key={id} href={`#${id}`}>{title} <Arrow /></a>
          ))}
        </nav>
      </Hero>

      <div className="site-width">
        {SERVICES.map(({ id, title, summary, facts }) => (
          <section key={id} id={id} aria-labelledby={`${id}-title`} className={styles.service}>
            <h2 id={`${id}-title`}>{title}</h2>
            <div>
              <p className={styles.summary}>{summary}</p>
              <dl className={styles.facts}>
                {facts.map(([label, detail]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{detail}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
        ))}
      </div>

      <QuoteBand title="Need something not listed here?">
        Tell us about the instrument, machine or qualification you have in mind and we will let you know how we can help.
      </QuoteBand>
    </div>
  );
}
