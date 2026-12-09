import path from "node:path";
import fs from "node:fs";
import nodemailer from "nodemailer";
import { siteConfig } from "@/lib/site";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const commonStyle = `
  background-color: #0A0A0A;
  color: #EAEAEA;
  font-family: 'Playfair Display', serif, 'Helvetica Neue', Helvetica, Arial, sans-serif;
  padding: 40px;
  border: 1px solid rgba(212, 175, 55, 0.2);
  border-radius: 24px;
  max-width: 600px;
  margin: 0 auto;
`;

const goldText = "color: #D4AF37;";
const mutedText = "color: #A0A0A0;";
const cardStyle = `
  background: rgba(20, 20, 20, 0.7);
  border: 1px solid rgba(212, 175, 55, 0.1);
  border-radius: 16px;
  padding: 24px;
  margin: 20px 0;
`;

const signatureHtml = `
  <p style="${mutedText} font-size: 14px; margin-top: 30px;">
    Üdvözlettel,<br>
    <strong>Flare Hostess Csapata</strong>
  </p>
`;

type InviteAssets = {
  html: string;
  attachments: { filename: string; path: string; contentType?: string }[];
};

function resolveDocumentAsset(): InviteAssets["attachments"][number] | null {
  const doc = process.env.DOCUMENT?.trim();
  if (!doc) return null;

  if (/^https?:\/\//i.test(doc)) {
    return null;
  }

  const cleanName = doc.replace(/^\/+/, "");
  const candidates = [
    path.join(process.cwd(), "public", cleanName),
    path.join(process.cwd(), cleanName)
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return {
        filename: cleanName,
        path: candidate,
        contentType: "application/pdf"
      };
    }
  }
  return null;
}

function getDocumentHref(): string | null {
  const doc = process.env.DOCUMENT?.trim();
  if (!doc) return null;
  if (/^https?:\/\//i.test(doc)) return doc;
  const cleanName = doc.replace(/^\/+/, "");
  return `${siteConfig.url.replace(/\/$/, "")}/${cleanName}`;
}

const FACEBOOK_GROUP_FALLBACK = "https://facebook.com/groups/flarehostess.com";

function buildInviteAssets(): InviteAssets {
  const facebookInvite = process.env.FACEBOOK_INVITE_LINK?.trim() || FACEBOOK_GROUP_FALLBACK;
  const instagramInvite = process.env.INSTAGRAM_INVITE_LINK?.trim();
  const documentHref = getDocumentHref();
  const documentAttachment = resolveDocumentAsset();

  const lines: string[] = [];

  lines.push(
    `<p style="margin: 10px 0;"><strong style="${goldText}">Facebook csoport:</strong> <a href="${facebookInvite}" style="color: #D4AF37; text-decoration: underline;">Csatlakozz a Facebook csoportunkhoz</a></p>`
  );
  lines.push(
    `<p style="${mutedText} font-size: 13px; margin: 0 0 12px 0;">A csoportban értesülsz elsőként az új munkalehetőségekről és fontos információkról.</p>`
  );

  if (instagramInvite) {
    lines.push(
      `<p style="margin: 10px 0;"><strong style="${goldText}">Instagram közösség:</strong> <a href="${instagramInvite}" style="color: #D4AF37; text-decoration: underline;">Kattints a csatlakozáshoz</a></p>`
    );
  }

  if (documentHref) {
    const label = documentAttachment
      ? "A csatolt általános tájékoztató PDF-et ebben a levélben megtalálod."
      : "Letölthető tájékoztató";
    lines.push(
      `<p style="margin: 10px 0;"><strong style="${goldText}">Általános tájékoztató:</strong> <a href="${documentHref}" style="color: #D4AF37; text-decoration: underline;">${label}</a></p>`
    );
  }

  const html = `<div style="${cardStyle}">
         <h2 style="${goldText} font-size: 18px; margin-bottom: 12px;">Következő lépések</h2>
         <p style="${mutedText} font-size: 14px; margin: 0 0 16px 0;">Kérjük, olvasd át az általános tájékoztatót, és csatlakozz hozzánk a közösségi csatornákon is, hogy ne maradj le semmiről!</p>
         ${lines.join("")}
       </div>`;

  return {
    html,
    attachments: documentAttachment ? [documentAttachment] : []
  };
}

export async function sendContactEmail(details: {
  name: string;
  email: string;
  phone: string;
  message: string;
}) {
  const html = `
    <div style="${commonStyle}">
      <h1 style="${goldText} font-size: 24px; margin-bottom: 20px;">Köszönjük a megkeresést!</h1>
      <p style="font-size: 16px; line-height: 1.6;">Kedves ${details.name},</p>
      <p style="font-size: 16px; line-height: 1.6;">Megkaptuk az üzenetedet, és hamarosan felvesszük veled a kapcsolatot a megadott elérhetőségeiden.</p>

      <div style="${cardStyle}">
        <h2 style="${goldText} font-size: 18px; margin-bottom: 12px;">Az általad megadott adatok:</h2>
        <p style="margin: 8px 0;"><strong style="${goldText}">Név:</strong> ${details.name}</p>
        <p style="margin: 8px 0;"><strong style="${goldText}">E-mail:</strong> ${details.email}</p>
        <p style="margin: 8px 0;"><strong style="${goldText}">Telefon:</strong> ${details.phone}</p>
        <p style="margin: 16px 0;"><strong style="${goldText}">Üzenet:</strong></p>
        <p style="${mutedText} white-space: pre-wrap;">${details.message}</p>
      </div>

      ${signatureHtml}
    </div>
  `;

  return transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: [details.email, process.env.EMAIL_TO || ""].filter(Boolean),
    subject: "Kapcsolatfelvétel - Flare Hostess",
    html,
  });
}

