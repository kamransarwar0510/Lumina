import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GlassCard } from '../../components/ui/GlassCard';
import { LucidePenLine, LucideCalendar, LucideChevronRight } from 'lucide-react-native';

const ENTRIES = [
    { id: '1', date: 'Today, 8:30 AM', title: 'Morning Reflection', text: 'I felt very calm after the mountain session today...', mood: 'Peaceful' },
    { id: '2', date: 'Yesterday, 9:20 PM', title: 'Night Thoughts', text: 'Struggling with focus this evening, but the breathing help...', mood: 'Tired' },
    { id: '3', date: 'Feb 15, 2026', title: 'Breakthrough', text: 'Finally managed to sit through a 20-minute session!', mood: 'Proud' },
];

export default function JournalScreen() {
    return (
        <View className="flex-1 bg-midnight">
            <SafeAreaView className="flex-1">
                <View className="px-6 py-8">
                    <View className="flex-row justify-between items-center mb-8">
                        <Text className="text-white text-3xl font-bold">Mindful Journal</Text>
                        <TouchableOpacity className="bg-primary-500 p-3 rounded-full">
                            <LucidePenLine color="white" size={24} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}>
                        <View className="gap-6">
                            {ENTRIES.map((entry) => (
                                <GlassCard key={entry.id} style={{ padding: 20 }}>
                                    <View className="flex-row justify-between items-center mb-4">
                                        <View className="flex-row items-center">
                                            <LucideCalendar color="#94A3B8" size={16} />
                                            <Text className="text-gray-400 ml-2 text-sm">{entry.date}</Text>
                                        </View>
                                        <View className="bg-white/10 px-3 py-1 rounded-full">
                                            <Text className="text-primary-400 text-xs font-medium">{entry.mood}</Text>
                                        </View>
                                    </View>
                                    <Text className="text-white text-xl font-bold mb-2">{entry.title}</Text>
                                    <Text className="text-gray-400 text-base leading-6 mb-4" numberOfLines={2}>
                                        {entry.text}
                                    </Text>
                                    <TouchableOpacity className="flex-row items-center">
                                        <Text className="text-primary-500 font-bold">Read More</Text>
                                        <LucideChevronRight color="#8B5CF6" size={16} />
                                    </TouchableOpacity>
                                </GlassCard>
                            ))}
                        </View>
                    </ScrollView>
                </View>
            </SafeAreaView>
        </View>
    );
}
