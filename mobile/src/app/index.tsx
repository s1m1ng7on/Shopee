import { useTheme } from '@/hooks/use-theme';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const PRIMARY = '#10B981';

export default function GetStartedScreen() {
    const theme = useTheme();

    return (
        <SafeAreaView
            style={[styles.container, { backgroundColor: theme.background }]}
        >
            <StatusBar style="dark" />

            <View style={styles.content}>
                <Text style={[styles.title, { color: theme.text }]}>
                    Your{'\n'}
                    <Text style={styles.highlight}>SHOPPING</Text>
                    {'\n'}Made EASY
                </Text>
            </View>

            <View style={styles.buttons}>
                <Pressable
                    style={styles.signupButton}
                    onPress={() => router.push('/signup')}
                >
                    <Text style={styles.signupText}>SIGN UP</Text>
                </Pressable>

                <Pressable
                    style={styles.loginButton}
                    onPress={() => router.push('/login')}
                >
                    <Text style={styles.loginText}>LOG IN</Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'space-between',
        paddingHorizontal: 28,
        paddingVertical: 30,
    },

    content: {
        flex: 1,
        justifyContent: 'center',
    },

    title: {
        fontSize: 46,
        fontWeight: '800',
        color: '#111827',
        lineHeight: 56,
        letterSpacing: -1,
    },

    highlight: {
        color: PRIMARY,
    },

    subtitle: {
        marginTop: 22,
        fontSize: 17,
        lineHeight: 28,
        color: '#6B7280',
    },

    buttons: {
        gap: 16,
        marginBottom: 12,
    },

    signupButton: {
        height: 58,
        borderRadius: 999,
        backgroundColor: PRIMARY,
        justifyContent: 'center',
        alignItems: 'center',
    },

    signupText: {
        color: '#fff',
        fontSize: 17,
        fontWeight: '700',
        letterSpacing: 0.5,
    },

    loginButton: {
        height: 58,
        borderRadius: 999,
        borderWidth: 1.5,
        borderColor: '#D1D5DB',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },

    loginText: {
        color: '#111827',
        fontSize: 17,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
});
