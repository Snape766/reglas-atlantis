
"use strict";

// ============================================
// ATLANTIS NETWORK - REGLAS OFICIALES
// ============================================

// Formato:
// [Nombre de categoría, descripción, [reglas...]]

const GENERALES = [
  [
    "Respeto y convivencia",
    "La base de una comunidad sana.",
    [
      "Trata con respeto a todos los jugadores, independientemente de su experiencia, rango o procedencia.",
      "No se permiten insultos graves, acoso, amenazas, discriminación ni comportamientos destinados a molestar a otros.",
      "Evita provocar discusiones o conflictos de manera intencional.",
      "No suplantes la identidad de otros jugadores ni del equipo administrativo.",
      "Respeta las decisiones del Staff y utiliza los canales correspondientes si deseas presentar una apelación."
    ]
  ],
  [
    "Chat y comunicación",
    "Mantén una comunicación clara y agradable.",
    [
      "Evita el spam, flood, mensajes repetitivos o el uso excesivo de mayúsculas.",
      "No compartas contenido ofensivo, explícito o inapropiado.",
      "No está permitida la publicidad de otros servidores o comunidades sin autorización.",
      "No utilices el chat para amenazar, acosar o divulgar información privada.",
      "Utiliza cada canal de comunicación para el propósito que le corresponde."
    ]
  ],
  [
    "Cuentas y seguridad",
    "Protege tu identidad y tu progreso.",
    [
      "Eres responsable de mantener segura tu cuenta y tus credenciales.",
      "No compartas contraseñas ni datos de acceso con otras personas.",
      "No utilices cuentas alternativas para evadir sanciones.",
      "No intentes acceder a cuentas ajenas ni obtener información privada de otros usuarios.",
      "Informa al equipo si detectas una vulnerabilidad que pueda afectar la seguridad del servidor."
    ]
  ],
  [
    "Comercio y publicidad",
    "Intercambios transparentes y seguros.",
    [
      "No realices publicidad no autorizada de servicios, comunidades o productos externos.",
      "No intentes estafar a otros jugadores mediante engaños o acuerdos falsos.",
      "No suplantes a otros usuarios durante intercambios.",
      "Respeta las condiciones acordadas en los intercambios y solicita ayuda si existe un conflicto.",
      "No prometas recompensas o beneficios que no puedas entregar."
    ]
  ],
  [
    "Staff y administración",
    "Colabora con el equipo de Atlantis.",
    [
      "No te hagas pasar por miembro del equipo administrativo.",
      "No solicites rangos, objetos o beneficios de manera insistente.",
      "No intentes manipular al Staff mediante amenazas o engaños.",
      "Si consideras que una decisión fue incorrecta, utiliza los medios oficiales para solicitar una revisión.",
      "El equipo podrá intervenir ante situaciones que afecten la seguridad o convivencia de la comunidad."
    ]
  ]
];

