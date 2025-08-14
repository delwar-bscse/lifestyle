/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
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
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { myFetch } from "@/utils/myFetch";
import { useEffect, useState } from "react";
import Image from "next/image";
import { formatImagePath } from "@/utils/formatImagePath";
import { MdCameraAlt } from "react-icons/md";
import { userImg } from "@/assets/assets";


// Schema
const profileFormSchema = z.object({
  name: z.string(),
  email: z.string().optional(),
  phone: z.string()
});

// Type
type ProfileFormValues = z.infer<typeof profileFormSchema>;

const defaultValues: Partial<ProfileFormValues> = {
  name: "M D Hossain",
  email: "delwarbscse@gmail.com",
  phone: "+8801821684870",
};

const Profile = () => {
  const [imgUrl, setImgUrl] = useState<string | null>(userImg.src);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isMounted, setIsMounted] = useState(false);


  const getProfile = async () => {
    const res = await myFetch("/users/me");
    // console.log(res?.data);
    console.log("Profile Data:", res.data);

    if (res.success) {
      // toast.success(res.message || "Profile updated successfully!");
      setImgUrl(formatImagePath(res.data.profileImg || ""));
      console.log(formatImagePath(res.data.profileImg || ""));
      form.reset(res.data);
    } else {
      toast.error(res.message || "Failed to get profile.");
      // console.log(res);
    }
  }




  useEffect(() => {
    getProfile();
    setIsMounted(true);
  }, []);


  const handleImgUrl = async (file: File | null) => {
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setImgUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
      setImageFile(file);
    } else {
      // setImgUrl(null);
    }
  };

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues,
    mode: "onChange",
  });

  async function onSubmit(data: ProfileFormValues) {
    console.log("Submitted Data:", data);
    const payload = {
      name: data.name,
      phone: data.phone
    }
    console.log({
      data: payload,
      file: imageFile
    })
    const formData = new FormData();
    formData.append("data", JSON.stringify(payload));
    if (imageFile) formData.append("file", imageFile);

    try {
      const res = await myFetch("/users/update-profile", {
        method: "PUT",
        body: formData,
      });

      if (res.success) {
        console.log(res);
        toast.success(res.message || "Profile updated successfully!");
      } else {
        toast.error(res.message || "Failed to update profile.");
      }

    } catch (error: any) {
      toast.error(error?.message || "Something went wrong!");
      console.error("Error submitting profile update:", error);
    }
  }


  return (
    <div className="w-full flex justify-center items-center py-10 px-4" style={{ height: "calc(100vh - 100px)" }}>
      <div className="w-full max-w-[1000px] py-8 md:py-16 px-4 sm:px-24 bg-secondary rounded-lg customShadow flex gap-4">
        <div>
          {isMounted && (
            <div className="relative">
              <div
                className="w-40 h-40 mx-auto rounded-lg overflow-hidden border-3 border-gray-300 bg-gray-300">
                {imgUrl ? (
                  <Image
                    src={imgUrl}
                    alt="content image"
                    className="object-cover w-full h-full"
                    width={128}
                    height={128}
                    unoptimized
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-500">
                    No Image
                  </div>
                )}
              </div>

              <button
                onClick={() => document.getElementById("profileImgCtrl")?.click()}
                className="absolute bottom-0 right-0 w-8 h-8 z-10 cursor-pointer hover:scale-110 transition-all duration-300"
              >
                <MdCameraAlt size={24} className="text-gray-400" />
              </button>
              <Input
                id="profileImgCtrl"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={e => {
                  handleImgUrl(e.target.files?.[0] ?? null);
                }}
              />
            </div>
          )}
        </div>

        <div className="flex-1">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

              {/* New Password */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input type="text" placeholder="Type..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* New Password */}
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input disabled type="text" placeholder="Type..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* New Password */}
              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone</FormLabel>
                    <FormControl>
                      <Input type="text" placeholder="Type..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Submit */}
              <div className="flex justify-end">
                <Button variant="violetBtn" type="submit" className="w-30 text-base md:text-lg cursor-pointer">
                  Update
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default Profile;
