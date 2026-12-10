import { createFileRoute } from "@tanstack/react-router";

import { ServicePage, serviceHead } from "@/components/site/ServicePage";
import { SERVICE_PAGES } from "@/components/site/servicePages";

const content = SERVICE_PAGES["/leistungen/bim-ifc-koordination"]!;

export const Route = createFileRoute("/leistungen/bim-ifc-koordination")({
  head: () => serviceHead(content),
  component: () => <ServicePage c={content} />,
});
