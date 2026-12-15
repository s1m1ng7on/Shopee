import { signup } from '@/api/auth';
import GoogleLogo from '@/components/google-logo';
import RoundedPressable from '@/components/rounded-pressable';
import { ThemedText } from '@/components/themed-text';
import ThemedTextInput from '@/components/themed-text-input';
import { useTheme } from '@/hooks/use-theme';
import { FontAwesome, Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import { Divider } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';

const SignUpView = () => {
    const theme = useTheme();
    const router = useRouter();

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [message, setMessage] = useState('');

    async function handleSignup() {
        if (password !== confirmPassword) {
            setMessage('Passwords must match.');
            return;
        }

        try {
            await signup({
                firstName,
                lastName,
                email,
                password,
            });

            router.replace('/home');
        } catch (error) {
            console.error('Axios error:', error);

            if (axios.isAxiosError(error)) {
                console.log('Status:', error.response?.status);
                console.log('Response:', error.response?.data);

                setMessage(
                    error.response?.data?.errors
                        ? JSON.stringify(error.response.data.errors)
                        : 'Signup failed.',
                );
            } else {
                setMessage('Could not connect to the server.');
            }
        }
    }

    return (
        <SafeAreaView
            style={[styles.container, { backgroundColor: theme.background }]}
        >
            <Button title="Back" onPress={() => router.back()} />

            {message && <Text style={{ color: 'red' }}>{message}</Text>}

            <View
                style={{
                    gap: 12,
                }}
            >
                <View
                    style={{
                        flexDirection: 'row',
                        width: '100%',
                    }}
                >
                    <View style={{ flex: 1 }}>
                        <ThemedTextInput
                            style={{ width: '100%' }}
                            value={firstName}
                            onChangeText={setFirstName}
                            placeholder="First Name"
                        />
                    </View>

                    <View style={{ flex: 1 }}>
                        <ThemedTextInput
                            style={{ width: '100%' }}
                            value={lastName}
                            onChangeText={setLastName}
                            placeholder="Last Name"
                        />
                    </View>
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
                    onToggleShowPassword={() => setShowPassword(!showPassword)}
                />

                <ThemedTextInput
                    isPassword
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    showPassword={showConfirmPassword}
                    onToggleShowPassword={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                    }
                />

                <View
                    style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 12,
                    }}
                >
                    <View style={{ flex: 1 }}>
                        <Divider />
                    </View>

                    <ThemedText>Or continue with</ThemedText>

                    <View style={{ flex: 1 }}>
                        <Divider />
                    </View>
                </View>

                <View style={styles.socialContainer}>
                    <RoundedPressable
                        style={[
                            styles.socialButton,
                            { backgroundColor: '#ffffff' },
                        ]}
                    >
                        <GoogleLogo />
                    </RoundedPressable>

                    <RoundedPressable
                        style={[
                            styles.socialButton,
                            { backgroundColor: '#1877F2' },
                        ]}
                    >
                        <FontAwesome
                            name="facebook"
                            size={24}
                            color="#ffffff"
                        />
                    </RoundedPressable>

                    <RoundedPressable
                        style={[
                            styles.socialButton,
                            { backgroundColor: '#1d1d1f' },
                        ]}
                    >
                        <Ionicons name="logo-apple" size={26} color="#ffffff" />
                    </RoundedPressable>
                </View>
            </View>

            <RoundedPressable
                title="SIGN UP"
                onPress={handleSignup}
            ></RoundedPressable>
        </SafeAreaView>
    );
};

export default SignUpView;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        justifyContent: 'center',
        rowGap: 20,
    },
    socialContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 16,
    },
    socialButton: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },
});
