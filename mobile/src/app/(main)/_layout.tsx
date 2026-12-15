import StoreHeader from '@/components/store/store-header';
import { Stack } from 'expo-router';
import { StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const MainLayout = () => {
    return (
        <SafeAreaView
            edges={['right', 'bottom', 'left']}
            style={{ backgroundColor: 'black', flex: 1 }}
        >
            <Stack screenOptions={{ header: () => <StoreHeader /> }} />
        </SafeAreaView>
    );
};

export default MainLayout;

const styles = StyleSheet.create({});
