"use client";

import Cal from "@calcom/embed-react";

export default function CalBooking() {
  return (
    <div className="mx-auto max-w-5xl">
      <Cal
        calLink="https://cal.com/gabrielle-kusikumbaku-tuqftv/reservation-maquillage"
        style={{
          width: "100%",
          height: "700px",
          overflow: "scroll",
        }}
        config={{
          layout: "month_view",
        }}
      />
    </div>
  );
}