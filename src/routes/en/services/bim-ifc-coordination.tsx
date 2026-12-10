import { createFileRoute } from "@tanstack/react-router";

import { ServicePage, serviceHead } from "@/components/site/ServicePage";
import { SERVICE_PAGES } from "@/components/site/servicePages";

const content = SERVICE_PAGES["/en/services/bim-ifc-coordination"]!;

export const Route = createFileRoute("/en/services/bim-ifc-coordination")({
  head: () => serviceHead(content),
  component: () => <ServicePage c={content} />,
});
