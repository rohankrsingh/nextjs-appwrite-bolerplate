'use client';

import { useAuth } from '@/context/auth-context';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Activity, Users, CreditCard, TrendingUp } from 'lucide-react';

export default function DashboardPage() {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="space-y-6">
                <Skeleton className="h-12 w-64" />
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {Array.from({ length: 4 }).map((_, i) => (
                        <Skeleton key={i} className="h-32" />
                    ))}
                </div>
            </div>
        );
    }

    const stats = [
        {
            name: 'Total Revenue',
            value: '$45,231.89',
            change: '+20.1% from last month',
            icon: CreditCard,
        },
        {
            name: 'Active Users',
            value: '+2,350',
            change: '+180.1% from last month',
            icon: Users,
        },
        {
            name: 'Conversion Rate',
            value: '+12.5%',
            change: '+19% from last month',
            icon: TrendingUp,
        },
        {
            name: 'Active Now',
            value: '+573',
            change: '+201 since last hour',
            icon: Activity,
        },
    ];

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">
                    Welcome back, {user?.name}! 👋
                </h2>
                <p className="text-muted-foreground mt-2">
                    Here&apos;s what&apos;s happening with your projects today.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <Card key={stat.name} className="hover:shadow-lg transition-shadow">
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">
                                {stat.name}
                            </CardTitle>
                            <stat.icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <p className="text-xs text-muted-foreground mt-1">
                                {stat.change}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Getting Started</CardTitle>
                    <CardDescription>
                        Quick tips to make the most of your dashboard
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                    <p className="text-sm text-muted-foreground">
                        ✅ Your account is set up and ready to go
                    </p>
                    <p className="text-sm text-muted-foreground">
                        📊 Customize your dashboard by adding widgets
                    </p>
                    <p className="text-sm text-muted-foreground">
                        🔔 Enable notifications to stay updated
                    </p>
                </CardContent>
            </Card>
        </div>
    );
}
