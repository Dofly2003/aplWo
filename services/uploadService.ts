import { storage } from "../firebase/config";

import {
 ref,
 uploadBytes,
 getDownloadURL
} from "firebase/storage";

export const uploadFoto = async(
 projectId:string,
 file:any
)=>{

 const filename = `${Date.now()}.jpg`;

 const storageRef = ref(
  storage,
  `kuitansi/${projectId}/${filename}`
 );

 await uploadBytes(storageRef,file);

 const url = await getDownloadURL(storageRef);

 return url;

};