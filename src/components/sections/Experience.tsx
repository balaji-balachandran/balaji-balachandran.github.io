import { getExperience, type ExperienceList } from "@/lib/data";
import { Section } from "./Section";
import { ColoredName } from "./ColoredName";

const SEP = " · ";

/**
 * Shared by both experience sections -- they differ only in which data file
 * they read and what they are called.
 */
function Entries({
  list,
  id,
  heading,
}: {
  list: ExperienceList;
  id: string;
  heading: string;
}) {
  const entries = getExperience(list);
  if (entries.length === 0) return null;

  return (
    <Section id={id} heading={heading}>
      {entries.map((e, i) => (
        <article key={`${e.role}-${i}`} className="entry">
          <h3 className="entry__title">{e.role}</h3>
          {(e.organization || e.location || e.date) && (
            <p className="meta">
              {e.organization && (
                <ColoredName
                  name={e.organization}
                  colors={e.colors}
                  className="experience__org"
                />
              )}
              {e.organization && e.location && SEP}
              {e.location}
              {(e.organization || e.location) && e.date && SEP}
              {e.date}
            </p>
          )}
          {e.details && e.details.length > 0 && (
            <ul className="experience__details">
              {e.details.map((d, j) => (
                /* Accepts inline HTML, as in the other sections. */
                <li key={j} dangerouslySetInnerHTML={{ __html: d }} />
              ))}
            </ul>
          )}
        </article>
      ))}
    </Section>
  );
}

/** Edit content/research.yml. */
export function ResearchExperience() {
  return <Entries list="research" id="research-experience" heading="Research Experience" />;
}

/** Edit content/experience.yml. */
export function Experience() {
  return <Entries list="experience" id="experience" heading="Industry Experience" />;
}
