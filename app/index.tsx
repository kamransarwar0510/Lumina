import { Redirect } from 'expo-router';

export default function RootIndex() {
    const hasSeenOnboarding = false;

    if (!hasSeenOnboarding) {
        return <Redirect href="/onboarding" />;
    }

    return <Redirect href="/(tabs)" />;
}
