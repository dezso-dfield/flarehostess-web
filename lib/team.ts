export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  focus: string;
};

export const teamMembers: TeamMember[] = [
  {
    name: "Szabó Lilla",
    role: "Senior hostess koordinátor",
    bio: "Kiemelt rendezvények és VIP vendégkezelés tapasztalt koordinátora.",
    focus: "Rendezvényhostess"
  },
  {
    name: "Kovács Petra",
    role: "Promóciós brand hostess",
    bio: "Közvetlen, energikus márkaképviselet promóciókhoz és sampling aktivitásokhoz.",
    focus: "Promóció"
  },
  {
    name: "Tóth Nóra",
    role: "Kiállítási hostess",
    bio: "Precíz standjelenlét, leadgyűjtés és többnyelvű látogatói kommunikáció.",
    focus: "Kiállítás"
  },
  {
    name: "Farkas Emese",
    role: "Projektkoordinátor",
    bio: "Briefing, beosztás és ügyfélkapcsolat egy kézben, átlátható szervezéssel.",
    focus: "Koordináció"
  }
];
