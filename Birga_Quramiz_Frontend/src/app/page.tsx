import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function HomePage() {
  return (
    <main className="max-w-7xl mx-auto px-4 py-20">
      <h1 className="text-4xl font-bold mb-6">
        Платформа для строительства без посредников
      </h1>

      <p className="text-lg text-gray-600 mb-8">
        Стройматериалы напрямую с завода и проверенные строители.
      </p>

      <Button variant="default" asChild className="">
        <Link href="/catalog">
          Перейти в каталог
        </Link>
      </Button>
    </main>
  )
}