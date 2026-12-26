import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const SUPABASE_URL = "https://uqqzhowdnrominjfrnes.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_cWttrINsgwPgoj-mFfk6ag_VoxyDM8V";

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
    }
});

window.bodyLabAuth = {
    supabase,
    signUp,
    signIn,
    signOut,
    resetPassword,
    updatePassword,
    updateProfile,
    getSession
};

async function getSession() {
    const { data, error } = await supabase.auth.getSession();
    if (error) throw error;
    return data.session;
}

async function signUp(email, password, displayName = "") {
    const cleanEmail = String(email || "").trim();
    const cleanPassword = String(password || "");
    if (!cleanEmail || !cleanPassword) {
        throw new Error("E-posta ve şifre gereklidir.");
    }
    if (cleanPassword.length < 6) {
        throw new Error("Şifre en az 6 karakter olmalıdır.");
    }

    return supabase.auth.signUp({
        email: cleanEmail,
        password: cleanPassword,
        options: {
            emailRedirectTo: new URL("account.html", window.location.href).href,
            data: {
                display_name: String(displayName || "").trim()
            }
        }
    });
}

async function signIn(email, password) {
    const cleanEmail = String(email || "").trim();
    const cleanPassword = String(password || "");
    if (!cleanEmail || !cleanPassword) {
        throw new Error("E-posta ve şifre gereklidir.");
    }

    return supabase.auth.signInWithPassword({
        email: cleanEmail,
        password: cleanPassword
    });
}

async function signOut() {
    return supabase.auth.signOut();
}

async function resetPassword(email) {
    const cleanEmail = String(email || "").trim();
    if (!cleanEmail) {
        throw new Error("E-posta adresi gereklidir.");
    }

    return supabase.auth.resetPasswordForEmail(cleanEmail, {
        redirectTo: new URL("account.html#sifre-yenile", window.location.href).href
    });
}

async function updatePassword(password) {
    const cleanPassword = String(password || "");
    if (cleanPassword.length < 6) {
        throw new Error("Yeni şifre en az 6 karakter olmalıdır.");
    }

    return supabase.auth.updateUser({ password: cleanPassword });
}

async function updateProfile(displayName) {
    return supabase.auth.updateUser({
        data: {
            display_name: String(displayName || "").trim()
        }
    });
}

async function requireSession() {
    const session = await getSession();
    if (!session?.user) {
        throw new Error("Giriş yapmanız gerekiyor.");
    }
    return session;
}

async function saveSavedProgram(programName, programData, localOriginKey = "") {
    const session = await requireSession();
    const payload = {
        user_id: session.user.id,
        name: String(programName || "Kayıtlı Antrenman").trim(),
        program_data: programData,
        updated_at: new Date().toISOString()
    };

    const existing = await supabase
        .from("saved_programs")
        .select("id")
        .eq("name", payload.name)
        .limit(1)
        .maybeSingle();

    if (existing.data?.id) {
        return supabase
            .from("saved_programs")
            .update(payload)
            .eq("id", existing.data.id)
            .select()
            .maybeSingle();
    }

    return supabase
        .from("saved_programs")
        .insert(payload)
        .select()
        .maybeSingle();
}

async function listSavedPrograms() {
    await requireSession();
    return supabase
        .from("saved_programs")
        .select("id,name,program_data,created_at,updated_at")
        .order("updated_at", { ascending: false });
}

async function updateSavedProgram(id, programName, programData) {
    await requireSession();
    return supabase
        .from("saved_programs")
        .update({
            name: String(programName || "Kayıtlı Antrenman").trim(),
            program_data: programData,
            updated_at: new Date().toISOString()
        })
        .eq("id", id)
        .select()
        .maybeSingle();
}

async function deleteSavedProgram(id) {
    await requireSession();
    return supabase
        .from("saved_programs")
        .delete()
        .eq("id", id);
}

