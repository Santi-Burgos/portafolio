import { DiSqllite } from 'react-icons/di';
import apiEcommerce from '../assets/images/apiecommerce.webp';
import projectChat from '../assets/images/chatgrupalnew.webp';
import javaProject from '../assets/images/javaproject.webp';
import abgraphic from '../assets/images/abgraphic.webp';
import materialesV from '../assets/images/MaterialesV.webp';
import impresorasV from '../assets/images/ImpresorasV.webp';
import historialV from '../assets/images/HistorialV.webp';
import { FaReact, FaNodeJs, FaJava } from "react-icons/fa";
import { SiExpress, SiMysql, SiPostgresql } from "react-icons/si";

export const projectsData = [
  {
    link: "https://github.com/Santi-Burgos/group-projec",
    name: "Chat Grupal",
    description: "Aplicación web permite crear grupos, invitar usuarios y mantener conversaciones dentro de cada grupo. Incluye autenticación con tokens JWT, sistema de invitaciones, y mensajería instantánea implementada con WebSockets.",
    img: projectChat,
    alt: "Foto del proyecto Chat Grupal",
    linkFront: "https://github.com/Santi-Burgos/group-project-frontend",
    stack: [
      { icon: FaReact, name: "React" },
      { icon: SiExpress, name: "Express" },
      { icon: SiPostgresql, name: "PostgreSQL" },
      { icon: FaNodeJs, name: "Node.js" }
    ],
    linkDeploy: "http://chatgrupal.netlify.app/"
  },
  {
    link: "https://github.com/Santi-Burgos/projectDates",
    name: "Gestor de citas",
    description: "API desarrollada en Java vanilla diseñada para gestionar alta concurrencia en sistemas de turnos masivos. Implementa Clean Architecture y un sistema de bloqueo distribuido con Redis, garantizando la integridad de datos mediante transaccionalidad en PostgreSQL para evitar el overbooking.  (En proceso)",
    img: javaProject,
    alt: "Foto del gestor de citas",
    stack: [
      { icon: FaJava, name: "Java" },
      { icon: SiPostgresql, name: "PostgreSQL" }
    ],
  },
  // {
  //   link: "https://github.com/Santi-Burgos/EcommerceAPI",
  //   name: "Ecommerce-API",
  //   description: "API para e-commerce en desarrollo. Permite gestionar productos, controlar el stock, cargar imágenes y procesar pagos mediante la integración con la API de Mercado Pago. Incluye autenticación basada en tokens JWT.",
  //   img: apiEcommerce,
  //   alt: "Foto del proyecto Ecommerce API",
  //   stack: [
  //     { icon: SiExpress, name: "Express" },
  //     { icon: SiMysql, name: "MySQL" },
  //     { icon: FaNodeJs, name: "Node.js" }
  //   ],
  //   linkDeploy: ""
  // },
  {
    link: "",
    name: "AB graphic desing",
    description: "AB Graphic Desing es una aplicación de escritorio orientada a la gestión y presupuestación de trabajos de impresión y grabado. Permite registrar materiales, maquinaria, costos operativos y parámetros de producción para calcular el costo estimado de cada trabajo y generar presupuestos personalizados de forma ágil y organizada.",
    img: abgraphic,
    alt: "Foto del proyecto AB graphic desing",
    images: [
      { src: abgraphic, alt: "Vista general de AB Graphic Design" },
      { src: materialesV, alt: "Gestión de materiales de AB Graphic Design" },
      { src: impresorasV, alt: "Gestión de impresoras y maquinaria de AB Graphic Design" },
      { src: historialV, alt: "Historial de presupuestos de AB Graphic Design" }
    ],
    stack: [
      { icon: FaJava, name: "Java" },
      { icon: DiSqllite, name: "SQLite" }
    ]
  }
];
