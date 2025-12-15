import { FaXTwitter, FaInstagram, FaLinkedin, FaGithub,  } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";

export default function Footer() {
  return (
    <div >
    <div className="bg-red-100">
    <h1 className="">TIMYO</h1>
    <p className="">TIMYO est une application de gestion des rendez-vous qui permet aux utilisateurs de planifier, organiser et suivre leurs rendez-vous facilement</p>
    <FaXTwitter className=""/>
    <FaInstagram className=""/>
    <FaLinkedin className=""/>
    <FaGithub className=""/>
    <h3>Entreprise</h3>
    <ul>
    <li>À propos de nous</li>
    <li>Services</li>
    <li>Communauté</li>
     <li>Témoignages</li>
    </ul>
    <h3>Support</h3>
    <ul>
    <li>Centre d’aide</li>
    <li>Contactez-nous</li>
    <li>Webinaires</li>
     <li>Avis & retours</li>
    </ul>
    <h3>Liens utiles
    </h3>
    <ul>
    <li>Formations</li>
    <li>Devenir formateur</li>
    <li>Services</li>
     <li>Tout-en-un</li>
    </ul>
    <h3>Contactez-nous
    </h3>
    <ul>
    <li><FaPhoneAlt/> <span>(+212) 6 12 34 56 78</span></li>
    <li><MdEmail/>  </li>
    </ul>
  
  

    </div>
    </div>
  )
}

