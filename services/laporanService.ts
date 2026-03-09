import { db } from "../firebase/config";

import {
 collection,
 addDoc
} from "firebase/firestore";


export const submitLaporan = async(
 projectId:string,
 data:any
)=>{

 await addDoc(
  collection(db,"work_orders",projectId,"laporan_harian"),
  {
   ...data,
   created_at:new Date()
  }
 );

};