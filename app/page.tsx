import { Quiz } from "@/components/quiz";

export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-4 py-10">
      <Quiz />
      <footer className="mt-8 text-center text-xs text-muted-foreground">
        Built with Next.js · Answer at your own pace
      </footer>
    </main>
  );
}