async function saveMeasurement(measurement) {
    const session = await requireSession();
    const payload = {
        user_id: session.user.id,
        measured_at: measurement.tarih,
        kilo: measurement.kilo ?? null,
        bel: measurement.bel ?? null,
        gogus: measurement.gogus ?? null,
        sag_kol: measurement.sagKol ?? null,
        sol_kol: measurement.solKol ?? null,
        sag_bacak: measurement.sagBacak ?? null,
        sol_bacak: measurement.solBacak ?? null,
        kalca: measurement.kalca ?? null,
        yag_orani: measurement.yagOrani ?? null,
        updated_at: new Date().toISOString()
    };

    return supabase
        .from("measurements")
        .insert(payload)
        .select()
        .maybeSingle();
}

async function listMeasurements() {
    await requireSession();
    return supabase
        .from("measurements")
        .select("id,measured_at,kilo,bel,gogus,sag_kol,sol_kol,sag_bacak,sol_bacak,kalca,yag_orani")
        .order("measured_at", { ascending: false });
}

async function deleteMeasurement(id) {
    await requireSession();
    return supabase
        .from("measurements")
        .delete()
        .eq("id", id);
}

async function deleteMeasurementByDate(measuredAt) {
    await requireSession();
    return supabase
        .from("measurements")
        .delete()
        .eq("measured_at", measuredAt);
}

async function saveNutritionDay(date, dayData) {
    const session = await requireSession();
    const payload = {
        user_id: session.user.id,
        date,
        day_data: dayData,
        updated_at: new Date().toISOString()
    };

    const saveResult = await supabase
        .from("nutrition_days")
        .upsert(payload, { onConflict: "user_id,date" })
        .select()
        .maybeSingle();

    return saveResult;
}

async function listNutritionDays() {
    await requireSession();
    return supabase
        .from("nutrition_days")
        .select("id,date,day_data,updated_at")
        .order("date", { ascending: false });
}

async function deleteNutritionDay(date) {
    await requireSession();
    return supabase
        .from("nutrition_days")
        .delete()
        .eq("date", date);
}

window.bodyLabCloud = {
    saveSavedProgram,
    listSavedPrograms,
    updateSavedProgram,
    deleteSavedProgram,
    saveMeasurement,
    listMeasurements,
    deleteMeasurement,
    deleteMeasurementByDate,
    saveNutritionDay,
    listNutritionDays,
    deleteNutritionDay
};

function createAuthMenuLink(text, href, extraClass = "") {
    const link = document.createElement("a");
    link.href = href;
    link.textContent = text;
    link.className = `account-menu-link ${extraClass}`.trim();
    link.dataset.authMenuLink = "true";
    return link;
}

function removeAuthMenuLinks() {
    document.querySelectorAll("[data-auth-menu-link='true']").forEach((link) => link.remove());
}

function getUserDisplayName(user) {
    const metadata = user?.user_metadata || {};
    return String(
        metadata.display_name ||
        metadata.full_name ||
        metadata.name ||
        user?.email?.split("@")[0] ||
        "BodyLab Kullanıcısı"
    ).trim();
}

function getUserInitials(name) {
    const words = String(name || "")
        .trim()
        .split(/\s+/)
        .filter(Boolean);

    if (words.length === 0) return "B";
    if (words.length === 1) return words[0].slice(0, 2).toLocaleUpperCase("tr-TR");
    return `${words[0][0]}${words[1][0]}`.toLocaleUpperCase("tr-TR");
}

function removeProfileArea() {
    document.querySelectorAll("[data-bodylab-profile]").forEach((element) => element.remove());
}

function updateProfileArea(session) {
    removeProfileArea();
    if (!session?.user) return;

    const header = document.querySelector(".ust-bar");
    if (!header) return;

    const user = session.user;
    const displayName = getUserDisplayName(user);
    const metadata = user.user_metadata || {};
    const photoUrl = metadata.avatar_url || metadata.picture || "";

    const profileLink = document.createElement("a");
    profileLink.href = "profil.html";
    profileLink.className = "ust-profil-alani";
    profileLink.dataset.bodylabProfile = "true";
    profileLink.setAttribute("aria-label", `${displayName} profilini aç`);

    const avatar = document.createElement("span");
    avatar.className = "ust-profil-avatar";
    avatar.setAttribute("aria-hidden", "true");

    if (photoUrl) {
        const image = document.createElement("img");
        image.src = photoUrl;
        image.alt = "";
        image.referrerPolicy = "no-referrer";
        avatar.appendChild(image);
    } else {
        avatar.textContent = getUserInitials(displayName);
    }

    const name = document.createElement("span");
    name.className = "ust-profil-ad";
    name.textContent = displayName;

    profileLink.append(avatar, name);
    header.appendChild(profileLink);
}

