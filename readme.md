# 🏃 SportyStyle - Tienda Deportiva

Aplicación web para una tienda virtual de ropa deportiva, desarrollada como actividad sumativa del Taller de Plataformas Web.

---

## 📋 Descripción

SportyStyle es una tienda online especializada en ropa deportiva que permite a los usuarios:

- Navegar por productos organizados en categorías
- Agregar productos al carrito de compras
- Iniciar sesión con autenticación segura mediante Auth0
- Completar un formulario de compra simulado
- Mantener la sesión activa durante la navegación

---

## 🚀 Tecnologías utilizadas

| Tecnología | Uso |
|------------|-----|
| **HTML5** | Estructura de la aplicación |
| **CSS3** | Estilos y diseño responsive |
| **JavaScript** | Lógica de la tienda y carrito |
| **Auth0** | Autenticación de usuarios |
| **Session Storage** | Persistencia temporal de datos del carrito |

---

## 🔐 Flujo de autenticación con Auth0

### 1. Configuración en Auth0
Se creó una aplicación de tipo **Single Page Application** en el dashboard de Auth0, configurando:
- **Allowed Callback URLs:** URL local donde Auth0 redirige después del login
- **Allowed Logout URLs:** URL local donde Auth0 redirige después del logout
- **Allowed Web Origins:** URL local permitida para solicitudes

### 2. Proceso de inicio de sesión
1. El usuario hace clic en el botón **"Iniciar Sesión"**
2. La aplicación redirige al usuario a la página de autenticación de Auth0
3. El usuario ingresa sus credenciales (o se registra)
4. Auth0 valida las credenciales y redirige de vuelta a la aplicación con un código de autorización
5. El SDK de Auth0 intercambia el código por tokens de acceso
6. La aplicación obtiene el perfil del usuario y muestra un mensaje de bienvenida personalizado

### 3. Proceso de cierre de sesión
1. El usuario hace clic en **"Cerrar Sesión"**
2. Se eliminan los datos del carrito almacenados en Session Storage
3. La aplicación redirige a Auth0 para cerrar la sesión
4. Auth0 redirige de vuelta a la aplicación en estado no autenticado

### 4. Seguridad
- Auth0 maneja automáticamente la generación, validación y renovación de tokens JWT
- No es necesario implementar validación manual de tokens en el frontend
- Las sesiones expiran según la configuración de Auth0

---

## 🛒 Proceso de selección de productos y uso de Session Storage

### Almacenamiento de productos
Los productos se definen en un array de objetos en JavaScript con la siguiente estructura:
- ID único
- Nombre
- Categoría (camisetas, pantalones, accesorios)
- Descripción
- Precio
- Imagen

### Funcionamiento del carrito
1. El usuario hace clic en **"Agregar al carrito"** en cualquier producto
2. El producto se guarda en **Session Storage** usando `sessionStorage.setItem()`
3. Si el producto ya existe en el carrito, se incrementa su cantidad
4. Si es nuevo, se agrega con cantidad 1
5. El carrito se actualiza en tiempo real mostrando:
   - Nombre del producto
   - Cantidad seleccionada
   - Subtotal por producto
   - Total de la compra

### ¿Por qué Session Storage?
Session Storage mantiene los datos durante la sesión del navegador:
- Los datos persisten al recargar la página
- Los datos se eliminan automáticamente al cerrar la pestaña o el navegador
- Los datos se eliminan manualmente al cerrar sesión
- Cada pestaña tiene su propio almacenamiento aislado

### Protección de la sesión
- El carrito solo es accesible durante la sesión activa
- Al cerrar sesión, se ejecuta `sessionStorage.removeItem("carrito")`
- Los datos no persisten entre sesiones diferentes
- No se almacena información sensible en Session Storage

---

## 🛍️ Proceso de compra

1. **Navegación:** El usuario explora las 3 categorías de productos
2. **Selección:** Agrega productos al carrito
3. **Autenticación:** Inicia sesión con Auth0
4. **Pago:** Completa el formulario con:
   - Nombre completo
   - Dirección de envío
   - Correo electrónico
   - Teléfono
5. **Validación:**
   - El email debe tener formato válido (contener @ y dominio)
   - El teléfono debe contener exactamente 9 dígitos numéricos
6. **Confirmación:** Se muestra un resumen del pedido con todos los detalles

---

## 📁 Estructura del proyecto
