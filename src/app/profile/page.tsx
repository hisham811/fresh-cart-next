"use client";
import { useState } from "react";
import { useSession } from "next-auth/react";
import axios from "axios";
import {
  User,
  Lock,
  Save,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function ProfilePage() {
  const { data: session, update } = useSession();
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState({ type: "", text: "" });

  const handleUpdateUser = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMsg({ type: "", text: "" });
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name");

    try {
      const { data } = await axios.put(
        "https://ecommerce.routemisr.com/api/v1/users/updateMe",
        { name },
        { headers: { token: (session?.user as any).token } },
      );

      if (data.message === "success") {
        setMsg({ type: "success", text: "Name updated successfully!" });
        await update({ ...session, user: { ...session?.user, name } });
      }
    } catch (err: any) {
      setMsg({
        type: "error",
        text: err.response?.data?.message || "Server error: Update failed",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMsg({ type: "", text: "" });
    const formData = new FormData(e.currentTarget);

    const payload = {
      currentPassword: formData.get("currentPassword"),
      password: formData.get("password"),
      rePassword: formData.get("rePassword"),
    };

    try {
      const { data } = await axios.put(
        "https://ecommerce.routemisr.com/api/v1/users/changeMyPassword",
        payload,
        { headers: { token: (session?.user as any).token } },
      );

      setMsg({ type: "success", text: "Password changed successfully!" });
      (e.target as HTMLFormElement).reset();
    } catch (err: any) {
      const errorMsg =
        err.response?.data?.errors?.msg ||
        err.response?.data?.message ||
        "Invalid input data";
      setMsg({ type: "error", text: errorMsg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto pt-36 pb-12 px-6 max-w-4xl">
      <div className="mb-10">
        <h1 className="text-4xl font-black text-slate-900 tracking-tight">
          Account Settings
        </h1>
        <p className="text-slate-500 font-medium">
          Manage your profile and security settings
        </p>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-8 h-14 bg-slate-100 p-1.5 rounded-2xl">
          <TabsTrigger
            value="profile"
            className="rounded-xl font-bold flex items-center gap-2"
          >
            <User size={18} /> Profile Info
          </TabsTrigger>
          <TabsTrigger
            value="security"
            className="rounded-xl font-bold flex items-center gap-2"
          >
            <Lock size={18} /> Security
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card className="border-none shadow-2xl shadow-slate-200/50 rounded-[2.5rem]">
            <CardHeader>
              <CardTitle className="text-2xl">Personal Info</CardTitle>
              <CardDescription>Update your display name here</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleUpdateUser} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">
                    Full Name
                  </label>
                  <Input
                    name="name"
                    defaultValue={session?.user?.name || ""}
                    className="h-14 rounded-2xl border-slate-200"
                  />
                </div>
                <div className="space-y-2 opacity-50">
                  <label className="text-sm font-bold text-slate-700 ml-1">
                    Email (Unchangeable)
                  </label>
                  <Input
                    value={session?.user?.email || ""}
                    disabled
                    className="h-14 rounded-2xl bg-slate-50"
                  />
                </div>
                <Button
                  disabled={loading}
                  className="w-full h-14 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold transition-all"
                >
                  {loading ? (
                    <Loader2 className="animate-spin mr-2" />
                  ) : (
                    <Save className="mr-2" size={20} />
                  )}
                  Save Changes
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card className="border-none shadow-2xl shadow-slate-200/50 rounded-[2.5rem]">
            <CardHeader>
              <CardTitle className="text-2xl">Security Settings</CardTitle>
              <CardDescription>
                Change your password to stay safe
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleChangePassword} className="space-y-4">
                <Input
                  type="password"
                  name="currentPassword"
                  placeholder="Current Password"
                  required
                  className="h-14 rounded-2xl"
                />
                <Input
                  type="password"
                  name="password"
                  placeholder="New Password"
                  required
                  className="h-14 rounded-2xl"
                />
                <Input
                  type="password"
                  name="rePassword"
                  placeholder="Confirm New Password"
                  required
                  className="h-14 rounded-2xl"
                />
                <Button
                  disabled={loading}
                  className="w-full h-14 rounded-2xl bg-slate-900 hover:bg-black text-white font-bold transition-all"
                >
                  {loading ? (
                    <Loader2 className="animate-spin mr-2" />
                  ) : (
                    <Lock className="mr-2" size={20} />
                  )}
                  Update Password
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* عرض الرسائل */}
      {msg.text && (
        <div
          className={`mt-8 p-5 rounded-2xl flex items-center gap-3 font-bold text-sm animate-in fade-in slide-in-from-bottom-2 ${
            msg.type === "success"
              ? "bg-green-50 text-green-700 border border-green-100"
              : "bg-red-50 text-red-700 border border-red-100"
          }`}
        >
          {msg.type === "success" ? (
            <CheckCircle2 size={20} />
          ) : (
            <AlertCircle size={20} />
          )}
          {msg.text}
        </div>
      )}
    </div>
  );
}
