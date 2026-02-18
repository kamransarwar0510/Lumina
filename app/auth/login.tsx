import React from 'react';
import { View, Text, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { PrimaryButton } from '../../components/ui/PrimaryButton';
import { GlassCard } from '../../components/ui/GlassCard';
import { LucideMail, LucideLock, LucideArrowLeft } from 'lucide-react-native';

export default function LoginScreen() {
    const router = useRouter();

    return (
        <LinearGradient colors={['#0F172A', '#1E293B']} className="flex-1">
            <SafeAreaView className="flex-1">
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    className="flex-1 px-8 justify-center"
                >
                    <TouchableOpacity
                        onPress={() => router.back()}
                        className="mb-8 w-12 h-12 rounded-full bg-white/10 items-center justify-center border border-white/20"
                    >
                        <LucideArrowLeft color="white" size={24} />
                    </TouchableOpacity>

                    <Text className="text-white text-4xl font-bold mb-2">Welcome Back</Text>
                    <Text className="text-gray-400 text-lg mb-12">Sign in to continue your journey</Text>

                    <GlassCard style={{ padding: 24 }}>
                        <View className="gap-6">
                            <View className="flex-row items-center bg-white/5 rounded-2xl px-4 py-4 border border-white/10">
                                <LucideMail color="#94A3B8" size={20} />
                                <TextInput
                                    placeholder="Email Address"
                                    placeholderTextColor="#64748B"
                                    className="flex-1 ml-3 text-white text-lg"
                                    autoCapitalize="none"
                                />
                            </View>

                            <View className="flex-row items-center bg-white/5 rounded-2xl px-4 py-4 border border-white/10">
                                <LucideLock color="#94A3B8" size={20} />
                                <TextInput
                                    placeholder="Password"
                                    placeholderTextColor="#64748B"
                                    className="flex-1 ml-3 text-white text-lg"
                                    secureTextEntry
                                />
                            </View>

                            <TouchableOpacity className="items-end">
                                <Text className="text-primary-400 font-medium">Forgot Password?</Text>
                            </TouchableOpacity>

                            <PrimaryButton
                                title="Sign In"
                                onPress={() => router.replace('/(tabs)')}
                                variant="primary"
                            />
                        </View>
                    </GlassCard>

                    <View className="flex-row justify-center mt-12 gap-2">
                        <Text className="text-gray-400">Don't have an account?</Text>
                        <TouchableOpacity onPress={() => router.replace('/onboarding')}>
                            <Text className="text-primary-400 font-bold">Sign Up</Text>
                        </TouchableOpacity>
                    </View>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </LinearGradient>
    );
}
