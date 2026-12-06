import AiConnect, { aiConnectMetadata } from "@/views/AiConnect";

export const metadata = aiConnectMetadata("en");

export default function Page() {
  return <AiConnect lang="en" />;
}
