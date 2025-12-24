"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useStore } from "@/store/use-store";
import { Bell, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export default function NotificationsPage() {
  const { notifications, markAsRead, clearNotifications } = useStore();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Notifications</h2>
          <p className="text-muted-foreground">Stay updated with the latest system events.</p>
        </div>
        <Button variant="outline" onClick={clearNotifications} disabled={notifications.length === 0}>
          Clear All
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Alerts</CardTitle>
          <CardDescription>You have {notifications.filter(n => !n.read).length} unread notifications.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {notifications.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No notifications</div>
          ) : (
            notifications.map((notification) => (
              <div key={notification.id} className={cn("flex items-start justify-between p-4 rounded-lg border", notification.read ? "bg-background" : "bg-muted/30")}>
                <div className="flex gap-4">
                  <div className="mt-1 bg-primary/10 p-2 rounded-full">
                    <Bell className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold">{notification.title}</h4>
                    <p className="text-sm text-muted-foreground">{notification.message}</p>
                    <span className="text-xs text-muted-foreground mt-1 block">{notification.date}</span>
                  </div>
                </div>
                {!notification.read && (
                  <Button variant="ghost" size="sm" onClick={() => markAsRead(notification.id)}>
                    <Check className="h-4 w-4 mr-1" /> Mark as read
                  </Button>
                )}
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}