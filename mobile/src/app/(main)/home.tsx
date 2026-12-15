import { ThemedText } from '@/components/themed-text';
import ThemedView from '@/components/themed-view';
import { StyleSheet } from 'react-native';

const HomeScreen = () => {
    const getGreeting = (name: string): string => {
        const hour = new Date().getHours();

        if (hour >= 5 && hour < 12) {
            return `Good morning, ${name}!`;
        }

        if (hour >= 12 && hour < 18) {
            return `Good afternoon, ${name}!`;
        }

        return `Good evening, ${name}!`;
    };

    return (
        <ThemedView edges={[]}>
            <ThemedText>{getGreeting('Simeon')}</ThemedText>
            <ThemedText>Ready to kick off your shopping spree?</ThemedText>
        </ThemedView>
    );
};

export default HomeScreen;

const styles = StyleSheet.create({});

// import { StyleSheet, Text, View } from 'react-native';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';

// export default function HomeScreen() {
//     const insets = useSafeAreaInsets();

//     return (
//         <View style={styles.container}>
//             {/* Status bar area + top band */}
//             <View
//                 style={{
//                     height: insets.top + 60,
//                     backgroundColor: '#10B981',
//                     paddingTop: insets.top,
//                     justifyContent: 'center',
//                     paddingHorizontal: 20,
//                 }}
//             >
//                 <Text style={{ color: 'white', fontSize: 20 }}>My Header</Text>
//             </View>

//             {/* Rest of the screen */}
//             <View style={styles.content}>
//                 <Text>Screen content</Text>
//             </View>

//             {/* <StatusBar style="light" /> */}
//         </View>
//     );
// }

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         backgroundColor: '#FFFFFF',
//     },
//     content: {
//         flex: 1,
//         padding: 20,
//     },
// });
