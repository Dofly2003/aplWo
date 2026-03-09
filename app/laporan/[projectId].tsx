import { useState } from "react";
import {
 View,
 Text,
 TextInput,
 StyleSheet,
 ScrollView,
 TouchableOpacity,
 Image
} from "react-native";

import { useLocalSearchParams } from "expo-router";

import { db, auth } from "../../firebase/config";

import { collection, addDoc } from "firebase/firestore";

import * as ImagePicker from "expo-image-picker";
import * as Location from "expo-location";

export default function LaporanForm() {

 const { projectId } = useLocalSearchParams();

 const [materials,setMaterials] = useState([
  { nama:"", qty:"", harga:"" }
 ]);

 const [konsumsi,setKonsumsi] = useState("");
 const [catatan,setCatatan] = useState("");

 const [receiptPhoto,setReceiptPhoto] = useState<string|null>(null);
 const [progressPhoto,setProgressPhoto] = useState<string|null>(null);

 const [location,setLocation] = useState<any>(null);
 const [address,setAddress] = useState("");



 /* TAMBAH MATERIAL */

 const addMaterial = ()=>{

  setMaterials([
   ...materials,
   { nama:"", qty:"", harga:"" }
  ]);

 };



 /* UPDATE MATERIAL */

 const updateMaterial = (
  index:number,
  field:"nama"|"qty"|"harga",
  value:string
 )=>{

  const newData=[...materials];

  newData[index][field]=value;

  setMaterials(newData);

 };



 /* TOTAL MATERIAL */

 const totalMaterial = materials.reduce((total,item)=>{

  return total + (Number(item.qty)*Number(item.harga)||0);

 },0);



 /* KAMERA */

 const takePhoto = async(type:"receipt"|"progress")=>{

  const permission = await ImagePicker.requestCameraPermissionsAsync();

  if(!permission.granted){
   alert("Camera permission diperlukan");
   return;
  }

  const result = await ImagePicker.launchCameraAsync({
   mediaTypes:ImagePicker.MediaTypeOptions.Images,
   quality:0.7
  });

  if(!result.canceled){

   const uri=result.assets[0].uri;

   if(type==="receipt"){
    setReceiptPhoto(uri);
   }else{
    setProgressPhoto(uri);
   }

  }

 };



 /* AMBIL LOKASI */

 const getLocation = async()=>{

  const {status}=await Location.requestForegroundPermissionsAsync();

  if(status!=="granted"){
   alert("Permission lokasi diperlukan");
   return;
  }

  const loc = await Location.getCurrentPositionAsync({
   accuracy:Location.Accuracy.High
  });

  setLocation(loc.coords);

  const reverse = await Location.reverseGeocodeAsync({
   latitude:loc.coords.latitude,
   longitude:loc.coords.longitude
  });

  if(reverse.length>0){

   const place = reverse[0];

   setAddress(
    `${place.street||""} ${place.city||""} ${place.region||""}`
   );

  }

 };



 /* SUBMIT */

 const handleSubmit = async()=>{

  try{

   const user = auth.currentUser;

   await addDoc(
    collection(db,"work_orders",String(projectId),"laporan"),
    {

     materials,

     konsumsi:Number(konsumsi),

     total_material:totalMaterial,

     total_pengeluaran:
      totalMaterial + Number(konsumsi||0),

     receipt_photo:receiptPhoto,

     progress_photo:progressPhoto,

     latitude:location?.latitude||null,
     longitude:location?.longitude||null,
     alamat:address,

     catatan,

     created_by_uid:user?.uid,

     created_at:new Date()

    }
   );

   alert("Laporan berhasil dikirim");

  }catch(error:any){

   alert(error.message);

  }

 };



 return(

  <ScrollView style={styles.container}>

   <Text style={styles.title}>
    Laporan Lapangan
   </Text>



   {/* MATERIAL */}

   {materials.map((item,index)=>(

    <View key={index} style={styles.materialBox}>

     <Text style={styles.label}>
      Nama Material
     </Text>

     <TextInput
      style={styles.input}
      value={item.nama}
      onChangeText={(text)=>
       updateMaterial(index,"nama",text)
      }
     />



     <Text style={styles.label}>
      Qty
     </Text>

     <TextInput
      style={styles.input}
      keyboardType="numeric"
      value={item.qty}
      onChangeText={(text)=>
       updateMaterial(index,"qty",text)
      }
     />



     <Text style={styles.label}>
      Harga
     </Text>

     <TextInput
      style={styles.input}
      keyboardType="numeric"
      value={item.harga}
      onChangeText={(text)=>
       updateMaterial(index,"harga",text)
      }
     />

    </View>

   ))}



   <TouchableOpacity
    style={styles.addButton}
    onPress={addMaterial}
   >

    <Text style={styles.addText}>
     + Tambah Material
    </Text>

   </TouchableOpacity>



   <Text style={styles.total}>
    Total Material: Rp {totalMaterial.toLocaleString()}
   </Text>



   {/* KONSUMSI */}

   <Text style={styles.label}>
    Konsumsi
   </Text>

   <TextInput
    style={styles.input}
    keyboardType="numeric"
    value={konsumsi}
    onChangeText={setKonsumsi}
   />



   {/* FOTO PROGRESS */}

   <TouchableOpacity
    style={styles.cameraButton}
    onPress={()=>takePhoto("progress")}
   >

    <Text style={styles.cameraText}>
     📷 Foto Progress
    </Text>

   </TouchableOpacity>

   {progressPhoto && (

    <Image
     source={{uri:progressPhoto}}
     style={styles.preview}
    />

   )}



   {/* FOTO KUITANSI */}

   <TouchableOpacity
    style={styles.cameraButton}
    onPress={()=>takePhoto("receipt")}
   >

    <Text style={styles.cameraText}>
     📷 Foto Kuitansi
    </Text>

   </TouchableOpacity>

   {receiptPhoto && (

    <Image
     source={{uri:receiptPhoto}}
     style={styles.preview}
    />

   )}



   {/* LOKASI */}

   <TouchableOpacity
    style={styles.locationButton}
    onPress={getLocation}
   >

    <Text style={styles.locationText}>
     📍 Ambil Lokasi
    </Text>

   </TouchableOpacity>

   {location && (

    <Text style={styles.address}>
     {address}
    </Text>

   )}



   {/* CATATAN */}

   <Text style={styles.label}>
    Catatan
   </Text>

   <TextInput
    style={[styles.input,{height:100}]}
    multiline
    value={catatan}
    onChangeText={setCatatan}
   />



   {/* SUBMIT */}

   <TouchableOpacity
    style={styles.submitButton}
    onPress={handleSubmit}
   >

    <Text style={styles.submitText}>
     Submit Laporan
    </Text>

   </TouchableOpacity>



  </ScrollView>

 );

}



