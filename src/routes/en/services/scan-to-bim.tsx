import { createFileRoute } from "@tanstack/react-router";

import { ServicePage, serviceHead } from "@/components/site/ServicePage";
import { SERVICE_PAGES } from "@/components/site/servicePages";

const content = SERVICE_PAGES["/en/services/scan-to-bim"]!;

export const Route = createFileRoute("/en/services/scan-to-bim")({
  head: () => serviceHead(content),
  component: () => <ServicePage c={content} />,
});
