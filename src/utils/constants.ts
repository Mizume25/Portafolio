
import { reactive, markRaw } from 'vue';
import { Turtle, Mail, GitBranchPlusIcon, BriefcaseBusiness, Code, CircleUser, Briefcase, FolderGit2, Layers, GitFork, type LucideIcon, DownloadCloud, Download, GraduationCap, Award } from '@lucide/vue';
import type { Language } from '@/stores/language';

/** Constantes del portafolio */
export type NavItem = {
    id: string,
    label: string,
    icon: LucideIcon,
    to?: string,
    active: boolean
}

/** Item del nav principal con el label traducido a cada idioma */
export type NavMainItem = Omit<NavItem, 'label'> & {
    label: Record<Language, string>
}

/** Nav principal */
export const NAV_MAIN = reactive<NavMainItem[]>([
    {
        id: 'profile',
        label: { es: 'perfil', en: 'profile', ca: 'perfil' },
        to: '#profile',
        icon: markRaw(CircleUser),
        active: true,
    },
    {
        id: 'projects',
        label: { es: 'proyectos', en: 'projects', ca: 'projectes' },
        to: '#projects',
        icon: markRaw(FolderGit2),
        active: false,
    },
    {
        id: 'experience',
        label: { es: 'experiencia', en: 'experience', ca: 'experiència' },
        to: '#experience',
        icon: markRaw(Briefcase),
        active: false,
    },
    {
        id: 'education',
        label: { es: 'formación', en: 'education', ca: 'formació' },
        to: '#education',
        icon: markRaw(GraduationCap),
        active: false,
    },
    {
        id: 'certificates',
        label: { es: 'certificados', en: 'certificates', ca: 'certificats' },
        to: '#certificates',
        icon: markRaw(Award),
        active: false,
    },
    {
        id: 'stack',
        label: { es: 'tecnologías', en: 'technologies', ca: 'tecnologies' },
        to: '#stack',
        icon: markRaw(Layers),
        active: false,
    },
])


export const change = (id: string) => {
    NAV_MAIN.forEach((p) => {
        p.active = p.id === id;
    })
}



/** Contacto */
export const CONTACT: NavItem[] = [
    {
        id: "mail",
        label: "gmail",
        icon: Mail,
        to: "mailto:gabrielnivicela649@gmail.com",
        active: false,
    },
    {
        id: "github",
        label: "github",
        icon: GitBranchPlusIcon,
        to: "https://github.com/Mizume25",
        active: false,

    },
    {
        id: "linkedin",
        label: "linkedin",
        icon: BriefcaseBusiness,
        to: "https://www.linkedin.com/in/gabriel-nivicela-86733035a/",
        active: false,
    },
    {
        id: "cv",
        label: "Curriculum",
        icon: Download,
        to: "/cv/Gabriel_Junior_Nivicela_Masaco.pdf",
        active: false,
    },
]


export const BIO = {
    es: "Soy una persona versátil, curiosa y en constante aprendizaje. Me gusta trabajar en equipo, escuchar otras ideas y comunicar las mías con claridad. Afronto los problemas con calma y constancia, asumo mis responsabilidades y me adapto con facilidad a nuevas dinámicas que supongan un reto.",
    en: "I'm a versatile, curious person who never stops learning. I like working in a team, listening to other ideas and communicating mine clearly. I approach problems with patience and persistence, take ownership of my responsibilities and adapt easily to new, challenging situations.",
    ca: "Soc una persona versàtil, curiosa i en aprenentatge constant. M'agrada treballar en equip, escoltar altres idees i comunicar les meves amb claredat. Afronto els problemes amb calma i constància, assumeixo les meves responsabilitats i m'adapto amb facilitat a noves dinàmiques que suposin un repte.",
}

export const QUOTE = {
    es: "Pero nada hace quien demasiado piensa.",
    en: "But nothing is done by one who thinks too much.",
    ca: "Però res no fa qui massa pensa.",
}

export const AUTOR = {
    es: "Tasso, Aminta, Acto II, Escena 3, verso ult.",
    en: "Tasso, Aminta, Act II, Scene 3, last line",
    ca: "Tasso, Aminta, Acte II, escena 3, últim vers",
}