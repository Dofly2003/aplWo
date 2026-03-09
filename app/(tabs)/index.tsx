import { View, Text, FlatList, StyleSheet, TouchableOpacity } from "react-native";
import { useEffect, useState } from "react";
import { auth } from "../../firebase/config";
import { getMyWorkOrders } from "../../services/woService";
import { formatDate } from "../../utils/FormatDate";
import { formatCurrency } from "../../utils/formatCurrency";
import { router } from "expo-router";

export default function Dashboard(){

 const [projects,setProjects] = useState([]);

 const loadProjects = async()=>{

  const user = auth.currentUser;

  if(!user) return;

  const data:any = await getMyWorkOrders(user.uid);

  setProjects(data);

 };

 useEffect(()=>{

  loadProjects();

 },[]);


 return(

  <View style={styles.container}>

   {/* HEADER */}

   <Text style={styles.title}>
    Dashboard
   </Text>

   <Text style={styles.subtitle}>
    Pekerjaan yang sedang berjalan
   </Text>


   {/* SUMMARY CARD */}

   <View style={styles.summaryCard}>

    <Text style={styles.summaryTitle}>
     Work Order Aktif
    </Text>

    <Text style={styles.summaryNumber}>
     {projects.length}
    </Text>

   </View>


   {/* LIST PROJECT */}

   <FlatList
    data={projects}
    keyExtractor={(item:any)=>item.id}
    showsVerticalScrollIndicator={false}

    renderItem={({item}:any)=>{

     const start = new Date(item.start_date);
     const end = new Date(item.end_date);
     const today = new Date();

     const total = end.getTime() - start.getTime();
     const progress = today.getTime() - start.getTime();

     const percent = Math.min(
      Math.floor((progress/total)*100),
      100
     );

     return(

      <View style={styles.card}>

       {/* PROJECT NAME */}

       <Text style={styles.projectName}>
        {item.project_name}
       </Text>

       {/* INFO */}

       <Text style={styles.info}>
        💰 Budget: {formatCurrency(item.budget)}
       </Text>

       <Text style={styles.info}>
        📅 Deadline: {formatDate(item.end_date)}
       </Text>


       {/* PROGRESS BAR */}

       <View style={styles.progressBackground}>

        <View
         style={{
          ...styles.progressFill,
          width:`${percent}%`
         }}
        />

       </View>

       <Text style={styles.progressText}>
        Progress {percent}%
       </Text>


       {/* BUTTON LAPORAN */}

       <TouchableOpacity
        style={styles.button}
        onPress={()=>
         router.push({
          pathname:"/laporan/[projectId]",
          params:{ projectId:item.id }
         })
        }
       >

        <Text style={styles.buttonText}>
         Isi Laporan
        </Text>

       </TouchableOpacity>

      </View>

     )

    }}

   />

  </View>

 );

}

const styles = StyleSheet.create({

 container:{
  flex:1,
  padding:20,
  backgroundColor:"#f8fafc"
 },

 title:{
  fontSize:26,
  fontWeight:"bold"
 },

 subtitle:{
  color:"#64748b",
  marginBottom:20
 },

 summaryCard:{
  backgroundColor:"#2563eb",
  padding:20,
  borderRadius:16,
  marginBottom:20
 },

 summaryTitle:{
  color:"white",
  fontSize:16
 },

 summaryNumber:{
  color:"white",
  fontSize:32,
  fontWeight:"bold"
 },

 card:{
  backgroundColor:"white",
  padding:18,
  borderRadius:14,
  marginBottom:15,

  shadowColor:"#000",
  shadowOpacity:0.08,
  shadowRadius:10,
  elevation:3
 },

 projectName:{
  fontSize:18,
  fontWeight:"bold",
  marginBottom:6
 },

 info:{
  color:"#475569",
  marginBottom:3
 },

 progressBackground:{
  height:8,
  backgroundColor:"#e2e8f0",
  borderRadius:10,
  marginTop:10
 },

 progressFill:{
  height:8,
  backgroundColor:"#22c55e",
  borderRadius:10
 },

 progressText:{
  marginTop:5,
  color:"#334155"
 },

 button:{
  marginTop:12,
  backgroundColor:"#16a34a",
  padding:10,
  borderRadius:10,
  alignItems:"center"
 },

 buttonText:{
  color:"white",
  fontWeight:"bold"
 }

});