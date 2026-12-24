import SortDropdown from "@/components/common/SortDropdown";
import { NOTICE_SORT_ATTRIBUTES } from "@/lib/routing/routeSearchParams";

export default function Sort() {
  return (
    <SortDropdown
      attributes={NOTICE_SORT_ATTRIBUTES}
      defaultAttr="updated_at"
      defaultDir="desc"
    />
  );
}
