import { SiExpress, SiNestjs, SiPostgresql, SiSupabase } from 'react-icons/si';
import companyImg from './../assets/images/Sin título.jpeg'
import defaultCompanyImg from './../assets/images/company.webp'
import aythenImg from "./../assets/images/aythen.webp";
import { FaReact, FaNodeJs, FaCouch, FaJava } from 'react-icons/fa';
import { DiSqllite } from 'react-icons/di';

export const experiences = [

  {
    company: "Desarrollo Independiente",
    role: "Fullstack | Freelance",
    img: defaultCompanyImg,
    period: "Junio 2026 - Actualidad",
    intro: "Desarrollo de soluciones de software para clientes, participando en el análisis de requerimientos, diseño e implementación de mejoras y desarrollo de aplicaciones.",
    achievements: [
      {
        title: "Desarrollo de software desktop",
        description: "Desarrollé en conjunto con otro programador una aplicación de gestión de presupuestos y stock, participando en el modelado de datos, arquitectura por capas, lógica de negocio e interfaces con JavaFX"
      },
      {
        title: "Mantenimiento y evolución de sistemas SaaS",
        description: "Analicé requerimientos junto al cliente y corregí funcionalidades, resolviendo problemas de comunicación, persistencia y permisos."
      },
      {
        title: "Análisis funcional y mejoras de UX/UI",
        description: "Implementé ajustes en flujos de trabajo, incorporación de vistas faltantes y mejoras de interfaz para facilitar la navegación y el acceso a las funcionalidades del sistema."
      }
    ],
    stack: [
      { icon: FaReact, name: "React" },
      { icon: FaNodeJs, name: "Node.js" },
      { icon: FaJava, name: "Java" },
      { icon: DiSqllite, name: "SQLite" }
    ]
},
  {
    company: "Aythen",
    role: "Fullstack | Freelance",
    img: aythenImg,
    period: "Enero 2026 - Junio 2026",
    intro: "Desarrollo Fullstack centrado en la resolución de problemas críticos en entornos SaaS y mejora continua de la arquitectura",
    achievements: [
      {
        title: "Optimización de performance",
        description: "Implementé estrategias de In-Memory Caching y Request Deduplication, logrando una reducción del 60% en los tiempos de respuesta del backend en secciones críticas."
      },
      {
        title: "Refactorización y modularización",
        description: "Modularicé componentes, separando lógica en estructuras re utilizables y eliminando codigo duplicado"
      },
      {
        title: "Arquitectura y escalabilidad",
        description: "Participé en la mejora de la arquitectura del sistema para facilitar la escalabilidad y el mantenimiento"
      }
    ],
    stack: [
      { icon: FaReact, name: "React"},
      { icon: FaNodeJs, name: "Node.js"},
      { icon: FaCouch, name: "CouchDb"}
    ]
  },
  {
    company: "APX 360",
    role: "Backend | Freelance",
    img: companyImg,
    period: "Septiembre 2025 - Enero 2026 ",
    intro: "Liderazgo del desarrollo backend en el ciclo de vida completo de MVPs y sistemas escalables en producción.",
    achievements: [
      {
        title: "Optimización y escalabilidad",
        description: "Reducí los tiempos de respuesta de 15s a 5s mediante optimización de acceso a datos y estrategias de paginación eficiente (cursor-based)."
      },
      {
        title: "Arquitectura en tiempo real",
        description: "Implementé comunicación bidireccional con Socket.io para manejar flujos de datos masivos sin sobrecargar la base de datos."
      },
      {
        title: "Integraciones clave de negocio",
        description: "Integré pagos con Stripe (Billing y Payment) y servicios de IA generativa con OpenAI para funcionalidades dinámicas."
      }
    ],
    stack: [
      {icon: FaNodeJs, name: "Node.js"},
      {icon: SiNestjs, name: "NestJs"},
      {icon: SiExpress, name: "Express"},
      {icon: SiPostgresql, name: "PostgresSql"},
      {icon: SiSupabase, name: "Supabase"}
    ]
  }
];