import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@/hooks/use-theme';

const CurrentStoreCard = () => {
    const theme = useTheme();

    return (
        <View style={styles.card}>
            <View style={styles.photoWrap}>
                <Image
                    source={{
                        uri: 'https://dbr.bg/media/002/kaufland_malinovadolina1.l.webp',
                    }}
                    style={StyleSheet.absoluteFill}
                    contentFit="cover"
                    transition={200}
                />
                <LinearGradient
                    colors={[
                        'rgba(0,0,0,0.65)',
                        'transparent',
                        'rgba(0,0,0,0.6)',
                    ]}
                    locations={[0, 0.5, 1]}
                    style={StyleSheet.absoluteFill}
                />

                <Text style={styles.selectedStoreLabel}>Selected Store</Text>

                <View style={styles.titleRow}>
                    <View style={styles.logoBox}>
                        <Image
                            source={{
                                uri: 'https://upload.wikimedia.org/wikipedia/commons/6/65/Kaufland_Deutschland.png?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original',
                            }}
                            style={styles.logo}
                            contentFit="contain"
                        />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.chain}>Kaufland</Text>
                        <Text style={styles.name}>Malinova Dolina</Text>
                        {/* <Text style={styles.statusLabel}>{status.label}</Text> */}
                    </View>
                </View>
            </View>

            <View style={styles.info}>
                <View style={styles.infoRow}>
                    <Text style={{ color: 'green' }}>
                        Open
                        {/* {status.isOpen ? 'Open' : 'Closed'} */}
                    </Text>
                    <Text>· Closes at 22:00</Text>
                </View>

                <View style={styles.infoRow}>
                    <Ionicons
                        name="location-outline"
                        size={18}
                        color="#AEAEB2"
                    />
                    <Text style={styles.infoText}>
                        20 Prof. Dr. Ivan Stranski St., Sofia, Bulgaria
                    </Text>
                </View>
            </View>
        </View>
    );
};

export default CurrentStoreCard;

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#2C2C2E',
        borderRadius: 14,
        overflow: 'hidden',
    },
    photoWrap: {
        height: 170,
        justifyContent: 'flex-end',
        padding: 14,
        backgroundColor: '#3A3A3C',
    },
    selectedStoreLabel: {
        position: 'absolute',
        top: 12,
        left: 12,
        color: 'white',
        fontSize: 18,
        fontWeight: '600',
    },
    dot: { width: 8, height: 8, borderRadius: 4 },
    badgeText: { color: 'white', fontSize: 12, fontWeight: '600' },
    titleRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    logoBox: {
        width: 48,
        height: 48,
        borderRadius: 10,
        backgroundColor: 'white',
        padding: 4,
    },
    logo: { flex: 1 },
    chain: { color: 'white', fontSize: 20, fontWeight: '700' },
    name: { color: 'white', fontSize: 15 },
    statusLabel: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    info: { padding: 14, gap: 10 },
    infoRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    infoText: { fontSize: 14, flex: 1 },
});