async function updateAuthMenu(session) {
    const menu = document.querySelector(".menu.site-menu");
    if (!menu) return;

    removeAuthMenuLinks();
    updateProfileArea(session);

    if (session?.user) {
        const logoutLink = createAuthMenuLink("Çıkış Yap", "#");
        logoutLink.addEventListener("click", async (event) => {
            event.preventDefault();
            const { error } = await signOut();
            if (error) {
                alert("Çıkış yapılamadı. Tekrar deneyin.");
                return;
            }
            removeProfileArea();
            window.location.replace("account.html#giris");
        });
        menu.appendChild(createAuthMenuLink("Profilim", "profil.html"));
        menu.appendChild(logoutLink);
    } else {
        menu.appendChild(createAuthMenuLink("Giriş Yap", "account.html#giris"));
    }

    orderAuthMenu(menu, Boolean(session?.user));
}

function orderAuthMenu(menu, isMember) {
    const links = Array.from(menu.querySelectorAll("a"));
    const byHref = new Map();

    links.forEach((link) => {
        const href = link.getAttribute("href") || "";
        byHref.set(href, link);
    });

    const memberOrder = [
        "index.html",
        "profil.html",
        "program.html",
        "beslenme.html",
        "bmi.html",
        "olcumler.html",
        "anatomi.html"
    ];

    const guestOrder = [
        "index.html",
        "account.html#giris",
        "program.html",
        "beslenme.html",
        "bmi.html",
        "anatomi.html"
    ];

    const order = isMember ? memberOrder : guestOrder;

    const allowedHrefs = new Set(order);
    if (isMember) allowedHrefs.add("#");
    links.forEach((link) => {
        const href = link.getAttribute("href") || "";
        if (!allowedHrefs.has(href)) {
            link.remove();
        }
    });

    links.splice(0, links.length, ...Array.from(menu.querySelectorAll("a")));

    order.forEach((href) => {
        const link = byHref.get(href);
        if (link) menu.appendChild(link);
    });

    if (isMember) {
        const logoutLink = Array.from(menu.querySelectorAll("[data-auth-menu-link='true']"))
            .find((link) => link.textContent.trim() === "Çıkış Yap");
        if (logoutLink) menu.appendChild(logoutLink);
    }
}

async function initializeAuth() {
    let session = null;

    try {
        session = await getSession();
    } catch (error) {
        console.error("Supabase oturumu okunamadı:", error);
    }

    await updateAuthMenu(session);
    window.dispatchEvent(new CustomEvent("bodylab:auth-ready", {
        detail: { session }
    }));

    supabase.auth.onAuthStateChange((_event, nextSession) => {
        updateAuthMenu(nextSession);
        window.dispatchEvent(new CustomEvent("bodylab:auth-changed", {
            detail: { session: nextSession }
        }));
    });
}

const accountPage = document.querySelector("[data-account-page]");
let passwordRecoveryActive = false;

if (accountPage) {
    getSession()
        .then((session) => {
            setupAccountPage(session);
        })
        .catch(() => {
            setupAccountPage(null);
        });

    supabase.auth.onAuthStateChange((event, session) => {
        if (event === "PASSWORD_RECOVERY" && accountPage) {
            passwordRecoveryActive = true;
            window.location.hash = "sifre-yenile";
        }
        setupAccountPage(session);
    });

    window.addEventListener("hashchange", () => {
        showAccountMessage("");
        getSession()
            .then((session) => setupAccountPage(session))
            .catch(() => setupAccountPage(null));
    });
}

function setAccountView(view) {
    const sections = accountPage?.querySelectorAll("[data-account-view]");
    sections?.forEach((section) => {
        const isActive = section.dataset.accountView === view;
        section.hidden = !isActive;
        section.toggleAttribute("hidden", !isActive);
        section.style.display = isActive ? "" : "none";
    });
}

function showAccountMessage(message, isError = false) {
    const box = document.getElementById("accountMessage");
    if (!box) return;
    box.textContent = message;
    box.className = `account-message ${isError ? "hata" : "basari"}`;
}

