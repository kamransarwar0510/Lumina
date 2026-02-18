import React from 'react';
import { BlurView } from 'expo-blur';
import { View, StyleSheet, ViewStyle, Platform } from 'react-native';

interface GlassCardProps {
    children: React.ReactNode;
    style?: ViewStyle;
    intensity?: number;
    tint?: 'light' | 'dark' | 'default';
    borderRadius?: number;
}

export const GlassCard = ({
    children,
    style,
    intensity = 20,
    tint = 'dark',
    borderRadius = 24
}: GlassCardProps) => {
    return (
        <View style={[styles.container, { borderRadius }]}>
            <BlurView
                intensity={intensity}
                tint={tint}
                style={[StyleSheet.absoluteFill, { borderRadius }]}
            />
            <View style={[styles.content, { borderRadius }, style]}>
                {children}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        overflow: 'hidden',
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
    },
    blur: {
        flex: 1,
    },
    content: {
        padding: 16,
    },
});
