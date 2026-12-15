import { Pressable, StyleSheet, View } from 'react-native';
import { ThemedText } from './themed-text';

const Checkbox = ({ value, title }: { value: string; title: string }) => {
    return (
        <View
            style={{
                justifyContent: 'flex-start',
                alignItems: 'center',
                flexDirection: 'row',
                width: 150,
                marginTop: 5,
                marginHorizontal: 5,
            }}
        >
            <Pressable></Pressable>

            <ThemedText>{title}</ThemedText>
        </View>
    );
};

export default Checkbox;

const styles = StyleSheet.create({});