function formatProfileDate(value) {
    if (!value) return "";
    const date = new Date(`${value}T00:00:00`);
    return Number.isNaN(date.getTime())
        ? String(value)
        : date.toLocaleDateString("tr-TR");
}

function toDisplayNumber(value, suffix = "") {
    if (value === null || value === undefined || value === "") return "-";
    return `${Number(value).toLocaleString("tr-TR", { maximumFractionDigits: 1 })}${suffix}`;
}

async function loadProfilePrograms() {
    const list = document.getElementById("profilProgramListesi");
    if (!list || !window.bodyLabCloud) return;

    list.innerHTML = "<p>Kayıtlı antrenmanlar yükleniyor...</p>";
    const { data, error } = await window.bodyLabCloud.listSavedPrograms();
    if (error) {
        list.innerHTML = "<p>Antrenmanlar yüklenemedi.</p>";
        return;
    }

    if (!data?.length) {
        list.innerHTML = "<p>Henüz kaydedilmiş antrenman bulunmuyor.</p>";
        return;
    }

    list.innerHTML = "";
    data.forEach((program) => {
        const card = document.createElement("article");
        card.className = "profil-veri-karti";

        const title = document.createElement("h4");
        title.textContent = program.name;

        const date = document.createElement("p");
        date.textContent = `Güncellenme: ${new Date(program.updated_at).toLocaleString("tr-TR")}`;

        const actions = document.createElement("div");
        actions.className = "profil-veri-actions";

        const openButton = document.createElement("button");
        openButton.type = "button";
        openButton.textContent = "Aç";
        openButton.addEventListener("click", () => {
            localStorage.setItem("bodyLabAktifProgram", JSON.stringify(program.program_data));
            localStorage.setItem("bodyLabAcikKayitliProgramId", program.id);
            window.location.href = "program.html";
        });

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Sil";
        deleteButton.addEventListener("click", async () => {
            if (!confirm("Bu antrenmanı silmek istediğinize emin misiniz?")) return;
            const { error: deleteError } = await window.bodyLabCloud.deleteSavedProgram(program.id);
            if (deleteError) {
                showAccountMessage("Antrenman silinemedi.", true);
                return;
            }
            await loadProfilePrograms();
        });

        actions.append(openButton, deleteButton);
        card.append(title, date, actions);
        list.appendChild(card);
    });
}

async function loadProfileMeasurements() {
    const list = document.getElementById("profilOlcumListesi");
    if (!list || !window.bodyLabCloud) return;

    list.innerHTML = "<p>Ölçüm geçmişi yükleniyor...</p>";
    const { data, error } = await window.bodyLabCloud.listMeasurements();
    if (error) {
        list.innerHTML = "<p>Ölçümler yüklenemedi.</p>";
        return;
    }

    if (!data?.length) {
        list.innerHTML = "<p>Henüz kayıtlı vücut ölçümü bulunmuyor.</p>";
        return;
    }

    list.innerHTML = "";
    data.forEach((measurement, index) => {
        const card = document.createElement("article");
        card.className = "profil-veri-karti";
        const newer = data[index + 1];
        const comparison = newer
            ? Number(measurement.kilo) - Number(newer.kilo)
            : null;

        card.innerHTML = `
            <h4>${formatProfileDate(measurement.measured_at)}</h4>
            <p>Kilo: ${toDisplayNumber(measurement.kilo, " kg")}${comparison !== null && Number.isFinite(comparison) ? ` · Önceki: ${comparison > 0 ? "+" : ""}${comparison.toFixed(1)} kg` : ""}</p>
            <p>Bel: ${toDisplayNumber(measurement.bel, " cm")} · Göğüs: ${toDisplayNumber(measurement.gogus, " cm")}</p>
            <p>Sağ Kol: ${toDisplayNumber(measurement.sag_kol, " cm")} · Sol Kol: ${toDisplayNumber(measurement.sol_kol, " cm")}</p>
            <p>Sağ Bacak: ${toDisplayNumber(measurement.sag_bacak, " cm")} · Sol Bacak: ${toDisplayNumber(measurement.sol_bacak, " cm")}</p>
            <p>Kalça: ${toDisplayNumber(measurement.kalca, " cm")} · Yağ Oranı: ${toDisplayNumber(measurement.yag_orani, "%")}</p>
        `;
        list.appendChild(card);
    });
}

