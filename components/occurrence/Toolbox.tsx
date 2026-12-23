// components/occurrence/Toolbox.tsx

import { getOccurrenceById } from "@/lib/queries/occurrences";
import { recordedRequest } from "@/lib/replay/recordedRequest";
import ToolboxAI from "./toolbox/AI";
import ToolboxCurl from "./toolbox/Curl";
import ToolboxFetch from "./toolbox/Replay";

export default async function Toolbox({
  occurrenceId,
}: {
  occurrenceId: string;
}) {
  const occurrence = await getOccurrenceById(occurrenceId);
  if (!occurrence) {
    throw new Error("Occurrence not found");
  }

  const request = recordedRequest(occurrence.context);
  return (
    <ul className="grid min-w-0 grid-cols-1 gap-4 xl:grid-cols-3">
      <li className="flex min-w-0 flex-col">
        <ToolboxAI occurrenceId={occurrence.id} />
      </li>
      <li className="flex min-w-0 flex-col">
        <ToolboxCurl
          request={request ? { ...request, url: request.url.href } : null}
        />
      </li>
      <li className="flex min-w-0 flex-col">
        <ToolboxFetch occurrenceId={occurrence.id} available={!!request} />
      </li>
    </ul>
  );
}
