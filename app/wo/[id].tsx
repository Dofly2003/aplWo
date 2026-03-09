import { useEffect, useState } from "react";
import { View, Text, Button } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase/config";

export default function WorkOrderDetail() {

    const { id }: any = useLocalSearchParams();

    const [project, setProject] = useState<any>(null);

    const loadProject = async () => {

        const ref = doc(db, "work_orders", id);

        const snap = await getDoc(ref);

        if (snap.exists()) {

            setProject(snap.data());

        }

    };

    useEffect(() => {

        loadProject();

    }, []);


    if (!project) {

        return <Text>Loading...</Text>;

    }

    return (

        <View style={{ padding: 20 }}>

            <Text style={{ fontSize: 18, fontWeight: "bold" }}>
                {project.project_name}
            </Text>

            <Text>Lokasi: {project.lokasi}</Text>

            <Text>
                Budget: Rp {project.budget?.toLocaleString()}
            </Text>

            <Button
                title="Isi Laporan"
                onPress={() =>
                    router.push({
                        pathname: "/laporan/[projectId]",
                        params: { projectId: id }
                    })
                }
            />

        </View>

    );

}