export async function sendApplicationEmail(details: {
  name: string;
  email: string;
  phone: string;
  social: string;
  source: string;
}) {
  const invite = buildInviteAssets();

  const html = `
    <div style="${commonStyle}">
      <h1 style="${goldText} font-size: 24px; margin-bottom: 20px;">Köszönjük a jelentkezésedet!</h1>
      <p style="font-size: 16px; line-height: 1.6;">Kedves ${details.name},</p>
      <p style="font-size: 16px; line-height: 1.6;">Örömmel fogadtuk a jelentkezésedet a Flare Hostess csapatába. Kollégáink hamarosan átnézik a profilodat és keresni fognak. Addig is a csatolt tájékoztatóban minden fontos részletről olvashatsz.</p>

      <div style="${cardStyle}">
        <h2 style="${goldText} font-size: 18px; margin-bottom: 12px;">A jelentkezésed adatai:</h2>
        <p style="margin: 8px 0;"><strong style="${goldText}">Név:</strong> ${details.name}</p>
        <p style="margin: 8px 0;"><strong style="${goldText}">E-mail:</strong> ${details.email}</p>
        <p style="margin: 8px 0;"><strong style="${goldText}">Telefon:</strong> ${details.phone}</p>
        <p style="margin: 8px 0;"><strong style="${goldText}">Social Media:</strong> ${details.social}</p>
        <p style="margin: 8px 0;"><strong style="${goldText}">Hol hallottál rólunk:</strong> ${details.source}</p>
      </div>

      ${invite.html}

      ${signatureHtml}
    </div>
  `;

  return transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: [details.email, process.env.EMAIL_TO || ""].filter(Boolean),
    subject: "Sikeres Jelentkezés - Flare Hostess",
    html,
    attachments: invite.attachments
  });
}

export async function sendJobApplicationEmail(details: {
  jobTitle: string;
  dateLabel: string;
  timeLabel: string;
  hoursLabel: string;
  payLabel: string;
  location: string;
  name: string;
  email: string;
  phone: string;
}) {
  const invite = buildInviteAssets();

  const html = `
    <div style="${commonStyle}">
      <h1 style="${goldText} font-size: 24px; margin-bottom: 20px;">Köszönjük a jelentkezésedet!</h1>
      <p style="font-size: 16px; line-height: 1.6;">Kedves ${details.name},</p>
      <p style="font-size: 16px; line-height: 1.6;">Rögzítettük a jelentkezésedet a kiválasztott munkára. Ha megfelel a profilod az adott projekthez, hamarosan felvesszük veled a kapcsolatot.</p>

      <div style="${cardStyle}">
        <h2 style="${goldText} font-size: 18px; margin-bottom: 12px;">Munka részletei</h2>
        <p style="margin: 8px 0;"><strong style="${goldText}">Munka:</strong> ${details.jobTitle}</p>
        <p style="margin: 8px 0;"><strong style="${goldText}">Dátum:</strong> ${details.dateLabel}</p>
        <p style="margin: 8px 0;"><strong style="${goldText}">Idő:</strong> ${details.timeLabel}</p>
        <p style="margin: 8px 0;"><strong style="${goldText}">Óraszám:</strong> ${details.hoursLabel}</p>
        <p style="margin: 8px 0;"><strong style="${goldText}">Díjazás:</strong> ${details.payLabel}</p>
        <p style="margin: 8px 0;"><strong style="${goldText}">Helyszín:</strong> ${details.location}</p>
      </div>

      <div style="${cardStyle}">
        <h2 style="${goldText} font-size: 18px; margin-bottom: 12px;">Megadott elérhetőségeid</h2>
        <p style="margin: 8px 0;"><strong style="${goldText}">Név:</strong> ${details.name}</p>
        <p style="margin: 8px 0;"><strong style="${goldText}">E-mail:</strong> ${details.email}</p>
        <p style="margin: 8px 0;"><strong style="${goldText}">Telefon:</strong> ${details.phone}</p>
      </div>

      ${invite.html}

      ${signatureHtml}
    </div>
  `;

  return transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: [details.email, process.env.EMAIL_TO || ""].filter(Boolean),
    subject: `Sikeres jelentkezés - ${details.jobTitle}`,
    html,
    attachments: invite.attachments
  });
}

