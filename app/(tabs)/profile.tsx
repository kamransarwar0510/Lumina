import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GlassCard } from '../../components/ui/GlassCard';
import { LucideSettings, LucideTrophy, LucideFlame, LucideClock, LucideShare2 } from 'lucide-react-native';
import { useRouter } from 'expo-router';

export default function ProfileScreen() {
    const router = useRouter();
    return (
        <View className="flex-1 bg-midnight">
            <SafeAreaView className="flex-1">
                <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                    <View className="px-6 py-8">
                        <View className="flex-row justify-between items-center mb-8">
                            <Text className="text-white text-3xl font-bold">Your Stats</Text>
                            <TouchableOpacity
                                onPress={() => router.push('/settings')}
                                className="w-12 h-12 bg-white/10 rounded-full items-center justify-center border border-white/20"
                            >
                                <LucideSettings color="white" size={24} />
                            </TouchableOpacity>
                        </View>

                        {/* Profile Info */}
                        <View className="items-center mb-12">
                            <View className="w-24 h-24 rounded-full border-4 border-primary-500 p-1 mb-4">
                                <View className="w-full h-full bg-slate-700 rounded-full items-center justify-center">
                                    <Text className="text-white text-3xl font-bold">KS</Text>
                                </View>
                            </View>
                            <Text className="text-white text-2xl font-bold">Kamran Sarwar</Text>
                            <Text className="text-gray-400">Zen Master Level 12</Text>
                        </View>

                        {/* Stats Grid */}
                        <View className="flex-row flex-wrap gap-4 mb-12">
                            <View className="flex-1 min-w-[45%] bg-primary-600/20 p-6 rounded-3xl border border-primary-500/20">
                                <LucideFlame color="#FACC15" size={24} />
                                <Text className="text-white text-3xl font-bold mt-2">12</Text>
                                <Text className="text-gray-400">Day Streak</Text>
                            </View>
                            <View className="flex-1 min-w-[45%] bg-sage-600/20 p-6 rounded-3xl border border-sage-500/20">
                                <LucideClock color="#4ADE80" size={24} />
                                <Text className="text-white text-3xl font-bold mt-2">420</Text>
                                <Text className="text-gray-400">Total Minutes</Text>
                            </View>
                            <View className="flex-1 min-w-[45%] bg-blue-600/20 p-6 rounded-3xl border border-blue-500/20">
                                <LucideTrophy color="#60A5FA" size={24} />
                                <Text className="text-white text-3xl font-bold mt-2">24</Text>
                                <Text className="text-gray-400">Achievements</Text>
                            </View>
                            <View className="flex-1 min-w-[45%] bg-purple-600/20 p-6 rounded-3xl border border-purple-500/20">
                                <LucideShare2 color="#C084FC" size={24} />
                                <Text className="text-white text-3xl font-bold mt-2">8</Text>
                                <Text className="text-gray-400">Sessions Shared</Text>
                            </View>
                        </View>

                        <Text className="text-white text-xl font-bold mb-6">Recent Achievements</Text>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="gap-4">
                            {[1, 2, 3, 4].map((i) => (
                                <View key={i} className="w-32 h-32 bg-white/5 rounded-3xl border border-white/10 items-center justify-center mr-4">
                                    <View className="bg-primary-500/20 p-3 rounded-full mb-2">
                                        <LucideTrophy color="#8B5CF6" size={24} />
                                    </View>
                                    <Text className="text-white text-xs font-medium">Early Bird</Text>
                                </View>
                            ))}
                        </ScrollView>
                    </View>
                </ScrollView>
            </SafeAreaView>
        </View>
    );
}
