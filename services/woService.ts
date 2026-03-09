import { db } from "../firebase/config";

import {
 collection,
 query,
 where,
 getDocs,
 doc,
 getDoc
} from "firebase/firestore";

export const getMyWorkOrders = async (uid:string) => {

 const q = query(
  collection(db,"work_orders"),
  where("penanggung_jawab_uid","==",uid)
 );

 const snapshot = await getDocs(q);

 return snapshot.docs.map(doc=>({
  id:doc.id,
  ...doc.data()
 }));

};



export const getWorkOrderDetail = async (id:string)=>{

 const ref = doc(db,"work_orders",id);

 const snap = await getDoc(ref);

 if(!snap.exists()) return null;

 return {
  id:snap.id,
  ...snap.data()
 };

};