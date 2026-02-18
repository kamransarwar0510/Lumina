import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, ImageBackground } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LucideBell, LucideSparkles, LucideCirclePlay, LucideMoon, LucideSun, LucideCloudRain } from 'lucide-react-native';
import { GlassCard } from '../../components/ui/GlassCard';
import { LinearGradient } from 'expo-linear-gradient';

export default function HomeScreen() {
  const router = useRouter();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 18 ? 'Good Afternoon' : 'Good Evening';

  return (
    <View className="flex-1 bg-midnight">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <LinearGradient
          colors={['#1E1B4B', '#0F172A']}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          className="px-6 pt-16 pb-12 rounded-b-[40px]"
        >
          <View className="flex-row justify-between items-center mb-10">
            <View>
              <Text className="text-gray-400 text-lg font-medium">{greeting},</Text>
              <Text className="text-white text-3xl font-bold">Kamran Sarwar</Text>
            </View>
            <TouchableOpacity
              className="w-12 h-12 bg-white/10 rounded-full items-center justify-center border border-white/20"
              onPress={() => router.push('/notifications')}
            >
              <LucideBell color="white" size={24} />
              <View className="absolute top-2 right-2 w-3 h-3 bg-primary-500 rounded-full border-2 border-midnight" />
            </TouchableOpacity>
          </View>

          <GlassCard style={{ padding: 24 }}>
            <View className="flex-row justify-between items-center">
              <View className="flex-1">
                <Text className="text-primary-400 font-bold uppercase tracking-widest text-xs mb-2">Daily Insight</Text>
                <Text className="text-white text-xl font-medium leading-7 mb-4">
                  "Happiness is not something ready made. It comes from your own actions."
                </Text>
                <TouchableOpacity className="bg-primary-500/20 py-2 px-4 rounded-full self-start border border-primary-500/30">
                  <Text className="text-primary-400 font-bold">Share Quote</Text>
                </TouchableOpacity>
              </View>
              <View className="ml-4 w-16 h-16 bg-primary-500/10 rounded-full items-center justify-center">
                <LucideSparkles color="#8B5CF6" size={32} />
              </View>
            </View>
          </GlassCard>
        </LinearGradient>

        <View className="px-6 py-8">
          <View className="flex-row justify-between items-center mb-6">
            <Text className="text-white text-2xl font-bold">Quick Start</Text>
            <TouchableOpacity>
              <Text className="text-primary-400 font-bold">See All</Text>
            </TouchableOpacity>
          </View>

          <View className="flex-row gap-4 mb-10">
            <TouchableOpacity className="flex-1">
              <GlassCard style={{ padding: 16, alignItems: 'center' }}>
                <View className="w-12 h-12 bg-blue-500/20 rounded-full items-center justify-center mb-3">
                  <LucideMoon color="#60A5FA" size={24} />
                </View>
                <Text className="text-white font-bold">Sleep</Text>
              </GlassCard>
            </TouchableOpacity>

            <TouchableOpacity className="flex-1">
              <GlassCard style={{ padding: 16, alignItems: 'center' }}>
                <View className="w-12 h-12 bg-orange-500/20 rounded-full items-center justify-center mb-3">
                  <LucideSun color="#FB923C" size={24} />
                </View>
                <Text className="text-white font-bold">Focus</Text>
              </GlassCard>
            </TouchableOpacity>

            <TouchableOpacity className="flex-1">
              <GlassCard style={{ padding: 16, alignItems: 'center' }}>
                <View className="w-12 h-12 bg-cyan-500/20 rounded-full items-center justify-center mb-3">
                  <LucideCloudRain color="#22D3EE" size={24} />
                </View>
                <Text className="text-white font-bold">Relax</Text>
              </GlassCard>
            </TouchableOpacity>
          </View>

          <Text className="text-white text-2xl font-bold mb-6">Continue Journey</Text>
          <TouchableOpacity
            onPress={() => router.push({ pathname: '/session/[id]', params: { id: 'focus-1', title: 'Deep Focus' } })}
          >
            <LinearGradient
              colors={['#4C1D95', '#1E1B4B']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              className="p-6 rounded-[32px] flex-row items-center border border-white/10"
            >
              <View className="flex-1">
                <Text className="text-white/60 font-bold uppercase text-xs mb-1">Current Session</Text>
                <Text className="text-white text-2xl font-bold mb-2">Morning Gratitude</Text>
                <Text className="text-white/70">8 mins remaining</Text>
              </View>
              <View className="w-14 h-14 bg-white rounded-full items-center justify-center">
                <LucideCirclePlay color="#4C1D95" size={32} />
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
