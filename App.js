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

const Exercise3a = () => {
    return (
        <View style={{flexDirection: 'row'}}>
            <View style={styles.greenBox}>
                <Text style={[styles.boxText, styles.title, {backgroundColor: 'powderblue'}]}>Child One</Text>
            </View>

            <View style={styles.greenBox}>
                <Text style={[styles.boxText, {backgroundColor: 'skyblue'}]}>Child Two</Text>
            </View>

            <View style={styles.greenBox}>
                <Text style={[styles.boxText, {backgroundColor: 'steelblue'}]}>Child Three</Text>
            </View>
        </View>
    );
};

const Exercise3b = () => {
    return (
        <View style={styles.parent}>
            <Text style={[styles.child, {backgroundColor: 'powderblue'}]}>Child One</Text>
            <Text style={[styles.child, {backgroundColor: 'skyblue'}]}>Child Two</Text>
            <Text style={[styles.child, {backgroundColor: 'steelblue'}]}>Child Three</Text>
        </View>
    );
};

const Exercise3c = () => {
    return (
        <View style={styles.parent}>
            <View style={{ width: 120 }}>
                <Text style={[styles.child, {backgroundColor: 'powderblue'}]}>Child One</Text>
            </View>
            <Text style={[styles.child, {backgroundColor: 'skyblue'}]}>Child Two</Text>
            <Text style={[styles.child, {backgroundColor: 'steelblue'}]}>Child Three</Text>
        </View>
    );
};

const Exercise3d = () => {
    return (
        <View style={[styles.parent, { flexDirection: "row" }]}>
            <Text style={[styles.child, { flex: 1, backgroundColor: "powderblue" }]}>Child One</Text>
            <Text style={[styles.child, { flex: 2, backgroundColor: "skyblue" }]}>Child Two</Text>
            <Text style={[styles.child, { flex: 3, backgroundColor: "steelblue" }]}>Child Three</Text>
        </View>
    );
};

const Exercise4 = () => {
    return (
        <View style={styles.parent}>
            <View style={[styles.child, { backgroundColor: "skyblue" }]}>
                <Text>Square 1</Text>
            </View>
            <View style={[styles.child, { backgroundColor: "lightgreen" }]}>
                <Text>Square 2</Text>
            </View>
            <View style={[styles.child, { backgroundColor: "lightcoral" }]}>
                <Text>Square 3</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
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
    parent: {
        flex: 1,
        backgroundColor: "whitesmoke",
        marginTop: 30,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
    },
    child: {
        width: 80,
        height: 80,
        margin: 10,
        borderWidth: 2,
        borderColor: "black",
        justifyContent: "center",
        alignItems: "center",
    },
});

export default Exercise3c;
