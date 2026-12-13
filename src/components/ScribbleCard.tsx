import { Scribble } from "@/utils/getScribbles";
import { formatDotDate } from "@/utils/getPosts";
import { EntryCard } from "./EntryCard";

interface ScribbleCardProps {
  scribble: Scribble;
  showDescription?: boolean;
}

export function ScribbleCard({
  scribble,
  showDescription = false,
}: ScribbleCardProps) {
  return (
    <EntryCard
      href={`/scribble/${scribble.date}`}
      title={scribble.title}
      date={scribble.date}
      dateLabel={formatDotDate(scribble.date)}
      description={showDescription ? scribble.description : undefined}
    />
  );
}
