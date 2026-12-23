
import { reactive, markRaw } from 'vue';
import { Turtle, Mail, GitBranchPlusIcon, BriefcaseBusiness, Code, CircleUser, Briefcase, FolderGit2, Layers, GitFork, type LucideIcon, DownloadCloud, Download, GraduationCap } from '@lucide/vue';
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
        id: 'projects',
        label: { es: 'proyectos', en: 'projects', ca: 'projectes' },
        to: '/proyectos',
        icon: markRaw(FolderGit2),
        active: true,
    },
    {
        id: 'experience',
        label: { es: 'experiencia', en: 'experience', ca: 'experiència' },
        to: '/experiencia',
        icon: markRaw(Briefcase),
        active: false,
    },
    {
        id: 'education',
        label: { es: 'formación', en: 'education', ca: 'formació' },
        to: '/formacion',
        icon: markRaw(GraduationCap),
        active: false,
    },
    {
        id: 'stack',
        label: { es: 'tecnologías', en: 'technologies', ca: 'tecnologies' },
        to: '/tecnologias',
        icon: markRaw(Layers),
        active: false,
    },
    {
        id: 'profile',
        label: { es: 'perfil', en: 'profile', ca: 'perfil' },
        to: '/perfil',
        icon: markRaw(CircleUser),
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