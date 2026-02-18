import React, { useEffect } from 'react';
import { View, Text, SafeAreaView, TouchableOpacity, Dimensions } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { LucideChevronDown, LucidePlay, LucidePause, LucideSkipBack, LucideSkipForward, LucideHeart } from 'lucide-react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    Easing,
    withSpring
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur';

const { width } = Dimensions.get('window');

export default function SessionPlayer() {
    const { id, title } = useLocalSearchParams();
    const router = useRouter();
    const rotation = useSharedValue(0);
    const scale = useSharedValue(1);

    useEffect(() => {
        rotation.value = withRepeat(
            withTiming(360, { duration: 20000, easing: Easing.linear }),
            -1,
            false
        );
    }, []);

    const animatedCircleStyle = useAnimatedStyle(() => ({
        transform: [{ rotate: `${rotation.value}deg` }],
    }));

    const playButtonStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    return (
        <View className="flex-1 bg-black">
            <LinearGradient colors={['#1E293B', '#0F172A']} className="absolute inset-0" />

            <SafeAreaView className="flex-1">
                <View className="px-6 py-4 flex-row justify-between items-center">
                    <TouchableOpacity onPress={() => router.back()} className="w-10 h-10 items-center justify-center">
                        <LucideChevronDown color="white" size={28} />
                    </TouchableOpacity>
                    <Text className="text-white font-medium text-lg">Now Playing</Text>
                    <TouchableOpacity className="w-10 h-10 items-center justify-center">
                        <LucideHeart color="white" size={24} />
                    </TouchableOpacity>
                </View>

                <View className="flex-1 justify-center items-center">
                    <Animated.View
                        style={[
                            { width: width * 0.75, height: width * 0.75, borderRadius: width * 0.4, borderWidth: 2, borderColor: 'rgba(255,255,255,0.1)' },
                            animatedCircleStyle
                        ]}
                        className="items-center justify-center"
                    >
                        <View className="w-full h-full rounded-full border border-primary-500/20 items-center justify-center">
                            <View className="w-4/5 h-4/5 rounded-full bg-primary-900/30 border border-white/10 items-center justify-center">
                                <Text className="text-white text-6xl font-serif">✨</Text>
                            </View>
                        </View>
                    </Animated.View>

                    <View className="mt-16 items-center px-12">
                        <Text className="text-white text-3xl font-bold text-center mb-2">{title || 'Serenity Flow'}</Text>
                        <Text className="text-gray-400 text-lg">Guided Meditation • 12 min</Text>
                    </View>
                </View>

                <View className="px-8 pb-12">
                    {/* Progress Bar */}
                    <View className="h-1.5 w-full bg-white/10 rounded-full mb-8 overflow-hidden">
                        <View className="h-full w-1/3 bg-primary-500 rounded-full" />
                    </View>

                    <View className="flex-row justify-between items-center mb-12">
                        <Text className="text-gray-500">04:12</Text>
                        <Text className="text-gray-500">12:00</Text>
                    </View>

                    <View className="flex-row justify-around items-center">
                        <TouchableOpacity>
                            <LucideSkipBack color="white" size={32} />
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPressIn={() => (scale.value = withSpring(0.9))}
                            onPressOut={() => (scale.value = withSpring(1))}
                            className="w-20 h-20 bg-primary-500 rounded-full items-center justify-center shadow-2xl shadow-primary-500/50"
                        >
                            <LucidePause color="white" size={36} fill="white" />
                        </TouchableOpacity>

                        <TouchableOpacity>
                            <LucideSkipForward color="white" size={32} />
                        </TouchableOpacity>
                    </View>
                </View>
            </SafeAreaView>
        </View>
    );
}
