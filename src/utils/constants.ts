
import { Turtle, Mail, GitBranchPlusIcon, BriefcaseBusiness, Code, CircleUser, Briefcase, GitFork, type LucideIcon } from '@lucide/vue';

/** Constantes del portafolio */
export type Nav_Item = {
    label: string,
    icon: LucideIcon,
    redirect?: string,
}

/** Nav principal */
export const NAV_MAIN: Nav_Item[] = [
    {
        label: 'perfil',
        icon: CircleUser
    },
    {
        label: 'tecnologías',
        icon: Code
    },
    {
        label: 'proyectos',
        icon: GitFork
    },
    {
        label: 'experiencia',
        icon: Briefcase
    }
]

/** Contacto */
export const contact: Nav_Item[] = [
    {
        label: "gmail",
        icon: Mail,
    },
    {
        label: "github",
        icon: GitBranchPlusIcon
    },
    {
        label: "linkedin",
        icon: BriefcaseBusiness
    },
    {
        label: "blog",
        icon: Turtle
    }
]