async function loadProfileNutrition() {
    const list = document.getElementById("profilBeslenmeListesi");
    if (!list || !window.bodyLabCloud) return;

    list.innerHTML = "<p>Beslenme geçmişi yükleniyor...</p>";
    const { data, error } = await window.bodyLabCloud.listNutritionDays();
    if (error) {
        list.innerHTML = "<p>Beslenme kayıtları yüklenemedi.</p>";
        return;
    }

    if (!data?.length) {
        list.innerHTML = "<p>Son 60 güne ait beslenme kaydı bulunmuyor.</p>";
        return;
    }

    list.innerHTML = "";
    data.forEach((record) => {
        const dayData = record.day_data || {};
        let calories = 0;
        let protein = 0;
        let carbs = 0;
        let fat = 0;

        Object.values(dayData).forEach((meal) => {
            if (!Array.isArray(meal)) return;
            meal.forEach((food) => {
                calories += Number(food.kalori) || 0;
                protein += Number(food.protein) || 0;
                carbs += Number(food.karbonhidrat) || 0;
                fat += Number(food.yag) || 0;
            });
        });

        const card = document.createElement("article");
        card.className = "profil-veri-karti";
        card.innerHTML = `
            <h4>${formatProfileDate(record.date)}</h4>
            <p>Kalori: ${Math.round(calories)} kcal · Protein: ${protein.toFixed(1)} g</p>
            <p>Karbonhidrat: ${carbs.toFixed(1)} g · Yağ: ${fat.toFixed(1)} g</p>
        `;

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Gün Kaydını Sil";
        deleteButton.addEventListener("click", async () => {
            if (!confirm("Bu günün beslenme kaydını silmek istiyor musunuz?")) return;
            const { error: deleteError } = await window.bodyLabCloud.deleteNutritionDay(record.date);
            if (deleteError) {
                showAccountMessage("Beslenme kaydı silinemedi.", true);
                return;
            }
            await loadProfileNutrition();
        });

        card.appendChild(deleteButton);
        list.appendChild(card);
    });
}

function setupProfileTabs() {
    if (document.querySelector(".profil-sekme[data-tabs-ready='true']")) return;
    document.querySelectorAll(".profil-sekme").forEach((tab) => {
        tab.dataset.tabsReady = "true";
        tab.addEventListener("click", () => {
            document.querySelectorAll(".profil-sekme").forEach((item) => {
                item.classList.toggle("aktif", item === tab);
            });
            document.querySelectorAll("[data-profil-bolum-icerik]").forEach((section) => {
                const active = section.dataset.profilBolumIcerik === tab.dataset.profilBolum;
                section.hidden = !active;
                section.classList.toggle("aktif", active);
            });

            if (tab.dataset.profilBolum === "programlar") loadProfilePrograms();
            if (tab.dataset.profilBolum === "olcumler") loadProfileMeasurements();
            if (tab.dataset.profilBolum === "beslenme") loadProfileNutrition();
        });
    });
}

function translateAuthError(error) {
    const raw = String(error?.message || "").toLocaleLowerCase("tr-TR");

    if (raw.includes("invalid login credentials")) {
        return "E-posta veya şifre hatalı.";
    }
    if (raw.includes("email not confirmed")) {
        return "E-posta adresiniz doğrulanmadı. E-posta kutunuzdaki doğrulama bağlantısını açın.";
    }
    if (raw.includes("user already registered")) {
        return "Bu e-posta adresiyle zaten bir hesap var.";
    }
    if (raw.includes("password") && raw.includes("weak")) {
        return "Şifre yeterince güçlü değil. En az 6 karakter kullanın.";
    }
    if (raw.includes("email address") && raw.includes("invalid")) {
        return "Geçerli bir e-posta adresi girin.";
    }
    if (raw.includes("rate limit")) {
        return "Çok fazla deneme yapıldı. Lütfen kısa süre sonra tekrar deneyin.";
    }
    if (raw.includes("network") || raw.includes("fetch")) {
        return "Bağlantı sağlanamadı. İnternet bağlantınızı kontrol edin.";
    }

    return error?.message || "İşlem tamamlanamadı.";
}

