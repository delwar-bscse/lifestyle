import React from 'react'
import { useForm } from 'react-hook-form';
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button';


type TPersonalInfo = {
  firstName: string;
  lastName: string;
  phoneNumber: string;
}

const ProfileForm = () => {

  
  const infoForm = useForm<TPersonalInfo>({
    defaultValues: {
      firstName: 'Kamran',
      lastName: 'Khan',
      phoneNumber: '+1 (555) 123-4567'
    }
  });

  

  const onInfoSubmit = (data: TPersonalInfo) => console.log('Info:', data);

  return (
    <div>

      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
        <div>
          <h3 className="text-xl font-bold text-[#1A1A1A]">Personal Information</h3>
          <p className="text-gray-400 text-sm">Update Your Personal Details And Information</p>
        </div>
        <form onSubmit={infoForm.handleSubmit(onInfoSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label className="font-bold text-gray-700">First Name</Label>
              <Input
                {...infoForm.register('firstName')}
                className="bg-[#FAFAFA] border-none h-14 rounded-xl focus-visible:ring-1 focus-visible:ring-[#FDD481]"
              />
            </div>
            <div className="space-y-2">
              <Label className="font-bold text-gray-700">Last Name</Label>
              <Input
                {...infoForm.register('lastName')}
                className="bg-[#FAFAFA] border-none h-14 rounded-xl focus-visible:ring-1 focus-visible:ring-[#FDD481]"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label className="font-bold text-gray-700">Phone Number</Label>
            <Input
              {...infoForm.register('phoneNumber')}
              className="bg-[#FAFAFA] border-none h-14 rounded-xl focus-visible:ring-1 focus-visible:ring-[#FDD481]"
            />
          </div>
          <div className="flex justify-end gap-4 pt-8">
            <Button
              type="button"
              className="bg-[#EF333F] hover:bg-[#d12c37] text-white px-12 py-7 rounded-xl font-bold text-lg"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-[#FDD481] hover:bg-[#fcc14d] text-[#1A1A1A] px-12 py-7 rounded-xl font-bold text-lg"
            >
              update
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ProfileForm