"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Suspense, useState } from "react";
import { CircleCheck, CircleMinus, Plus } from "lucide-react";
import { Label } from "@/components/ui/label"
import { toast } from "sonner";
import { useSearchParams } from "next/navigation";
import { MdArrowBackIosNew } from "react-icons/md";


// Schema
const contactUsFormSchema = z.object({
  title: z.string(),
  type: z.enum(["Month", "Year"]),
  price: z.string(),
});

// Type
type ContactUsFormValues = z.infer<typeof contactUsFormSchema>;


{/* ---------------------------- Package Form ---------------------------- */ }
const EditPackageSubscriptionSuspense = () => {
  const [benefits, setBenefits] = useState<string[]>([]);
  const [benefitInput, setBenefitInput] = useState<string>('');

  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  // console.log(id, type);

  const defaultValues: Partial<ContactUsFormValues> = {
    title: "",
    type: "Month",
    price: "",
  };

  const form = useForm<ContactUsFormValues>({
    resolver: zodResolver(contactUsFormSchema),
    defaultValues,
    mode: "onChange",
  });

  async function onSubmit(data: ContactUsFormValues) {
    toast.success("Message send successfully!");
    const payload = {
      title: data.title,
      type: data.type,
      price: data.price,
      benefits: benefits ?? []
    }
    console.log("Submitted Data:", payload);
  }

  return (
    <div className="px-8 py-8 space-y-8">
      <button onClick={() => window.history.back()} className='flex items-center gap-2 cursor-pointer group'>
        <span className='w-9 h-9 rounded-full bg-white group-hover:bg-gray-50 flex items-center justify-center transition-colors duration-300'>
          <MdArrowBackIosNew />
        </span>
        <span className='text-2xl font-semibold text-gray-700 group-hover:text-gray-500 transition-colors duration-300'>{id ? "Edit Subscription" : "Create Subscription"}</span>
      </button>
    <div className="w-full max-w-[700px] mx-auto flex text-center justify-center pt-4 px-2">
      <div className="bg-white px-2 sm:px-4 md:px-8 py-6 md:py-8 w-full rounded-4xl">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

            {/* Package Headline */}
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-600 text-lg">Title</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter title" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              {/* Package Description */}
              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-gray-600 text-lg">Type</FormLabel>
                    <Select  onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger variant="borderblack" className="w-full h-12 py-3">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Month">Month</SelectItem>
                        <SelectItem value="Year">Year</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Package Description */}
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-gray-600 text-lg">Price</FormLabel>
                    <FormControl>
                      <Input type="number" min={0} placeholder="" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Package Benefits */}
            <div>
              <Label htmlFor="terms" className="text-gray-600 text-lg pb-1.5">Benefits</Label>
              <div className="flex items-center gap-2">
                <Input id="terms" placeholder="" value={benefitInput} onChange={e => setBenefitInput(e.target.value)} />
                <span
                  className="border-2 border-gray-400 cursor-pointer p-2 rounded-md"
                  onClick={() => {
                    if (benefitInput.trim()) {
                      setBenefits([...benefits as string[], benefitInput.trim()]);
                      setBenefitInput('');
                    }
                  }}
                >
                  <Plus />
                </span>
              </div>
            </div>

            {benefits.length > 0 && <ul className="grid gap-2 p-4 border rounded-lg mb-4">
              {benefits?.map((item, idx) => (
                <li key={idx} className="flex items-center justify-between gap-4 py-2 border-b border-b-gray-100">
                  <p className="flex items-center gap-2">
                    <CircleCheck className="size-5 min-w-5 text-green-500" />
                    {item}
                  </p>
                  <span
                    onClick={() => {
                      const updatedOffers = benefits.filter((_, index) => index !== idx);
                      setBenefits(updatedOffers);
                    }}
                    className="cursor-pointer"
                  >
                    <CircleMinus className="text-stone-500" />
                  </span>
                </li>
              ))}
            </ul>}



            {/* Submit */}
            <Button type="submit" size="llg" className="w-full bg-[#836AB1] hover:bg-[#836AB1]/90 text-white transitionClr">
              {id ? "Update" : "Create"}
            </Button>
          </form>
        </Form>

      </div>
    </div>
    </div>
  );
};

export default function EditSubscription() {
  return (
    <Suspense fallback={<div>Loading...</div>} >
      <EditPackageSubscriptionSuspense />
    </Suspense>
  )
}
