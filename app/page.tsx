import Image from "next/image";
import logo from "../images/logo.png";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import StoryWriter from "@/components/StoryWriter";
export default function Home() {
  return (
      <main className="flex-1 flex">
        <section className="flex-1 grid grid-cols-1 lg:grid-cols-2 border-4">
          <div className="bg-purple-500 flex flex-col space-y-5 justify-center items-center order-1 lg:-order-1 p-10">
            <Image src={logo} height={250} alt="Logo"/>
            <Button asChild className="px-20 bg-purple-700 p-10 text-xl">
              <Link href="/stories">
                View Stories
              </Link>
            </Button>
          </div>

          <StoryWriter />
        </section>
      </main>
  );
}