const SURVIVAL = [
  [
    "Terrenos y construcciones",
    "Respeta el espacio de los demás jugadores.",
    [
      "No construyas intencionalmente dentro de zonas ocupadas por otros jugadores sin su autorización.",
      "No destruyas, modifiques ni alteres construcciones ajenas.",
      "Evita realizar construcciones ofensivas o destinadas a perjudicar a otros usuarios.",
      "No bloquees caminos, accesos o zonas comunes de manera intencional.",
      "Si existe un conflicto por una ubicación, comunícalo al equipo administrativo."
    ]
  ],
  [
    "Robos y destrucción",
    "Protege el progreso de la comunidad.",
    [
      "No robes objetos, recursos o pertenencias de otros jugadores.",
      "No destruyas cofres, construcciones, mecanismos o instalaciones ajenas.",
      "No aproveches errores de protección para acceder a propiedades de otros usuarios.",
      "No ocultes objetos robados ni utilices intermediarios para evitar responsabilidades.",
      "Comunica cualquier pérdida sospechosa al equipo y aporta pruebas cuando sea posible."
    ]
  ],
  [
    "PvP y combate",
    "Compite de forma justa.",
    [
      "Respeta los acuerdos entre jugadores antes de iniciar combates.",
      "No ataques repetidamente a usuarios que no desean participar en un enfrentamiento.",
      "No utilices errores del juego para obtener ventajas injustas durante el combate.",
      "No interfieras intencionalmente en combates ajenos para perjudicar a otros.",
      "Respeta las condiciones y reglas de cualquier evento o actividad competitiva."
    ]
  ],
  [
    "Economía y comercio",
    "Mantén intercambios honestos.",
    [
      "No realices estafas mediante intercambios, ventas o acuerdos falsos.",
      "No utilices duplicaciones o errores para generar recursos de manera ilegítima.",
      "No manipules intencionalmente los intercambios para perjudicar a otros jugadores.",
      "Cumple los acuerdos comerciales que hayas aceptado.",
      "Informa al Staff si detectas movimientos sospechosos en la economía."
    ]
  ],
  [
    "Granjas y rendimiento",
    "Ayuda a mantener estable el mundo.",
    [
      "Evita construir mecanismos que generen una carga excesiva e innecesaria.",
      "No abuses de entidades, objetos o mecanismos con el propósito de provocar lag.",
      "No utilices granjas o circuitos para perjudicar el rendimiento del servidor.",
      "El Staff podrá solicitar ajustes en construcciones que afecten gravemente al rendimiento.",
      "No aproveches fallos de rendimiento para obtener ventajas injustas."
    ]
  ],
  [
    "Hacks y modificaciones",
    "El juego limpio es obligatorio.",
    [
      "No utilices clientes modificados que proporcionen ventajas injustas.",
      "No están permitidos los programas externos para automatizar acciones o alterar el funcionamiento normal del juego.",
      "No utilices x-ray, fly, kill aura, autoclickers abusivos u otras herramientas de ventaja injusta.",
      "No compartas ni promociones herramientas destinadas a hacer trampas.",
      "Las modificaciones puramente visuales o de rendimiento deberán respetar las condiciones permitidas por el servidor."
    ]
  ],
  [
    "Eventos y actividades",
    "Participa respetando las condiciones.",
    [
      "Respeta las instrucciones del equipo organizador.",
      "No utilices trampas, exploits o ventajas externas durante los eventos.",
      "No interfieras intencionalmente en las actividades de otros participantes.",
      "No suplantes a otros jugadores para obtener recompensas.",
      "Las recompensas podrán ser revisadas si se detecta una participación irregular."
    ]
  ]
];

// Formato:
// [Infracción, nivel, primera ocasión, segunda ocasión, tercera ocasión]

const SANCIONES = [
  [
    "Spam o flood",
    "leve",
    "Advertencia verbal.",
    "Silencio temporal.",
    "Silencio prolongado o revisión del caso."
  ],
  [
    "Faltas de respeto",
    "media",
    "Advertencia.",
    "Silencio o suspensión temporal.",
    "Suspensión prolongada según la gravedad."
  ],
  [
    "Publicidad no autorizada",
    "media",
    "Advertencia y eliminación del contenido.",
    "Silencio o suspensión temporal.",
    "Suspensión prolongada."
  ],
  [
    "Construcciones ofensivas",
    "media",
    "Retirada del contenido y advertencia.",
    "Suspensión temporal.",
    "Suspensión prolongada."
  ],
  [
    "Robos o griefing",
    "grave",
    "Revisión del caso y sanción correspondiente.",
    "Suspensión prolongada.",
    "Suspensión prolongada o permanente."
  ],
  [
    "Estafas comerciales",
    "grave",
    "Revisión de pruebas y sanción correspondiente.",
    "Suspensión prolongada.",
    "Suspensión permanente según la gravedad."
  ],
  [
    "Abuso de bugs o duplicación",
    "grave",
    "Retirada de beneficios y sanción.",
    "Suspensión prolongada.",
    "Suspensión permanente según el caso."
  ],
  [
    "Uso de hacks o cheats",
    "grave",
    "Suspensión de la cuenta.",
    "Suspensión prolongada o permanente.",
    "Revisión de la cuenta y posible suspensión permanente."
  ],
  [
    "Suplantación del Staff",
    "grave",
    "Suspensión temporal.",
    "Suspensión prolongada.",
    "Suspensión permanente."
  ],
  [
    "Amenazas o divulgación de datos privados",
    "grave",
    "Suspensión inmediata y revisión.",
    "Suspensión prolongada.",
    "Suspensión permanente."
  ]
];
