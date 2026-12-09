import { getItems, type ItemList } from "@/lib/data";
import { Section } from "./Section";
import { Entry } from "./Entry";

/** Shared by Publications and Ongoing Projects. */
async function Items({
  list,
  id,
  heading,
}: {
  list: ItemList;
  id: string;
  heading: string;
}) {
  const items = getItems(list);
  if (items.length === 0) return null;

  return (
    <Section id={id} heading={heading}>
      {await Promise.all(
        items.map((item, i) => <Entry key={`${item.title}-${i}`} item={item} />),
      )}
    </Section>
  );
}

/** Edit content/publications.yml. */
export function Publications() {
  return <Items list="publications" id="publications" heading="Publications" />;
}

/** Edit content/ongoing.yml. */
export function OngoingProjects() {
  return <Items list="ongoing" id="ongoing" heading="Ongoing Projects" />;
}
