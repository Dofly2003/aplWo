import { useEffect, useState } from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import { collection, query, where, getDocs } from "firebase/firestore";
import { auth, db } from "../../firebase/config";
import { router } from "expo-router";

export default function MyWO() {

    const [projects, setProjects] = useState([]);

    const loadProjects = async () => {

        const user = auth.currentUser;

        if (!user) return;

        const q = query(
            collection(db, "work_orders"),
            where("penanggung_jawab_uid", "==", user.uid)
        );

        const snapshot = await getDocs(q);

        const data: any = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        setProjects(data);

    };

    useEffect(() => {

        loadProjects();

    }, []);


    return (

        <View style={{ padding: 20 }}>

            <FlatList
                data={projects}
                keyExtractor={(item: any) => item.id}
                renderItem={({ item }: any) => (

                    <TouchableOpacity
                        style={{
                            padding: 15,
                            borderWidth: 1,
                            marginBottom: 10,
                            borderRadius: 8
                        }}
                        onPress={() =>
                            router.push({
                                pathname: "/wo/[id]",
                                params: { id: item.id }
                            })
                        }
                    >

                        <Text style={{ fontWeight: "bold" }}>
                            {item.project_name}
                        </Text>

                        <Text>
                            Budget: Rp {item.budget?.toLocaleString()}
                        </Text>

                    </TouchableOpacity>

                )}
            />

        </View>

    );
}