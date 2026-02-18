import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LucideChevronLeft, LucideUser, LucideBell, LucideShield, LucideCircleHelp, LucideLogOut, LucideChevronRight } from 'lucide-react-native';
import { GlassCard } from '../components/ui/GlassCard';

export default function SettingsScreen() {
    const router = useRouter();

    const SettingItem = ({ icon: Icon, title, value, type = 'link' }: any) => (
        <TouchableOpacity className="flex-row items-center justify-between py-4 border-b border-white/5">
            <View className="flex-row items-center">
                <View className="w-10 h-10 bg-white/5 rounded-xl items-center justify-center mr-4">
                    <Icon color="#94A3B8" size={20} />
                </View>
                <Text className="text-white text-lg font-medium">{title}</Text>
            </View>
            {type === 'link' ? (
                <LucideChevronRight color="#64748B" size={20} />
            ) : (
                <Switch
                    trackColor={{ false: '#334155', true: '#8B5CF6' }}
                    thumbColor={value ? '#FFFFFF' : '#94A3B8'}
                />
            )}
        </TouchableOpacity>
    );

    return (
        <View className="flex-1 bg-midnight">
            <SafeAreaView className="flex-1">
                <View className="px-6 py-4 flex-row items-center border-b border-white/5">
                    <TouchableOpacity onPress={() => router.back()} className="w-10 h-10 items-center justify-center bg-white/5 rounded-full mr-4">
                        <LucideChevronLeft color="white" size={24} />
                    </TouchableOpacity>
                    <Text className="text-white text-2xl font-bold">Settings</Text>
                </View>

                <ScrollView className="flex-1 px-6 pt-8" showsVerticalScrollIndicator={false}>
                    <Text className="text-gray-500 font-bold uppercase tracking-widest text-xs mb-4">Account</Text>
                    <GlassCard style={{ paddingHorizontal: 20, paddingVertical: 0, marginBottom: 32 }}>
                        <SettingItem icon={LucideUser} title="Edit Profile" />
                        <SettingItem icon={LucideBell} title="Notifications" type="switch" value={true} />
                        <SettingItem icon={LucideShield} title="Privacy & Security" />
                    </GlassCard>

                    <Text className="text-gray-500 font-bold uppercase tracking-widest text-xs mb-4">Support</Text>
                    <GlassCard style={{ paddingHorizontal: 20, paddingVertical: 0, marginBottom: 32 }}>
                        <SettingItem icon={LucideCircleHelp} title="Help Center" />
                        <SettingItem icon={LucideLogOut} title="Terms of Service" />
                    </GlassCard>

                    <TouchableOpacity
                        className="flex-row items-center justify-center py-4 bg-red-500/10 rounded-2xl border border-red-500/20 mb-12"
                        onPress={() => router.replace('/onboarding')}
                    >
                        <LucideLogOut color="#EF4444" size={20} className="mr-2" />
                        <Text className="text-red-500 font-bold text-lg">Sign Out</Text>
                    </TouchableOpacity>
                </ScrollView>
            </SafeAreaView>
        </View>
    );
}
