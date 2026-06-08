import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function OfflinePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-beige-900 px-4 text-center">
      <div className="text-6xl">🌴</div>
      <h1 className="text-2xl font-bold text-steel_azure-500">You're offline</h1>
      <p className="max-w-sm text-sm text-baltic_blue-400">
        No worries — NicaPack works offline once you've visited a page.
        Your packing list is saved on your device.
      </p>
      <Button asChild className="bg-atomic_tangerine-500 text-white hover:bg-atomic_tangerine-400">
        <Link href="/">Go Home</Link>
      </Button>
    </div>
  );
}
