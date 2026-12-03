import { createFileRoute } from "@tanstack/react-router";

import { ServicePage, serviceHead } from "@/components/site/ServicePage";
import { SERVICE_PAGES } from "@/components/site/servicePages";

const content = SERVICE_PAGES["/leistungen/scan-to-bim"]!;

export const Route = createFileRoute("/leistungen/scan-to-bim")({
  head: () => serviceHead(content),
  component: () => <ServicePage c={content} />,
});
