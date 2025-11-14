import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const Exercise1 = () => {
    return (
        <View style={{ marginTop: 30 }}>
            <Text style={{ fontSize: 24 }}>RP Values</Text>
            <Text style={{ color: 'green' }}>Excellence</Text>
            <Text style={{ backgroundColor: 'yellow' }}>Customer-Centric</Text>
            <Text style={{ fontStyle: 'italic' }}>Integrity</Text>
            <Text style={{ textAlign: 'center' }}>Teamwork</Text>
            <Text style={{ backgroundColor: 'black', color: 'white' }}>Enterprising</Text>
        </View>
    );
};

const Exercise2 = () => {
    return (
        <View style={{ marginTop: 30 }}>
            <View style={styles.greenBox}>
                <Text style={[styles.boxText, styles.title]}>Who We Are</Text>
            </View>

            <View style={styles.greenBox}>
                <Text style={styles.boxText}>Our People</Text>
            </View>

            <View style={styles.greenBox}>
                <Text style={styles.boxText}>Our Campus</Text>
            </View>
        </View>
    );
};

// 3A: children laid out horizontally
const Exercise3a = () => {
    return (
        <View style={[styles.parent, { flexDirection: 'row', marginTop: 30 }]}>
            <Text style={[styles.child, { backgroundColor: 'powderblue' }]}>Child One</Text>
            <Text style={[styles.child, { backgroundColor: 'skyblue' }]}>Child Two</Text>
            <Text style={[styles.child, { backgroundColor: 'steelblue' }]}>Child Three</Text>
        </View>
    );
};

// 3B: each child takes equal space
const Exercise3b = () => {
    return (
        <View style={[styles.parent, { flex: 1, flexDirection: 'column', marginTop: 30 }]}>
            <Text style={[styles.child, { flex: 1, backgroundColor: 'powderblue' }]}>Child One</Text>
            <Text style={[styles.child, { flex: 1, backgroundColor: 'skyblue' }]}>Child Two</Text>
            <Text style={[styles.child, { flex: 1, backgroundColor: 'steelblue' }]}>Child Three</Text>
        </View>
    );
};

// 3C: Child One maxWidth 90, Child Three maxHeight 120
const Exercise3c = () => {
    return (
        <View style={[styles.parent, { flex: 1, flexDirection: 'column', marginTop: 30 }]}>
            <Text style={[styles.child, { flex: 1, maxWidth: 90, backgroundColor: 'powderblue' },]}>Child One</Text>
            <Text style={[styles.child, { flex: 1, backgroundColor: 'skyblue' },]}>Child Two</Text>
            <Text style={[styles.child, { flex: 1, maxHeight: 120, backgroundColor: 'steelblue' },]}>Child Three</Text>
        </View>
    );
};

// 3D: flex ratios 1 : 2 : 3 horizontally
const Exercise3d = () => {
    return (
        <View style={[styles.parent, { flexDirection: 'row', marginTop: 30 }]}>
            <Text style={[styles.child, { flex: 1, backgroundColor: 'powderblue' },]}>Child One</Text>
            <Text style={[styles.child, { flex: 2, backgroundColor: 'skyblue' },]}>Child Two</Text>
            <Text style={[styles.child, { flex: 3, backgroundColor: 'steelblue' },]}>Child Three</Text>
        </View>
    );
};

// 4: three 80x80 squares, centred both ways
const Exercise4 = () => {
    return (
        <View style={styles.parent4}>
            <View style={[styles.child4, { backgroundColor: 'skyblue' }]}>
                <Text>Square 1</Text>
            </View>
            <View style={[styles.child4, { backgroundColor: 'lightgreen' }]}>
                <Text>Square 2</Text>
            </View>
            <View style={[styles.child4, { backgroundColor: 'lightcoral' }]}>
                <Text>Square 3</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    // Exercise 2
    greenBox: {
        width: 100,
        height: 100,
        marginTop: 30,
        backgroundColor: 'green',
        borderColor: 'black',
        borderWidth: 1,
    },
    boxText: {
        textAlign: 'center',
        color: 'white',
    },
    title: {
        fontWeight: 'bold',
    },

    // Exercise 3
    parent: {
        backgroundColor: '#F5fcff',
        borderColor: '#0099AA',
        borderWidth: 5,
    },
    child: {
        borderWidth: 2,
        textAlign: 'center',
        fontSize: 24,
    },

    // Exercise 4
    parent4: {
        flex: 1,
        backgroundColor: 'whitesmoke',
        marginTop: 30,
        flexDirection: "row",
        justifyContent: 'center',
        alignItems: 'center',
    },
    child4: {
        width: 80,
        height: 80,
        margin: 10,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default Exercise4;
