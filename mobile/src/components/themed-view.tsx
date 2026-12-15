import { type ViewProps } from 'react-native';

import { ThemeColor } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import { Edges, SafeAreaView } from 'react-native-safe-area-context';

export type ThemedViewProps = ViewProps & {
    lightColor?: string;
    darkColor?: string;
    type?: ThemeColor;
    edges?: Edges;
};

export default function ThemedView({
    style,
    lightColor,
    darkColor,
    type,
    edges = ['top', 'right', 'bottom', 'left'],
    children,
    ...otherProps
}: ThemedViewProps) {
    const theme = useTheme();

    return (
        <SafeAreaView
            style={[{ backgroundColor: theme.background, flex: 1 }, style]}
            edges={edges}
            {...otherProps}
        >
            {children}
        </SafeAreaView>
    );
}
