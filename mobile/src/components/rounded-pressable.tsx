import { useTheme } from '@/hooks/use-theme';
import { Pressable, PressableProps, StyleSheet, Text } from 'react-native';

interface RoundedPressableProps extends PressableProps {
    title?: string;
    children?: React.ReactNode;
}

const RoundedPressable = ({
    title,
    children,
    style,
    ...props
}: RoundedPressableProps) => {
    const theme = useTheme();

    return (
        <Pressable
            {...props}
            style={(state) => [
                styles.pressable,
                typeof style === 'function' ? style(state) : style,
            ]}
        >
            {title ? (
                <Text style={[styles.text, { color: theme.text }]}>
                    {title}
                </Text>
            ) : (
                children
            )}
        </Pressable>
    );
};

export default RoundedPressable;

const styles = StyleSheet.create({
    pressable: {
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: 'transparent',
        borderRadius: 26,
        paddingHorizontal: 16,
        height: 52,
        backgroundColor: '#10B981',
    },

    text: {
        fontSize: 24,
        fontWeight: 'bold',
    },
});
