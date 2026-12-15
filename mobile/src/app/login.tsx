import { login } from '@/api/auth';
import RoundedPressable from '@/components/rounded-pressable';
import { ThemedText } from '@/components/themed-text';
import ThemedTextInput from '@/components/themed-text-input';
import { useTheme } from '@/hooks/use-theme';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Button, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen() {
    const theme = useTheme();
    const router = useRouter();

    const [message, setMessage] = useState('');

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    async function handleLogin() {
        try {
            await login({
                email,
                password,
            });

            router.replace('/home');
        } catch (error) {
            setMessage('Login not successful.');
        }
    }

    return (
        <SafeAreaView
            style={[
                styles.container,
                {
                    backgroundColor: theme.background,
                },
            ]}
        >
            <Button title="Back" onPress={() => router.back()} />

            <Text
                style={[
                    styles.logInText,
                    {
                        color: theme.text,
                    },
                ]}
            >
                LOG IN
            </Text>

            <ThemedText>{message}</ThemedText>

            <View style={styles.signUpView}>
                <Text style={{ color: theme.text }}>
                    Don't have an account?{' '}
                </Text>

                <Pressable onPress={() => router.replace('/signup')}>
                    <Text
                        style={{
                            color: '#007AFF',
                            fontWeight: '600',
                        }}
                    >
                        Sign Up
                    </Text>
                </Pressable>
            </View>

            <ThemedTextInput
                value={email}
                onChangeText={setEmail}
                placeholder="Email"
                keyboardType="email-address"
            />

            <ThemedTextInput
                isPassword
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                showPassword={showPassword}
                onToggleShowPassword={() => setShowPassword((prev) => !prev)}
            />

            <RoundedPressable
                onPress={handleLogin}
                title="LOG IN"
            ></RoundedPressable>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        rowGap: 12,
    },
    logInText: {
        fontSize: 32,
        fontWeight: 'bold',
    },
    signUpView: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    logInButtonText: {
        fontSize: 24,
        fontWeight: 'bold',
    },
});
