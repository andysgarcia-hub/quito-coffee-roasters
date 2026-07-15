# ☕ Quito Coffee Roasters - Dashboard Web Interactivo

### 🌐 [Ver Proyecto en Vivo] https://andysgarcia-hub.github.io/quito-coffee-roasters/

---

## 📖 Descripción del Proyecto
Este proyecto es una aplicación web interactiva y responsiva desarrollada para **Quito Coffee Roasters**, una tostadería artesanal de café de especialidad ubicada en el Centro Histórico de Quito[cite: 1]. La plataforma resuelve una necesidad crítica de negocio al permitir a los usuarios explorar de manera dinámica el catálogo de cafés, filtrar por origen, buscar por nombre, estimar en tiempo real el costo total de su pedido sumando el envío según su zona en Quito, realizar conversiones monetarias a Euros y visualizar información del clima de la ciudad[cite: 1].

---

## 🛠️ Tecnologías Utilizadas
* **HTML5:** Estructura semántica avanzada utilizando etiquetas apropiadas (`<header>`, `<main>`, `<section>`, `<article>`, `<footer >`) y atributos ARIA para accesibilidad[cite: 1].
* **CSS3 Moderno:** Maquetación responsiva con Flexbox y CSS Grid, uso de variables CSS para la paleta de colores corporativa inspirada en tonos café (tierra, crema y marrón), animaciones sutiles y diseño adaptativo[cite: 1].
* **JavaScript Moderno (ES6+):** Programación asíncrona mediante `async/await`, promesas, modularización con `import`/`export` para mantener un código limpio (principios DRY) y métodos modernos de manipulación de arrays (`map`, `filter`)[cite: 1].
* **APIs Públicas Consumidas:**
  * **Open-Meteo API:** Consulta del estado del clima en tiempo real de Quito para recomendaciones dinámicas[cite: 1].
  * **ExchangeRate-API:** Conversión opcional de precios de USD a EUR para la calculadora del pedido[cite: 1].

---

## 🤖 Registro del Uso de IA (Asistente Copiloto)

### 💬 Top 5 Prompts Efectivos Utilizados
A continuación se detallan las instrucciones más significativas utilizadas para guiar al asistente de IA durante el desarrollo del proyecto:

1. **Prompt para posicionar el Clima:** *"La sección del clima quiero que me aparezca en la parte superior derecha de mi cabecera usando Flexbox, pero que el título de la marca se mantenga alineado a la izquierda."*
2. **Prompt para maquetación y diseño de tarjetas:** *"¿Cómo puedo mejorar la interfaz visual del catálogo de cafés para que se vea más moderna y profesional usando variables CSS con tonos tierra y crema?"*
3. **Prompt para programación asíncrona y seguridad:** *"Crea la integración de la API Open-Meteo para obtener el clima de Quito usando fetch y async/await, e incluye bloques try/catch robustos para que si la API falla la página no se congele."*[cite: 1]
4. **Prompt para la lógica de la Calculadora de Pedidos:** *"Escribe la lógica en JavaScript con un select de zonas de envío para Quito (Norte $2.50, Centro $1.80, Sur $3.00, Valles $3.50) que calcule dinámicamente el subtotal, el costo de envío y el total final en USD."*[cite: 1]
5. **Prompt para resolución de problemas locales:** *"¿Por qué cuando abro el archivo index.html en mi computadora local no me aparece ningún diseño y se ve todo en blanco y negro sin estilos?"*

### 🧠 Reflexión sobre cómo la IA aceleró el desarrollo
La integración de asistentes de Inteligencia Artificial (IA) actuó como un copiloto técnico invaluable que aceleró de forma drástica el proceso de desarrollo[cite: 1]. En lugar de pasar horas depurando fallas de sintaxis o descifrando errores comunes de configuración inicial —como el bloqueo de Git debido al "Modo Restringido" en VS Code o la falta de carga de estilos CSS al intentar abrir el archivo directo de una carpeta ZIP comprimida—, la IA identificó los fallos de manera instantánea mediante el análisis de imágenes y me guio hacia soluciones precisas.

Esto me permitió enfocarme por completo en la usabilidad y la correcta implementación de la lógica del negocio (como los costos de envío para Quito y la conversión monetaria asíncrona), mientras se construía una interfaz atractiva basada en variables CSS personalizadas[cite: 1]. El uso de la IA no solo optimizó significativamente los tiempos de entrega, sino que también funcionó como un tutor dinámico personalizado. Me explicó a fondo cada concepto aplicado —desde la estructuración modular con ES6+ hasta el control de flujo asíncrono con `try/catch`—, garantizando que el código no solo funcione de manera impecable en la nube, sino que yo comprenda cada línea construida[cite: 1].