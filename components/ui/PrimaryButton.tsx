import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import * as Haptics from 'expo-haptics';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    withSequence
} from 'react-native-reanimated';

interface PrimaryButtonProps {
    onPress: () => void;
    title: string;
    className?: string;
    variant?: 'primary' | 'secondary' | 'accent';
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const PrimaryButton = ({ onPress, title, variant = 'primary' }: PrimaryButtonProps) => {
    const scale = useSharedValue(1);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
    }));

    const handlePressIn = () => {
        scale.value = withSpring(0.95);
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    };

    const handlePressOut = () => {
        scale.value = withSpring(1);
    };

    const getVariantStyles = () => {
        switch (variant) {
            case 'secondary':
                return 'bg-white/10 border border-white/20';
            case 'accent':
                return 'bg-accent shadow-lg shadow-accent/50';
            default:
                return 'bg-primary-600 shadow-lg shadow-primary-600/30';
        }
    };

    const getTextStyle = () => {
        switch (variant) {
            case 'accent':
                return 'text-midnight font-bold';
            default:
                return 'text-white font-semibold';
        }
    };

    return (
        <AnimatedPressable
            onPressIn={handlePressIn}
            onPressOut={handlePressOut}
            onPress={onPress}
            style={[animatedStyle]}
            className={`py-4 px-8 rounded-2xl items-center justify-center ${getVariantStyles()}`}
        >
            <Text className={`text-lg ${getTextStyle()}`}>{title}</Text>
        </AnimatedPressable>
    );
};
