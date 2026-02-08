import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';

const dummyData = {
    lost: [
        { id: '1', title: 'Lost Blue Bottle', desc: 'Left in library', date: '2h ago', user: 'Rohit' },
        { id: '2', title: 'Found Calculator', desc: 'Casio fx-991ES', date: '5h ago', user: 'Admin' },
    ],
    buy: [
        { id: '1', title: 'Engineering Books', price: '₹500', desc: '1st Year Set', user: 'Amit' },
        { id: '2', title: 'Cooler for Sale', price: '₹2000', desc: 'Good condition', user: 'Rahul' },
    ],
    discuss: [
        { id: '1', title: 'Exam Schedule?', desc: 'When are mid-sems starting?', replies: 12 },
        { id: '2', title: 'Hackathon Team', desc: 'Need 1 frontend dev', replies: 5 },
    ],
    skills: [
        { id: '1', title: 'Flutter Dev', user: 'Sneha', desc: 'Available for projects' },
        { id: '2', title: 'Graphic Designer', user: 'Raj', desc: 'Logo & UI Design' },
    ]
};

export default function CommunitySection() {
    const { id } = useLocalSearchParams();
    const sectionData = dummyData[id as keyof typeof dummyData] || [];
    const titles = { lost: 'Lost & Found', buy: 'Buy & Sell', discuss: 'Discussions', skills: 'Skill Showcase' };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>{titles[id as keyof typeof titles] || 'Community'}</Text>
            </View>

            <FlatList
                data={sectionData}
                keyExtractor={(item) => item.id}
                renderItem={({ item }: { item: any }) => (
                    <View style={styles.card}>
                        <View style={styles.cardHeader}>
                            <Text style={styles.cardTitle}>{item.title}</Text>
                            {item.price && <Text style={styles.price}>{item.price}</Text>}
                        </View>
                        <Text style={styles.cardDesc}>{item.desc}</Text>
                        <View style={styles.cardFooter}>
                            <Text style={styles.user}>{item.user || `${item.replies} replies`}</Text>
                            {/* @ts-ignore */}
                            {item.date && <Text style={styles.date}>{item.date}</Text>}
                        </View>
                    </View>
                )}
                ListEmptyComponent={<Text style={styles.empty}>No posts yet</Text>}
            />

            <TouchableOpacity style={styles.fab} onPress={() => alert('Feature coming soon!')}>
                <Text style={styles.fabIcon}>+</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
    },
    header: {
        padding: 20,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
    },
    card: {
        backgroundColor: '#fff',
        padding: 15,
        marginHorizontal: 15,
        marginTop: 15,
        borderRadius: 12,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 5,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
    },
    price: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#10B981',
    },
    cardDesc: {
        fontSize: 14,
        color: '#666',
        marginBottom: 10,
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    user: {
        fontSize: 12,
        color: '#999',
        fontWeight: '500',
    },
    date: {
        fontSize: 12,
        color: '#ccc',
    },
    empty: {
        textAlign: 'center',
        marginTop: 50,
        color: '#999',
    },
    fab: {
        position: 'absolute',
        bottom: 30,
        right: 30,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#EF4444',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 5,
    },
    fabIcon: {
        fontSize: 30,
        color: '#fff',
        marginTop: -2,
    },
});
