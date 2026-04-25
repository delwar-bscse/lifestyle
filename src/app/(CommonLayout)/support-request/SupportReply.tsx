"use client"

import { userImg } from "@/assets/assets";
import Image, { StaticImageData } from "next/image";

interface SupportReplyProps {
  sender: string;
  date: string;
  status: string;
  message: string;
  issueImageUrl: StaticImageData;
}

const SupportReply = () => {

  const data: SupportReplyProps = {
    sender: "Shakir Ahmed",
    date: "2024-01-15",
    status: "Pending",
    message: "Im Having Issue With The Log In System. It Keeps Showing An Error.",
    issueImageUrl: userImg
  }

  return (
    <div className="bg-white">
      {/* Header Info Section */}
      <div className="space-y-1 ">
        <div className="flex items-center gap-2">
          <span className="font-bold text-[#4A3728] text-lg">From :</span>
          <span className="text-gray-500 text-lg">{data?.sender}</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-bold text-[#4A3728] text-lg">Date :</span>
          <span className="text-gray-500 text-lg border-b border-gray-100 pb-1">{data?.date}</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="font-bold text-[#4A3728] text-lg">Status :</span>
          <span className="text-gray-500 text-lg border-b border-gray-100 pb-1">{data?.status}</span>
        </div>
      </div>

      {/* Message Section */}
      <div className="">
        <h3 className="font-bold text-[#4A3728] text-lg mb-3">Message :</h3>
        <div className="w-full p-6 border border-gray-200 rounded-md text-gray-500 bg-white">
          {data?.message}
        </div>
      </div>

      {/* Issue Image Section */}
      <div className="">
        <h3 className="font-bold text-[#4A3728] text-lg mb-3">Issue Image :</h3>
        <div className="w-full h-[160px] rounded-md overflow-hidden border border-gray-200">
          <Image
            src={data?.issueImageUrl}
            alt="Issue Screenshot"
            className="w-full object-contain max-h-[300px]"
          />
        </div>
      </div>

      {/* Reply Section */}
      <form className="space-y-6">
        <div>
          <h3 className="font-bold text-[#4A3728] text-lg mb-3">Your Reply :</h3>
          <textarea
            placeholder="Type Your Response Here."
            className="w-full p-1 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-[#F7D081] transition-all min-h-[120px] placeholder:text-gray-300"
          />
        </div>

        <button
          type="button"
          className="w-full bg-[#F7D081] hover:bg-[#f5c55d] text-[#4A3728] font-bold py-3 rounded-md transition-colors text-xl shadow-sm"
        >
          Sent Reply
        </button>
      </form>
    </div>
  );
};

export default SupportReply;