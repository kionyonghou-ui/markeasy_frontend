import SideLeft from "@/components/clients/layout/sideleft";
import { ReactNode, Suspense } from "react";
export default function LayoutAccount({children}: {children:ReactNode})
{
  return(
    <section className="w-screen flex">
      <Suspense fallback={<p>Loding...</p>}>
        <SideLeft />
        {children}
      </Suspense>

    </section>
  );
}