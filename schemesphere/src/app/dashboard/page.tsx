import type { Metadata } from "next";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { RecommendationsList } from "@/components/dashboard/RecommendationsList";
import { BookmarksList } from "@/components/dashboard/BookmarksList";
import { ApplicationTracker } from "@/components/dashboard/ApplicationTracker";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Personalised recommendations, bookmarks, application tracker, alerts, and profile."
};

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Your dashboard</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <Card><CardContent className="p-5"><p className="text-2xl font-bold text-teal-200">6</p><p className="text-slate-300">new recommendations</p></CardContent></Card>
        <Card><CardContent className="p-5"><p className="text-2xl font-bold text-teal-200">4</p><p className="text-slate-300">bookmarks</p></CardContent></Card>
        <Card><CardContent className="p-5"><p className="text-2xl font-bold text-teal-200">3</p><p className="text-slate-300">applications tracked</p></CardContent></Card>
      </div>
      <Tabs defaultValue="recommendations">
        <TabsList>
          <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
          <TabsTrigger value="bookmarks">Bookmarks</TabsTrigger>
          <TabsTrigger value="applications">Applications</TabsTrigger>
          <TabsTrigger value="alerts">Alerts</TabsTrigger>
          <TabsTrigger value="profile">Profile</TabsTrigger>
        </TabsList>
        <TabsContent value="recommendations"><RecommendationsList /></TabsContent>
        <TabsContent value="bookmarks"><BookmarksList /></TabsContent>
        <TabsContent value="applications"><ApplicationTracker /></TabsContent>
        <TabsContent value="alerts"><Card><CardContent className="p-5 text-slate-300">Alerts are configured for education, agriculture, and startup schemes.</CardContent></Card></TabsContent>
        <TabsContent value="profile"><Card><CardContent className="p-5 text-slate-300">Eligibility profile can be refreshed from the finder.</CardContent></Card></TabsContent>
      </Tabs>
    </div>
  );
}
