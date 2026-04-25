import React, { useState } from 'react'
import { useForm } from 'react-hook-form';
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Eye, EyeOff } from 'lucide-react'

type TChangePassword = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

const PasswordForm = () => {
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  });


  const passwordForm = useForm<TChangePassword>();
  const onPasswordSubmit = (data: TChangePassword) => console.log('Password:', data);

  const togglePassword = (field: keyof typeof showPasswords) => {
    setShowPasswords(prev => ({ ...prev, [field]: !prev[field] }));
  };
  return (
    <div>
      <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
        <div>
          <h3 className="text-xl font-bold text-[#1A1A1A]">Change Password</h3>
          <p className="text-gray-400 text-sm">Manage Your Password And Security Setting</p>
        </div>
        <form onSubmit={passwordForm.handleSubmit(onPasswordSubmit)} className="space-y-6">
          <div className="space-y-2 relative">
            <Label className="font-bold text-gray-700">Current Password</Label>
            <div className="relative">
              <Input
                type={showPasswords.current ? 'text' : 'password'}
                {...passwordForm.register('currentPassword')}
                placeholder="**********"
                className="bg-[#FAFAFA] border-none h-14 rounded-xl pr-12 focus-visible:ring-1 focus-visible:ring-[#FDD481]"
              />
              <button
                type="button"
                onClick={() => togglePassword('current')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showPasswords.current ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2 relative">
              <Label className="font-bold text-gray-700">New Password</Label>
              <div className="relative">
                <Input
                  type={showPasswords.new ? 'text' : 'password'}
                  {...passwordForm.register('newPassword')}
                  placeholder="**********"
                  className="bg-[#FAFAFA] border-none h-14 rounded-xl pr-12 focus-visible:ring-1 focus-visible:ring-[#FDD481]"
                />
                <button
                  type="button"
                  onClick={() => togglePassword('new')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showPasswords.new ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>
            <div className="space-y-2 relative">
              <Label className="font-bold text-gray-700">Confirm New Password</Label>
              <div className="relative">
                <Input
                  type={showPasswords.confirm ? 'text' : 'password'}
                  {...passwordForm.register('confirmPassword')}
                  placeholder="**********"
                  className="bg-[#FAFAFA] border-none h-14 rounded-xl pr-12 focus-visible:ring-1 focus-visible:ring-[#FDD481]"
                />
                <button
                  type="button"
                  onClick={() => togglePassword('confirm')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                >
                  {showPasswords.confirm ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>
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
              update password
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default PasswordForm