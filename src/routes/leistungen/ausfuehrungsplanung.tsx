import { createFileRoute } from "@tanstack/react-router";

import { ServicePage, serviceHead } from "@/components/site/ServicePage";
import { SERVICE_PAGES } from "@/components/site/servicePages";

const content = SERVICE_PAGES["/leistungen/ausfuehrungsplanung"]!;

export const Route = createFileRoute("/leistungen/ausfuehrungsplanung")({
  head: () => serviceHead(content),
  component: () => <ServicePage c={content} />,
});
