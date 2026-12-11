/*
 * NOVAFLUX - SISTEMA DE CUENTAS
 *
 * Requiere:
 * 1. supabase-config.js con window.NOVAFLUX_SUPABASE_URL y
 *    window.NOVAFLUX_SUPABASE_ANON_KEY.
 * 2. La tabla "profiles" creada en Supabase (estructura indicada
 *    en las instrucciones que te daré al integrar las páginas).
 *
 * No guardes nunca la clave service_role en este archivo.
 */

(() => {
    "use strict";

    const DEFAULT_AVATAR = "https://www.gravatar.com/avatar/?d=identicon";
    let supabaseClient = null;
    let currentUser = null;
    let currentProfile = null;

    const $ = (selector, root = document) => root.querySelector(selector);

    function createInterface() {
        if ($(".cuenta-acceso")) return;

        const access = document.createElement("div");
        access.className = "cuenta-acceso";
        access.innerHTML = `
            <button class="cuenta-boton" id="cuentaAbrir" type="button">
                <img class="cuenta-avatar-mini" id="cuentaAvatarMini" src="${DEFAULT_AVATAR}" alt="">
                <span id="cuentaTextoBoton">Iniciar sesión</span>
            </button>
        `;

        const modal = document.createElement("div");
        modal.className = "cuenta-ventana";
        modal.id = "cuentaVentana";
        modal.innerHTML = `
            <section class="cuenta-panel" role="dialog" aria-modal="true"
                     aria-labelledby="cuentaTitulo">
                <button class="cuenta-cerrar" id="cuentaCerrar" type="button"
                        aria-label="Cerrar">×</button>

                <div id="cuentaVistaAcceso">
                    <h2 id="cuentaTitulo">Cuenta NovaFlux</h2>
                    <p class="cuenta-descripcion">Accede a tu perfil de la comunidad NovaFlux.</p>

                    <form class="cuenta-formulario" id="cuentaLogin">
                        <label>Correo electrónico
                            <input type="email" name="email" autocomplete="email" required maxlength="254">
                        </label>
                        <label>Contraseña
                            <input type="password" name="password" autocomplete="current-password"
                                   required minlength="6">
                        </label>
                        <button class="cuenta-accion" type="submit">Iniciar sesión</button>
                    </form>

                    <div class="cuenta-enlaces">
                        <button type="button" id="cuentaMostrarRegistro">Crear una cuenta</button>
                        <button type="button" id="cuentaRecuperar">He olvidado mi contraseña</button>
                    </div>
                </div>

                <div id="cuentaVistaRegistro" class="cuenta-oculto">
                    <h2>Crear cuenta</h2>
                    <p class="cuenta-descripcion">Elige un nombre de usuario. No uses tu nombre completo ni datos personales.</p>
                    <form class="cuenta-formulario" id="cuentaRegistro">
                        <label>Nombre de usuario
                            <input name="username" type="text" required minlength="3" maxlength="20"
                                   pattern="[A-Za-z0-9_]+" autocomplete="username">
                        </label>
                        <label>Correo electrónico
                            <input name="email" type="email" required maxlength="254" autocomplete="email">
                        </label>
                        <label>Contraseña
                            <input name="password" type="password" required minlength="8"
                                   autocomplete="new-password">
                        </label>
                        <button class="cuenta-accion" type="submit">Registrarme</button>
                    </form>
                    <div class="cuenta-enlaces">
                        <button type="button" id="cuentaVolverLogin">Ya tengo una cuenta</button>
                    </div>
                </div>

                <div id="cuentaVistaPerfil" class="cuenta-oculto">
                    <h2>Mi perfil</h2>
                    <div class="cuenta-perfil-cabecera">
                        <img class="cuenta-avatar-grande" id="cuentaAvatarGrande"
                             src="${DEFAULT_AVATAR}" alt="Avatar del perfil">
                        <div>
                            <strong id="cuentaPerfilNombre"></strong>
                            <p class="cuenta-descripcion" id="cuentaPerfilCorreo"></p>
                        </div>
                    </div>
                    <form class="cuenta-formulario" id="cuentaEditarPerfil">
                        <label>Nombre visible
                            <input name="display_name" type="text" maxlength="30">
                        </label>
                        <label>Nombre de usuario
                            <input name="username" type="text" required minlength="3" maxlength="20"
                                   pattern="[A-Za-z0-9_]+">
                        </label>
                        <label>URL del avatar (opcional)
                            <input name="avatar_url" type="url" maxlength="500"
                                   placeholder="https://...">
                        </label>
                        <label>Descripción
                            <textarea name="bio" maxlength="160"
                                      placeholder="Cuéntale a la comunidad algo sobre tus gustos en videojuegos."></textarea>
                        </label>
                        <button class="cuenta-accion" type="submit">Guardar perfil</button>
                        <button class="cuenta-accion secundaria" id="cuentaCerrarSesion"
                                type="button">Cerrar sesión</button>
                    </form>
                </div>

                <p class="cuenta-mensaje" id="cuentaMensaje" aria-live="polite"></p>
            </section>
        `;

        document.body.append(access, modal);
        bindInterface();
    }

    function showMessage(message, isError = false) {
        const node = $("#cuentaMensaje");
        if (!node) return;
        node.textContent = message;
        node.classList.toggle("error", isError);
    }

    function showView(view) {
        ["Acceso", "Registro", "Perfil"].forEach(name => {
            const node = $(`#cuentaVista${name}`);
            if (node) node.classList.toggle("cuenta-oculto", name !== view);
        });
        showMessage("");
    }

    function openModal(view) {
        $("#cuentaVentana")?.classList.add("abierta");
        showView(view);
    }

    function closeModal() {
        $("#cuentaVentana")?.classList.remove("abierta");
    }

    function bindInterface() {
        $("#cuentaAbrir").addEventListener("click", () => {
            openModal(currentUser ? "Perfil" : "Acceso");
        });
        $("#cuentaCerrar").addEventListener("click", closeModal);
        $("#cuentaVentana").addEventListener("click", event => {
            if (event.target.id === "cuentaVentana") closeModal();
        });
        document.addEventListener("keydown", event => {
            if (event.key === "Escape") closeModal();
        });

        $("#cuentaMostrarRegistro").addEventListener("click", () => showView("Registro"));
        $("#cuentaVolverLogin").addEventListener("click", () => showView("Acceso"));

        $("#cuentaLogin").addEventListener("submit", login);
        $("#cuentaRegistro").addEventListener("submit", register);
        $("#cuentaEditarPerfil").addEventListener("submit", saveProfile);
        $("#cuentaCerrarSesion").addEventListener("click", logout);
        $("#cuentaRecuperar").addEventListener("click", resetPassword);
    }

    function updateAccessButton() {
        const text = $("#cuentaTextoBoton");
        const avatar = $("#cuentaAvatarMini");
        if (!text || !avatar) return;

        if (currentUser) {
            text.textContent = currentProfile?.display_name ||
                currentProfile?.username || "Mi perfil";
            avatar.src = currentProfile?.avatar_url || DEFAULT_AVATAR;
        } else {
            text.textContent = "Iniciar sesión";
            avatar.src = DEFAULT_AVATAR;
        }
    }

    async function loadProfile() {
        if (!currentUser) {
            currentProfile = null;
            updateAccessButton();
            return;
        }

        const { data, error } = await supabaseClient
            .from("profiles")
            .select("username, display_name, bio, avatar_url")
            .eq("id", currentUser.id)
            .maybeSingle();

        if (error) {
            console.error("No se pudo cargar el perfil:", error.message);
            currentProfile = null;
        } else {
            currentProfile = data;
        }

        if (!currentProfile) {
            const fallbackName = (currentUser.email || "usuario").split("@")[0]
                .replace(/[^A-Za-z0-9_]/g, "").slice(0, 20) || "usuario";
            const { data: created, error: insertError } = await supabaseClient
                .from("profiles")
                .upsert({
                    id: currentUser.id,
                    username: fallbackName,
                    display_name: fallbackName
                })
                .select("username, display_name, bio, avatar_url")
                .single();

            if (!insertError) currentProfile = created;
            else console.error("No se pudo crear el perfil:", insertError.message);
        }

        updateAccessButton();
    }

    function fillProfileForm() {
        const form = $("#cuentaEditarPerfil");
        if (!form || !currentUser) return;

        form.elements.display_name.value = currentProfile?.display_name || "";
        form.elements.username.value = currentProfile?.username || "";
        form.elements.avatar_url.value = currentProfile?.avatar_url || "";
        form.elements.bio.value = currentProfile?.bio || "";

        $("#cuentaPerfilNombre").textContent =
            currentProfile?.display_name || currentProfile?.username || "Usuario";
        $("#cuentaPerfilCorreo").textContent = currentUser.email || "";
        $("#cuentaAvatarGrande").src = currentProfile?.avatar_url || DEFAULT_AVATAR;
    }

    async function login(event) {
        event.preventDefault();
        if (!supabaseClient) return showMessage("Falta configurar la conexión con Supabase.", true);

        const form = event.currentTarget;
        const submit = form.querySelector('[type="submit"]');
        submit.disabled = true;
        showMessage("Iniciando sesión...");

        const { error } = await supabaseClient.auth.signInWithPassword({
            email: form.elements.email.value.trim(),
            password: form.elements.password.value
        });

        submit.disabled = false;
        if (error) return showMessage(error.message, true);

        form.reset();
        await refreshSession();
        openModal("Perfil");
        fillProfileForm();
        showMessage("Sesión iniciada correctamente.");
    }

    async function register(event) {
        event.preventDefault();
        if (!supabaseClient) return showMessage("Falta configurar la conexión con Supabase.", true);

        const form = event.currentTarget;
        const username = form.elements.username.value.trim();
        if (!/^[A-Za-z0-9_]{3,20}$/.test(username)) {
            return showMessage("El usuario debe tener entre 3 y 20 caracteres: letras, números o guion bajo.", true);
        }

        showMessage("Creando cuenta...");
        const { data, error } = await supabaseClient.auth.signUp({
            email: form.elements.email.value.trim(),
            password: form.elements.password.value,
            options: {
                data: {
                    username: username
                }
            }
        });

        if (error) return showMessage(error.message, true);

        if (data.session) {
            currentUser = data.user;
            const { error: profileError } = await supabaseClient.from("profiles").upsert({
                id: data.user.id,
                username,
                display_name: username
            });
            if (profileError) {
                showMessage("La cuenta se creó, pero no se pudo guardar el perfil: " + profileError.message, true);
                return;
            }
            await loadProfile();
            fillProfileForm();
            showView("Perfil");
            showMessage("¡Cuenta creada!");
        } else {
            form.reset();
            showView("Acceso");
            showMessage("Cuenta creada. Revisa tu correo para confirmar el registro antes de iniciar sesión.");
        }
    }

    async function saveProfile(event) {
        event.preventDefault();
        if (!currentUser || !supabaseClient) return;

        const form = event.currentTarget;
        const username = form.elements.username.value.trim();
        const avatarUrl = form.elements.avatar_url.value.trim();
        if (!/^[A-Za-z0-9_]{3,20}$/.test(username)) {
            return showMessage("El usuario debe tener entre 3 y 20 caracteres: letras, números o guion bajo.", true);
        }

        if (avatarUrl) {
            try {
                const url = new URL(avatarUrl);
                if (url.protocol !== "https:") throw new Error();
            } catch {
                return showMessage("El avatar debe ser una URL válida que empiece por https://.", true);
            }
        }

        const profile = {
            id: currentUser.id,
            username,
            display_name: form.elements.display_name.value.trim() || username,
            avatar_url: avatarUrl || null,
            bio: form.elements.bio.value.trim()
        };

        const { error } = await supabaseClient.from("profiles").upsert(profile);
        if (error) return showMessage(error.message, true);

        currentProfile = profile;
        updateAccessButton();
        fillProfileForm();
        showMessage("Perfil actualizado.");
    }

    async function resetPassword() {
        if (!supabaseClient) return showMessage("Falta configurar la conexión con Supabase.", true);
        const email = $("#cuentaLogin").elements.email.value.trim();
        if (!email) return showMessage("Escribe tu correo en el campo de inicio de sesión.", true);

        const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
            redirectTo: window.location.origin + window.location.pathname
        });
        showMessage(error ? error.message : "Si el correo está registrado, recibirás instrucciones para restablecer la contraseña.", !!error);
    }

    async function logout() {
        const { error } = await supabaseClient.auth.signOut();
        if (error) return showMessage(error.message, true);
        currentUser = null;
        currentProfile = null;
        updateAccessButton();
        closeModal();
    }

    async function refreshSession() {
        const { data, error } = await supabaseClient.auth.getSession();
        if (error) {
            console.error("Error comprobando la sesión:", error.message);
            return;
        }
        currentUser = data.session?.user || null;
        await loadProfile();
    }

    function showConfigurationError() {
        const button = $("#cuentaTextoBoton");
        if (button) button.textContent = "Cuenta (configurar)";
        console.warn(
            "NovaFlux: configura window.NOVAFLUX_SUPABASE_URL y " +
            "window.NOVAFLUX_SUPABASE_ANON_KEY en supabase-config.js."
        );
    }

    async function start() {
        createInterface();

        const url = window.NOVAFLUX_SUPABASE_URL;
        const key = window.NOVAFLUX_SUPABASE_ANON_KEY;

        if (!url || !key || !window.supabase?.createClient) {
            showConfigurationError();
            return;
        }

        supabaseClient = window.supabase.createClient(url, key);
        await refreshSession();

        supabaseClient.auth.onAuthStateChange(async (_event, session) => {
            currentUser = session?.user || null;
            await loadProfile();
            if (currentUser && $("#cuentaVentana")?.classList.contains("abierta")) {
                fillProfileForm();
            }
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", start);
    } else {
        start();
    }
})();
