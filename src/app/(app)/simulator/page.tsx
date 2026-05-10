import { PageHeader } from "@/components/layout/page-header";
import { SimulatorForm } from "@/components/simulator/simulator-form";

export default function SimulatorPage({
  searchParams,
}: {
  searchParams: { template?: string };
}) {
  return (
    <div>
      <PageHeader
        title="New simulation"
        description="Pick a category, set your inputs, compare countries side-by-side."
      />
      <SimulatorForm initialTemplate={searchParams.template} />
    </div>
  );
}
