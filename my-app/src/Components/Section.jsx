import React from 'react'
import App from '../App'
 
export default function Section() {
  return (
    <div className="flex flex-col   items-center  ">
    <div className="flex flex-col gap-3">
    <h1 className=" text-2xl font-semibold mb-4 text-center"> Formulaire</h1>
   <div className="flex flex-col gap-2" > <label className="">Nom complet</label>
    <input type="text" placeholder="Entrez votre nom complet" className="border border-b-blue-500 rounded-lg p-1"/></div>
     <div className="flex flex-col gap-2 "> <label className="">Email</label>
    <input type="text" placeholder="Entrez votre Email" className="border border-b-blue-500 rounded-lg p-1"/></div>
    <div className="flex flex-col gap-2"> <label className="">Mot de passe</label>
    <input type="text" placeholder="Entrez votre mot de passe" className="border border-b-blue-500 rounded-lg p-1"/></div> 
    <div className="flex flex-col gap-2 "><label className="">Confirmation</label>
    <input type="text" placeholder="Confirmer votre mot de passe" className="border border-b-blue-500 rounded-lg p-1"/></div> 
    </div></div>
  )
}