async function setupAccountPage(session) {
    if (!accountPage) return;

    accountPage.classList.toggle("profil-aktif", Boolean(session));

    const guestViews = accountPage.querySelectorAll("[data-guest-only]");
    const memberViews = accountPage.querySelectorAll("[data-member-only]");

    guestViews.forEach((element) => {
        element.hidden = Boolean(session);
    });
    memberViews.forEach((element) => {
        element.hidden = !session;
    });

    const emailElement = document.getElementById("accountEmail");
    const displayNameElement = document.getElementById("accountDisplayName");
    if (emailElement) {
        emailElement.textContent = session?.user?.email || "";
    }
    if (displayNameElement) {
        displayNameElement.value =
            session?.user?.user_metadata?.display_name || "";
    }

    if (session) {
        setupProfileTabs();
    }

    const hashView = window.location.hash.split("&")[0].replace("#", "");

    if (hashView === "sifre-yenile" && passwordRecoveryActive) {
        setAccountView("reset");
    } else if (session) {
        window.location.replace("profil.html");
    } else if (hashView === "kayit") {
        setAccountView("signup");
    } else if (hashView === "sifre-talebi") {
        setAccountView("reset-request");
    } else if (hashView === "giris") {
        setAccountView("signin");
    } else {
        setAccountView("signin");
    }
}

document.getElementById("accountSignupForm")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const { data, error } = await signUp(
        form.email.value,
        form.password.value,
        form.displayName.value
    );

    if (error) {
        const raw = String(error.message || "").toLocaleLowerCase("tr-TR");
        const loginMessage = raw.includes("invalid login credentials")
            ? "E-posta veya şifre hatalı."
            : raw.includes("email not confirmed")
                ? "E-posta adresiniz doğrulanmadı. E-posta doğrulama bağlantısını açın."
                : raw.includes("rate limit")
                    ? "Çok fazla deneme yapıldı. Lütfen kısa süre sonra tekrar deneyin."
                    : translateAuthError(error);
        showAccountMessage(loginMessage, true);
        return;
    }

    if (data?.session) {
        showAccountMessage("Hesabınız oluşturuldu.");
        window.setTimeout(() => {
            window.location.href = "index.html";
        }, 400);
    } else {
        showAccountMessage("Hesap oluşturuldu. Oturum açabilmek için e-posta adresinize gelen doğrulama bağlantısını açın.");
    }
});

document.getElementById("accountSigninForm")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    showAccountMessage("Giriş kontrol ediliyor...");
    const { data, error } = await signIn(form.email.value, form.password.value);

    if (error) {
        showAccountMessage("E-posta veya şifre hatalı. E-posta doğrulaması gerekiyorsa kutunuzu kontrol edin.", true);
        return;
    }

    if (data.session) {
        showAccountMessage("Giriş başarılı.");
        setupAccountPage(data.session);
        window.setTimeout(() => {
            window.location.href = "index.html";
        }, 350);
    }
});

document.getElementById("accountLogoutBtn")?.addEventListener("click", async () => {
    const { error } = await signOut();
    if (error) {
        showAccountMessage(translateAuthError(error), true);
    } else {
        showAccountMessage("Çıkış yapıldı.");
    }
});

document.getElementById("accountResetRequestForm")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const { error } = await resetPassword(form.email.value);

    if (error) {
        showAccountMessage(translateAuthError(error), true);
        return;
    }

    showAccountMessage("Şifre sıfırlama bağlantısı e-posta adresinize gönderildi.");
});

document.getElementById("accountResetPasswordForm")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const { error } = await updatePassword(form.password.value);

    if (error) {
        showAccountMessage(translateAuthError(error), true);
        return;
    }

    showAccountMessage("Şifreniz güncellendi.");
});

document.getElementById("accountProfileForm")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const { error } = await updateProfile(form.displayName.value);

    if (error) {
        showAccountMessage(translateAuthError(error), true);
        return;
    }

    showAccountMessage("Profil bilgileri güncellendi.");
    const session = await getSession();
    if (session) updateProfileArea(session);
});

initializeAuth();
