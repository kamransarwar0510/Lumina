import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GlassCard } from '../../components/ui/GlassCard';
import { LucideSearch, LucidePlay, LucideClock, LucideSparkles } from 'lucide-react-native';
import { useRouter } from 'expo-router';

const CATEGORIES = ['All', 'Sleep', 'Focus', 'Relax', 'Anxiety', 'Gratitude'];
const SESSIONS = [
  { id: '1', title: 'Mountain Silence', category: 'Relax', duration: '12 min', intensity: 'Beginner' },
  { id: '2', title: 'Ocean Breath', category: 'Sleep', duration: '20 min', intensity: 'Intermediate' },
  { id: '3', title: 'Deep Focus', category: 'Focus', duration: '15 min', intensity: 'All levels' },
  { id: '4', title: 'Gentle Awakening', category: 'Gratitude', duration: '10 min', intensity: 'Beginner' },
];

export default function ExploreScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-midnight">
      <SafeAreaView className="flex-1">
        <View className="px-6 py-8 flex-1">
          <Text className="text-white text-3xl font-bold mb-8">Library</Text>

          <View className="flex-row items-center bg-white/10 rounded-2xl px-4 py-3 border border-white/20 mb-8">
            <LucideSearch color="#94A3B8" size={20} />
            <TextInput
              placeholder="Searching for something?"
              placeholderTextColor="#64748B"
              className="flex-1 ml-3 text-white"
            />
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="h-14 mb-8"
            contentContainerStyle={{ paddingBottom: 4 }}
          >
            <View className="flex-row gap-4 items-center">
              {CATEGORIES.map((cat, i) => (
                <TouchableOpacity
                  key={cat}
                  className={`px-6 h-10 items-center justify-center rounded-full border ${i === 0 ? 'bg-primary-500 border-primary-500' : 'bg-white/5 border-white/10'}`}
                >
                  <Text className={`font-medium ${i === 0 ? 'text-white' : 'text-gray-400'}`}>{cat}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
            <View className="gap-6">
              <View className="flex-row items-center gap-2 mb-2">
                <LucideSparkles color="#FACC15" size={20} />
                <Text className="text-white text-xl font-bold">Recommended for You</Text>
              </View>

              {SESSIONS.map((session) => (
                <TouchableOpacity
                  key={session.id}
                  onPress={() => router.push({ pathname: '/session/[id]', params: { id: session.id, title: session.title } })}
                >
                  <GlassCard style={{ padding: 16 }}>
                    <View className="flex-row">
                      <View className="w-24 h-24 bg-primary-900/40 rounded-2xl items-center justify-center border border-white/10">
                        <LucidePlay color="white" size={32} />
                      </View>
                      <View className="flex-1 ml-4 justify-center">
                        <Text className="text-white text-lg font-bold mb-1">{session.title}</Text>
                        <View className="flex-row items-center gap-4">
                          <View className="flex-row items-center gap-1">
                            <LucideClock color="#94A3B8" size={14} />
                            <Text className="text-gray-400 text-sm">{session.duration}</Text>
                          </View>
                          <Text className="text-primary-400 text-xs font-medium uppercase tracking-wider">{session.intensity}</Text>
                        </View>
                      </View>
                    </View>
                  </GlassCard>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>
      </SafeAreaView>
    </View>
  );
}