export async function sendCareerEmail(details: {
  name: string;
  email: string;
  phone: string;
}) {
  const html = `
    <div style="${commonStyle}">
      <h1 style="${goldText} font-size: 24px; margin-bottom: 20px;">Köszönjük az érdeklődésedet!</h1>
      <p style="font-size: 16px; line-height: 1.6;">Kedves ${details.name},</p>
      <p style="font-size: 16px; line-height: 1.6;">Megkaptuk a karrier-jelentkezésedet a Flare Hostess jutalék-alapú értékesítői pozíciójára. Kollégáink 24 órán belül felveszik veled a kapcsolatot, hogy átbeszéljük a részleteket: a feltételeket, a jutalékstruktúrát és a következő lépéseket.</p>

      <div style="${cardStyle}">
        <h2 style="${goldText} font-size: 18px; margin-bottom: 12px;">A megadott elérhetőségeid:</h2>
        <p style="margin: 8px 0;"><strong style="${goldText}">Név:</strong> ${details.name}</p>
        <p style="margin: 8px 0;"><strong style="${goldText}">E-mail:</strong> ${details.email}</p>
        <p style="margin: 8px 0;"><strong style="${goldText}">Telefon:</strong> ${details.phone}</p>
      </div>

      ${signatureHtml}
    </div>
  `;

  return transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: [details.email, process.env.EMAIL_TO || ""].filter(Boolean),
    subject: "Karrier-jelentkezés - Flare Hostess",
    html,
  });
}

export async function sendPartnerEmail(details: {
  name: string;
  email: string;
  phone: string;
  company: string;
  partnerType: string;
  message: string;
}) {
  const html = `
    <div style="${commonStyle}">
      <h1 style="${goldText} font-size: 24px; margin-bottom: 20px;">Új partneri megkeresés!</h1>
      <p style="font-size: 16px; line-height: 1.6;">Kedves ${details.name},</p>
      <p style="font-size: 16px; line-height: 1.6;">Köszönjük a partneri érdeklődésedet! Kollégáink hamarosan átnézik a megkeresést és 24 órán belül felvesszük veled a kapcsolatot a részletekről.</p>

      <div style="${cardStyle}">
        <h2 style="${goldText} font-size: 18px; margin-bottom: 12px;">Partneri megkeresés adatai:</h2>
        <p style="margin: 8px 0;"><strong style="${goldText}">Név:</strong> ${details.name}</p>
        <p style="margin: 8px 0;"><strong style="${goldText}">E-mail:</strong> ${details.email}</p>
        <p style="margin: 8px 0;"><strong style="${goldText}">Telefon:</strong> ${details.phone}</p>
        <p style="margin: 8px 0;"><strong style="${goldText}">Cégnév:</strong> ${details.company || "Nincs megadva"}</p>
        <p style="margin: 8px 0;"><strong style="${goldText}">Partner típus:</strong> ${details.partnerType}</p>
        ${details.message ? `<p style="margin: 16px 0;"><strong style="${goldText}">Üzenet:</strong></p><p style="${mutedText} white-space: pre-wrap;">${details.message}</p>` : ""}
      </div>

      ${signatureHtml}
    </div>
  `;

  return transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: [details.email, process.env.EMAIL_TO || ""].filter(Boolean),
    subject: "Partneri megkeresés - Flare Hostess",
    html,
  });
}
