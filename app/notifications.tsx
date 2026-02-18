import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LucideChevronLeft, LucideCheckCircle2, LucideSparkles, LucideClock } from 'lucide-react-native';
import { GlassCard } from '../components/ui/GlassCard';

export default function NotificationsScreen() {
    const router = useRouter();

    const NOTIFICATIONS = [
        { id: '1', title: 'Daily Reminder', message: 'Time for your morning meditation. Ready to start?', time: '2 mins ago', icon: LucideClock, color: '#3B82F6' },
        { id: '2', title: 'Achievement Unlocked', message: 'You reached a 7-day streak! Keep it up.', time: '1 hour ago', icon: LucideSparkles, color: '#FACC15' },
        { id: '3', title: 'New Story Added', message: "Check out 'The Forest Path' in the sleep library.", time: '5 hours ago', icon: LucideCheckCircle2, color: '#10B981' },
    ];

    return (
        <View className="flex-1 bg-midnight">
            <SafeAreaView className="flex-1">
                <View className="px-6 py-4 flex-row items-center border-b border-white/5">
                    <TouchableOpacity onPress={() => router.back()} className="w-10 h-10 items-center justify-center bg-white/5 rounded-full mr-4">
                        <LucideChevronLeft color="white" size={24} />
                    </TouchableOpacity>
                    <Text className="text-white text-2xl font-bold">Notifications</Text>
                </View>

                <ScrollView className="flex-1 px-6 pt-8" showsVerticalScrollIndicator={false}>
                    <View className="gap-4">
                        {NOTIFICATIONS.map((notif) => (
                            <GlassCard key={notif.id} style={{ padding: 20 }}>
                                <View className="flex-row">
                                    <View style={{ backgroundColor: `${notif.color}20` }} className="w-12 h-12 rounded-2xl items-center justify-center mr-4">
                                        <notif.icon color={notif.color} size={24} />
                                    </View>
                                    <View className="flex-1">
                                        <View className="flex-row justify-between items-center mb-1">
                                            <Text className="text-white font-bold text-lg">{notif.title}</Text>
                                            <Text className="text-gray-500 text-xs">{notif.time}</Text>
                                        </View>
                                        <Text className="text-gray-400 text-base">{notif.message}</Text>
                                    </View>
                                </View>
                            </GlassCard>
                        ))}
                    </View>
                </ScrollView>
            </SafeAreaView>
        </View>
    );
}
