import { logo } from "@/assets/assets";
import Image from "next/image";
import { Toaster } from "sonner";




export default function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="grid grid-cols-2">
      <div className="bg-[#FCD978]">
        <div className="h-screen flex items-center justify-center py-8">
        {logo && <Image src={logo} width={1200} height={800} alt="dashboard" className="w-auto h-[400px]" />}
      </div>
      </div>
      <div className="bg-white h-screen flex items-center justify-center">
        <div className="w-full max-w-[600px] mx-auto flex text-center justify-center py-8 px-2">
          <div className="bg-white px-2 sm:px-4 md:px-8 py-6 md:py-8 w-full customShadow2 rounded-2xl border-t-4 border-[#FCD978]">
            {children}
          </div>
        </div>
        <Toaster />
      </div>
    </div>
  );
}
