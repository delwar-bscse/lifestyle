/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { Upload } from "lucide-react"; // Optional: for the upload icon

type CategoryFormData = {
  categoryName: string;
  icon: FileList;
};

const CreateCategory = () => {
  const [preview, setPreview] = useState<string | null>(null);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CategoryFormData>();

  const onSubmit: SubmitHandler<CategoryFormData> = (data) => {
    console.log("Form Data:", data);
    // Handle your API logic here
  };

  // Optional: Handle image preview logic
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-lg">
      {/* <h2 className="text-3xl font-bold text-[#7A4B3A] mb-6">Add Category</h2> */}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Upload Icon Section */}
        <div>
          <label className="block text-lg font-semibold text-gray-800 mb-2">
            Upload Icon
          </label>
          <div className="relative border border-gray-300 rounded-xl hover:border-gray-400 transition-colors cursor-pointer group">
            <input
              type="file"
              accept="image/*"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              {...register("icon", { required: "Icon is required" })}
              onChange={handleImageChange}
            />
            <div className="py-2 flex flex-col items-center justify-center space-y-2">
              {preview ? (
                <img src={preview} alt="Preview" className="h-20 w-20 object-contain" />
              ) : (
                <>
                  <div className="bg-[#7A4B3A] p-3 rounded-full text-white">
                    <Upload size={24} />
                  </div>
                  <span className="text-[#7A4B3A] font-medium">Upload</span>
                </>
              )}
            </div>
          </div>
          {errors.icon && <p className="text-red-500 text-sm mt-1">{errors.icon.message}</p>}
        </div>

        {/* Category Name Section */}
        <div>
          <label className="block text-lg font-semibold text-gray-800 mb-2">
            Category Name
          </label>
          <input
            type="text"
            placeholder="Type Here..."
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all placeholder:text-gray-300"
            {...register("categoryName", { required: "Category name is required" })}
          />
          {errors.categoryName && (
            <p className="text-red-500 text-sm mt-1">{errors.categoryName.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-[#F7D081] hover:bg-[#f5c55d] text-[#4A3728] font-bold py-4 rounded-xl transition-colors text-lg"
        >
          Publish
        </button>
      </form>
    </div>
  );
};

export default CreateCategory;