const styles = StyleSheet.create({

 container:{
  padding:20,
  backgroundColor:"#f8fafc"
 },

 title:{
  fontSize:22,
  fontWeight:"bold",
  marginBottom:20
 },

 materialBox:{
  marginBottom:20,
  padding:15,
  backgroundColor:"#f1f5f9",
  borderRadius:10
 },

 label:{
  fontWeight:"600",
  marginBottom:4
 },

 input:{
  borderWidth:1,
  borderColor:"#ccc",
  padding:10,
  marginBottom:10,
  borderRadius:8
 },

 total:{
  marginVertical:15,
  fontWeight:"bold"
 },

 addButton:{
  backgroundColor:"#2563eb",
  padding:10,
  borderRadius:10,
  alignItems:"center"
 },

 addText:{
  color:"white",
  fontWeight:"bold"
 },

 cameraButton:{
  backgroundColor:"#0ea5e9",
  padding:12,
  borderRadius:10,
  alignItems:"center",
  marginTop:10
 },

 cameraText:{
  color:"white",
  fontWeight:"bold"
 },

 preview:{
  width:"100%",
  height:200,
  borderRadius:10,
  marginTop:10
 },

 locationButton:{
  backgroundColor:"#f59e0b",
  padding:12,
  borderRadius:10,
  alignItems:"center",
  marginTop:10
 },

 locationText:{
  color:"white",
  fontWeight:"bold"
 },

 address:{
  marginTop:10,
  color:"#334155"
 },

 submitButton:{
  backgroundColor:"#16a34a",
  padding:14,
  borderRadius:10,
  alignItems:"center",
  marginTop:20
 },

 submitText:{
  color:"white",
  fontWeight:"bold",
  fontSize:16
 }

});