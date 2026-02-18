import React, { useState, useRef } from 'react';
import { View, Text, FlatList, Dimensions, Image, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { PrimaryButton } from '../components/ui/PrimaryButton';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    interpolate,
    Extrapolate
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

const SLIDES = [
    {
        id: '1',
        title: 'Find Your Inner Peace',
        description: 'Discover a vast library of guided meditations to help you navigate through life.',
        icon: '✨',
        colors: ['#0F172A', '#1E293B'],
    },
    {
        id: '2',
        title: 'Sleep Better Tonight',
        description: 'Fall asleep faster with our curated sleep stories and calming soundscapes.',
        icon: '🌙',
        colors: ['#1E1B4B', '#312E81'],
    },
    {
        id: '3',
        title: 'Master Your Focus',
        description: 'Techniques designed to help you clear distractions and stay in the zone.',
        icon: '🎯',
        colors: ['#06202A', '#064E3B'],
    },
];

export default function OnboardingScreen() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const scrollX = useSharedValue(0);
    const flatListRef = useRef<FlatList>(null);
    const router = useRouter();

    const handleScroll = (event: any) => {
        scrollX.value = event.nativeEvent.contentOffset.x;
    };

    const handleNext = () => {
        if (currentIndex < SLIDES.length - 1) {
            flatListRef.current?.scrollToIndex({ index: currentIndex + 1 });
            setCurrentIndex(currentIndex + 1);
        } else {
            router.replace('/auth/login');
        }
    };

    const renderItem = ({ item, index }: { item: any, index: number }) => {
        return (
            <View style={{ width }} className="flex-1 justify-center px-8">
                <View className="items-center mb-12">
                    <View className="w-48 h-48 bg-white/10 rounded-full items-center justify-center border border-white/20">
                        <Text style={{ fontSize: 80 }}>{item.icon}</Text>
                    </View>
                </View>
                <Text className="text-white text-4xl font-bold text-center mb-4">
                    {item.title}
                </Text>
                <Text className="text-gray-400 text-lg text-center px-4">
                    {item.description}
                </Text>
            </View>
        );
    };

    return (
        <View className="flex-1 bg-midnight">
            <LinearGradient
                colors={SLIDES[currentIndex].colors as [string, string, ...string[]]}
                className="flex-1"
            >
                <SafeAreaView className="flex-1">
                    <View className="flex-row justify-end px-8 pt-4">
                        <Pressable onPress={() => router.replace('/auth/login')}>
                            <Text className="text-white/60 font-bold">Skip</Text>
                        </Pressable>
                    </View>

                    <FlatList
                        ref={flatListRef}
                        data={SLIDES}
                        renderItem={renderItem}
                        keyExtractor={(item) => item.id}
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                        onScroll={handleScroll}
                        scrollEventThrottle={16}
                        onMomentumScrollEnd={(event) => {
                            setCurrentIndex(Math.round(event.nativeEvent.contentOffset.x / width));
                        }}
                    />

                    <View className="px-8 pb-12">
                        <View className="flex-row justify-center mb-12">
                            {SLIDES.map((_, index) => {
                                const animatedDotStyle = useAnimatedStyle(() => {
                                    const opacity = interpolate(
                                        scrollX.value,
                                        [(index - 1) * width, index * width, (index + 1) * width],
                                        [0.3, 1, 0.3],
                                        Extrapolate.CLAMP
                                    );
                                    const scale = interpolate(
                                        scrollX.value,
                                        [(index - 1) * width, index * width, (index + 1) * width],
                                        [1, 1.5, 1],
                                        Extrapolate.CLAMP
                                    );
                                    return { opacity, transform: [{ scale }] };
                                });

                                return (
                                    <Animated.View
                                        key={index}
                                        style={[{ width: 8, height: 8, borderRadius: 4, backgroundColor: 'white', marginHorizontal: 6 }, animatedDotStyle]}
                                    />
                                );
                            })}
                        </View>

                        <PrimaryButton
                            title={currentIndex === SLIDES.length - 1 ? "Get Started" : "Continue"}
                            onPress={handleNext}
                            variant="accent"
                        />

                        <Pressable
                            onPress={() => router.push('/auth/login')}
                            className="mt-6 items-center"
                        >
                            <Text className="text-gray-400">
                                Already have an account? <Text className="text-primary-400 font-bold">Login</Text>
                            </Text>
                        </Pressable>
                    </View>
                </SafeAreaView>
            </LinearGradient>
        </View>
    );
}
