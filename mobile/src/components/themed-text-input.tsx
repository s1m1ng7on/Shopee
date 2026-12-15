import { useTheme } from '@/hooks/use-theme';
import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
    StyleSheet,
    TextInput,
    TextInputProps,
    TouchableOpacity,
} from 'react-native';
import Animated, {
    interpolateColor,
    useAnimatedStyle,
    useSharedValue,
    withTiming,
} from 'react-native-reanimated';

interface ThemedTextInputProps extends TextInputProps {
    isPassword?: boolean;
    showPassword?: boolean;
    onToggleShowPassword?: () => void;
}

const ThemedTextInput = ({
    isPassword = false,
    showPassword = false,
    onToggleShowPassword,
    style,
    ...rest
}: ThemedTextInputProps) => {
    const theme = useTheme();

    const [isFocused, setIsFocused] = useState(false);

    const focusProgress = useSharedValue(0);

    const animatedBorderStyle = useAnimatedStyle(() => ({
        borderColor: interpolateColor(
            focusProgress.value,
            [0, 1],
            ['transparent', '#10B981'],
        ),
    }));

    return (
        <Animated.View
            style={[
                styles.container,
                { backgroundColor: theme.backgroundElement },
                animatedBorderStyle,
            ]}
        >
            <TextInput
                style={[styles.input, style, { color: theme.text }]}
                placeholderTextColor="#999"
                secureTextEntry={isPassword && !showPassword}
                autoCapitalize="none"
                onFocus={() => {
                    setIsFocused(true);
                    focusProgress.value = withTiming(1, {
                        duration: 200,
                    });
                }}
                onBlur={() => {
                    setIsFocused(false);
                    focusProgress.value = withTiming(0, {
                        duration: 200,
                    });
                }}
                {...rest}
            />

            {isPassword && (
                <TouchableOpacity
                    onPress={onToggleShowPassword}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                    style={styles.icon}
                >
                    <Ionicons
                        name={showPassword ? 'eye-off' : 'eye'}
                        size={22}
                        color="#666"
                    />
                </TouchableOpacity>
            )}
        </Animated.View>
    );
};

export default ThemedTextInput;

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'transparent',
        borderRadius: 26,
        paddingHorizontal: 16,
        height: 52,
    },
    input: {
        flex: 1,
        fontSize: 16,
    },
    icon: {
        paddingLeft: 8,
    },
});
