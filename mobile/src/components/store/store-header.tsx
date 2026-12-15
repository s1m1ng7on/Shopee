import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import CurrentStoreCard from './current-store-card';

const StoreHeader = () => {
    const insets = useSafeAreaInsets();

    const [isStoreModalOpen, setIsStoreModalOpen] = useState(false);

    return (
        <>
            <View
                style={{
                    backgroundColor: '#2C2C2E',
                    paddingTop: insets.top + 12,
                    paddingBottom: 12,
                    paddingHorizontal: 20,
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 8,
                }}
            >
                <Ionicons name="location-outline" size={22} color="#ffffff" />
                <View>
                    <Text
                        style={{
                            color: 'white',
                            fontSize: 18,
                            textDecorationLine: 'underline',
                        }}
                        onPress={() => setIsStoreModalOpen(true)}
                    >
                        <Text style={{ fontWeight: 600 }}>Kaufland</Text>{' '}
                        Malinova Dolina
                    </Text>
                    <Text style={{ color: '#AEAEB2' }}>
                        20 Prof. Dr. Ivan Stranski St., Sofia, Bulgaria
                    </Text>
                </View>
            </View>
            <Modal
                animationType="fade"
                transparent={true}
                visible={isStoreModalOpen}
                onRequestClose={() => setIsStoreModalOpen(false)}
            >
                <Pressable
                    style={styles.backdrop}
                    onPress={() => setIsStoreModalOpen(false)}
                >
                    <Pressable style={styles.modalContent} onPress={() => {}}>
                        <CurrentStoreCard />
                        {/* <Text style={styles.modalTitle}>Select Store</Text>
                        <Text style={styles.modalText}>
                            Kaufland Malinova Dolina
                        </Text>

                        <Pressable
                            style={styles.closeButton}
                            onPress={() => setIsStoreModalOpen(false)}
                        >
                            <Text style={styles.closeButtonText}>Close</Text>
                        </Pressable> */}
                    </Pressable>
                </Pressable>
            </Modal>
        </>
    );
};

export default StoreHeader;

const styles = StyleSheet.create({
    backdrop: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    modalContent: {
        width: '100%',
        backgroundColor: '#2C2C2E',
        borderRadius: 12,
        gap: 12,
    },
    modalTitle: {
        color: 'white',
        fontSize: 18,
        fontWeight: '600',
    },
    modalText: {
        color: '#AEAEB2',
        fontSize: 15,
    },
    closeButton: {
        alignSelf: 'flex-end',
        backgroundColor: '#3A3A3C',
        paddingVertical: 8,
        paddingHorizontal: 16,
        borderRadius: 8,
    },
    closeButtonText: {
        color: 'white',
        fontWeight: '600',
    },
});
