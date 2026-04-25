"use client"

import React, { useRef, useState } from 'react'
import { useForm, useFieldArray } from 'react-hook-form'
import { Upload, Plus, Minus } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

type TAddSubscriptionForm = {
  price: number;
  bodyText: string;
  icon: File | null;
  benefits: { value: string }[];
}

const AddSubscription = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const { register, control, handleSubmit, setValue, watch } = useForm<TAddSubscriptionForm>({
    defaultValues: {
      price: 0,
      bodyText: '',
      icon: null,
      benefits: [{ value: '' }]
    }
  });

  const { fields, remove, prepend } = useFieldArray({
    control,
    name: "benefits"
  });

  const onSubmit = (data: TAddSubscriptionForm) => {
    console.log(data);
    // Handle form submission
  };

  const handleIconClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setValue('icon', file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className='h-[630px] overflow-y-auto'>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-2 max-w-2xl mx-auto p-4 bg-white rounded-lg">
        {/* Price section */}
        <div className="">
          <Label htmlFor="price" className="text-lg font-bold text-[#1A1A1A]">Price</Label>
          <Input
            id="price"
            placeholder="Enter Price"
            {...register('price')}
            className="h-12 border-gray-200 focus:border-[#FDD481] focus:ring-0 transition-colors"
          />
        </div>

        {/* Body Text section */}
        <div className="">
          <Label htmlFor="bodyText" className="text-lg font-bold text-[#1A1A1A]">Body Text</Label>
          <Input
            id="bodyText"
            placeholder="Type Here..."
            {...register('bodyText')}
            className="h-12 border-gray-200 focus:border-[#FDD481] focus:ring-0 transition-colors"
          />
        </div>

        {/* Upload Icon section */}
        <div className="">
          <Label className="text-lg font-bold text-[#1A1A1A]">Upload Icon</Label>
          <div
            onClick={handleIconClick}
            className="border-2 border-dashed border-gray-200 rounded-xl p-2 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors relative"
          >
            {preview ? (
              <Image src={preview} alt="Icon preview" className="h-16 w-16 object-contain" />
            ) : (
              <div className="flex flex-col items-center gap-2">
                <div className="bg-[#7D4D3D] p-3 rounded-xl text-white">
                  <Upload size={24} />
                </div>
                <span className="text-[#7D4D3D] font-bold text-lg">Upload</span>
              </div>
            )}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              accept="image/*"
            />
          </div>
        </div>

        {/* Benefit Limited section header */}
        <h2 className="text-[32px] font-bold text-[#7D4D3D] pt-6 pb-1">Benefit Limited</h2>

        {/* Dynamic Benefits section */}
        <div className="space-y-1">
          <Label className="text-lg font-bold text-[#1A1A1A]">Benefit</Label>

          {fields.map((field, index) => (
            <div key={field.id} className="relative flex items-center gap-3">
              <div className="relative flex-1 flex items-center gap-3">
                {index > 0 && (
                  <div className="w-1.5 h-1.5 bg-[#D1D1D1] rounded-full flex-shrink-0" />
                )}
                <input
                  placeholder="Enter Benefit"
                  {...register(`benefits.${index}.value` as const)}
                  className={`flex-1 h-12 outline-none transition-colors ${index === 0 ? 'bg-white border border-gray-200 rounded-lg px-4 focus:border-[#FDD481]' : 'bg-transparent text-[#D1D1D1] border-none placeholder:text-[#D1D1D1]'}`}
                />
                <div className={`absolute right-0 top-1/2 -translate-y-1/2 flex items-center pr-2 ${index > 0 ? 'relative translate-y-0 pr-0' : ''}`}>
                  {index === 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        const currentValue = watch(`benefits.0.value`);
                        if (currentValue.trim()) {
                          prepend({ value: '' });
                        }
                      }}
                      className="text-[#7D4D3D] hover:text-[#5D382D] transition-colors p-1"
                    >
                      <div className="border-2 border-[#7D4D3D] rounded-full p-0.5">
                        <Plus size={14} className="stroke-[4px]" />
                      </div>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => remove(index)}
                      className="text-[#7D4D3D] hover:text-[#5D382D] transition-colors p-1"
                    >
                      <div className="border-2 border-[#7D4D3D] rounded-full p-0.5">
                        <Minus size={14} className="stroke-[4px]" />
                      </div>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Publish Button */}
        <div className="pt-10">
          <Button
            type="submit"
            className="w-full bg-[#FDD481] hover:bg-[#fcc14d] text-[#1A1A1A] font-bold text-xl py-8 rounded-xl shadow-sm transition-all active:scale-[0.98]"
          >
            Publish
          </Button>
        </div>
      </form>
    </div>
  )
}

export default AddSubscription