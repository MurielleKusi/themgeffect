"use client"

import Image
  from "next/image";
import ServiceCard from "@/components/ServiceCard";
import { useState } from "react";
import { Anton, Great_Vibes } from "next/font/google";
import CalBooking from "@/components/CalBooking";

const anton = Anton({
  weight: "400",
  subsets: ["latin"],
});

const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
});


export default function Home() {

  const services = [
    {
      title: "Natural Glam",
      price: "35€",
      description: "+5€ avec faux-cils",
    },
    {
      title: "Soft Glam",
      price: "45€",
      description: "Faux-cils compris",
    },
    {
      title: "Full Glam",
      price: "55€",
      description: "Faux-cils compris",
    },
    {
      title: "Maquillage Mariée",
      price: "Sur devis",
    },
    {
      title: "Maquillage de Groupe",
      price: "Sur devis",
    },
  ];

  const conditions = [

    "Acompte obligatoire pour confirmer la réservation",
    "Annulation minimum 48h à l'avance",
    "Retard de plus de 15 minutes susceptible d'annuler le rendez-vous"

  ];

  const gallery = [

    "gallery/photo1.jpg",
    "gallery/photo2.jpg"
  ];

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");
  const formattedDate = new Date(date).toLocaleDateString("fr-BE");
  const whatsappMessage = `Bonjour TheMgEffect,

Je souhaiterais réserver une prestation de maquillage.

Prestation : ${service}
Nom : ${name}
Téléphone : ${phone}
Date souhaitée : ${formattedDate}
Heure souhaitée : ${time}
${message ? `Informations complémentaires : ${message}` : ""}

Merci d'avance et au plaisir d'échanger avec vous.`;

  const whatsappLink = `https://wa.me/32485680704?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const isFormValid = name && phone && service && date && time;

  return (
    <main className="text-center bg-white text-black">

      <section id="hero" className="flex flex-col items-center min-h-screen justify-center ">

        <Image src="/mg-logo.png"
          alt="Themgeffect logo" width={220}
          height={125}
          className="mb-6" />

        <h1 className={`${anton.className} text-4xl md:text-5xl font-bold mb-2`}>
          THE MG EFFECT
        </h1>

        <p className={`${greatVibes.className} text-2xl mb-6`}>
          By Gabrielle K.
        </p>

        <p className="max-w-xl">Sublimez votre beauté pour chaque occasion</p>

        <a href="#reservation" className="bg-black text-white px-6 py-3 rounded-full hover:bg-[#E8D8E6] mt-8" >Prendre rendez-vous</a>

      </section>

      <section id="services" className="px-6 py-20">
        <h2 className="mb-10 text-center text-3xl font-bold">
          Services & Tarifs
        </h2>
        {/* flex-col : les cartes sont l'une sous l'autre sur mobile. flex-row: cote à cote quand écran moyen*/}
        <div className="flex flex-col gap-6 md:flex-row justify-center" >
          {services.map((service) => (

            <ServiceCard
              key={service.title}
              title={service.title}
              price={service.price}
              description={service.description}
              onSelect={() => {
                setService(service.title);
                document
                  .getElementById("reservation")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            />
          ))}

        </div>

      </section>

      <section id="conditions" className="px-6 py-20">
        <h2 className="mb-10 text-3xl font-bold">
          Informations importantes
        </h2>

        <ul className="mx-auto max-w-4xl space-y-4">
          {conditions.map((condition) => (
            <li key={condition}>✓ {condition}</li>
          )
          )}
        </ul>
      </section>

      {
        /*
        <section id="gallery" className="px-6 py-20">
          <h2 className="mb-10 text-3xl font-bold">
            Galerie
          </h2>
      
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {gallery.map((image) => (
              <div key={image}>
                Image
              </div>
            ))}
          </div>
        </section>
        */
      }

      <section id="reservation" className="px-6 py-12">

        <section id="reservation" className="px-6 py-20">
          <h2 className="mb-4 text-3xl font-bold">
            Réservation
          </h2>

          <p className="mx-auto mb-10 max-w-2xl text-gray-700">
            Choisissez directement un créneau disponible dans le calendrier ci-dessous.
          </p>

          <CalBooking />
        </section>

        <section id="contact" className="px-6 py-20 text-center">
          <h2 className="mb-4 text-3xl font-bold">
            Une question ?
          </h2>

          <p className="mx-auto mb-8 max-w-xl text-gray-600">
            Pour toute demande particulière, réservation de groupe ou question concernant nos prestations, contactez-nous directement sur WhatsApp.
          </p>

          <a
            href="https://wa.me/32485680704"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-full bg-[#DCC7D9] px-8 py-4 text-black transition hover:bg-black hover:text-white"
          >
            Contacter sur WhatsApp
          </a>
        </section>

        {/*<form className="mx-auto flex max-w-lg flex-col gap-4">
          <label className="text-left">Nom *</label>
          <input
            type="text"
            placeholder="Votre nom"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="
rounded-xl
border
px-4
py-3
focus:border-[#DCC7D9]
focus:ring-2
focus:ring-[#E8D8E6]
focus:outline-none
"
          />

          <label className="text-left">Téléphone *</label>

          <input
            type="tel"
            placeholder="Votre téléphone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="
rounded-xl
border
px-4
py-3
focus:border-[#DCC7D9]
focus:ring-2
focus:ring-[#E8D8E6]
focus:outline-none
"
          />

          <label className="text-left">Prestation *</label>

          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="
rounded-xl
border
px-4
py-3
focus:border-[#DCC7D9]
focus:ring-2
focus:ring-[#E8D8E6]
focus:outline-none
"
          >
            <option value="">Choisissez une prestation</option>

            {services.map((service) => (
              <option key={service.title} value={service.title}>
                {service.title}
              </option>
            ))}
          </select>
          <label className="text-left">Date *</label>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="
rounded-xl
border
px-4
py-3
focus:border-[#DCC7D9]
focus:ring-2
focus:ring-[#E8D8E6]
focus:outline-none
"
          />
          <label className="text-left">Heure *</label>

          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="
rounded-xl
border
px-4
py-3
focus:border-[#DCC7D9]
focus:ring-2
focus:ring-[#E8D8E6]
focus:outline-none
"
          />

          <label className="text-left">Message complémentaire</label>

          <textarea
            placeholder="Message complémentaire"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="
rounded-xl
border
px-4
py-3
focus:border-[#DCC7D9]
focus:ring-2
focus:ring-[#E8D8E6]
focus:outline-none
"
          />
          <a
            href={isFormValid ? whatsappLink : "#reservation"}
            target={isFormValid ? "_blank" : "_self"}
            className={`rounded-full px-6 py-3 text-center text-white ${isFormValid
              ? "bg-black hover:bg-[#E8D8E6]"
              : "cursor-not-allowed text-gray-500 bg-[#DCC7D9]"
              }`}
          >
            Réserver via WhatsApp
          </a>
        </form>*/}
      </section>

      <footer className="border-t px-6 py-10 text-center">
        <h2 className={`${anton.className} mb-2 text-3xl`}>
          THE MG EFFECT
        </h2>

        <p className={`${greatVibes.className} mb-6 text-2xl`}>
          By Gabrielle K.
        </p>

        <a
          href="https://www.instagram.com/themgeffect_?utm_source=qr"
          target="_blank"
          className="text-sm hover:text-[#CFAFC9]"
        >
          Instagram
        </a>

        <div className="mb-6 flex justify-center gap-6 text-sm">
          <a href="#services" className="hover:text-[#CFAFC9]">
            Services
          </a>

          <a href="#conditions" className="hover:text-[#CFAFC9]">
            Conditions
          </a>

          <a href="#reservation" className="hover:text-[#CFAFC9]">
            Réservation
          </a>
        </div>

        <p className="text-sm text-gray-500">
          © 2026 THE MG EFFECT. Tous droits réservés.
        </p>
      </footer>


    </main>
  );
} 