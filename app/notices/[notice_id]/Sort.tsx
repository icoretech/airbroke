import SortDropdown from "@/components/common/SortDropdown";
import { OCCURRENCE_SORT_ATTRIBUTES } from "@/lib/routing/routeSearchParams";

export default function Sort() {
  return (
    <SortDropdown
      attributes={OCCURRENCE_SORT_ATTRIBUTES}
      defaultAttr="updated_at"
      defaultDir="desc"
    />
  );
}
