async function waitForAuth() {
    for (let index = 0; index < 20; index += 1) {
        if (window.bodyLabAuth) return window.bodyLabAuth;
        await new Promise((resolve) => window.setTimeout(resolve, 50));
    }
    return null;
}

function initials(name) {
    const words = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return "B";
    if (words.length === 1) return words[0].slice(0, 2).toLocaleUpperCase("tr-TR");
    return `${words[0][0]}${words[1][0]}`.toLocaleUpperCase("tr-TR");
}

function formatDate(value) {
    if (!value) return "-";
    const date = new Date(`${value}T00:00:00`);
    return Number.isNaN(date.getTime())
        ? String(value)
        : date.toLocaleDateString("tr-TR");
}

function numberText(value, suffix = "") {
    if (value === null || value === undefined || value === "") return "-";
    return `${Number(value).toLocaleString("tr-TR", { maximumFractionDigits: 1 })}${suffix}`;
}

async function loadPrograms(auth) {
    const list = document.getElementById("profilProgramListesi");
    list.innerHTML = "<p>Yükleniyor...</p>";
    const { data, error } = await auth.supabase
        .from("saved_programs")
        .select("id,name,program_data,created_at,updated_at")
        .order("updated_at", { ascending: false });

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
        card.innerHTML = `
            <h3>${program.name}</h3>
            <p>Güncellenme: ${new Date(program.updated_at).toLocaleString("tr-TR")}</p>
        `;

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
            if (!confirm("Bu antrenmanı silmek istiyor musunuz?")) return;
            const { error: deleteError } = await auth.supabase
                .from("saved_programs")
                .delete()
                .eq("id", program.id);
            if (deleteError) {
                alert("Antrenman silinemedi.");
                return;
            }
            await loadPrograms(auth);
        });

        actions.append(openButton, deleteButton);
        card.appendChild(actions);
        list.appendChild(card);
    });
}

async function loadMeasurements(auth) {
    const list = document.getElementById("profilOlcumListesi");
    list.innerHTML = "<p>Yükleniyor...</p>";
    const { data, error } = await auth.supabase
        .from("measurements")
        .select("id,measured_at,kilo,bel,gogus,sag_kol,sol_kol,sag_bacak,sol_bacak,kalca,yag_orani")
        .order("measured_at", { ascending: false });

    if (error) {
        list.innerHTML = "<p>Ölçümler yüklenemedi.</p>";
        return;
    }
    if (!data?.length) {
        list.innerHTML = "<p>Henüz vücut ölçümü bulunmuyor.</p>";
        return;
    }

    list.innerHTML = "";
    data.forEach((measurement, index) => {
        const newer = data[index + 1];
        const kiloComparison = newer?.kilo != null && measurement.kilo != null
            ? Number(measurement.kilo) - Number(newer.kilo)
            : null;

        const card = document.createElement("article");
        card.className = "profil-veri-karti";
        card.innerHTML = `
            <h3>${formatDate(measurement.measured_at)}</h3>
            <p>Kilo: ${numberText(measurement.kilo, " kg")}${kiloComparison !== null ? ` · Önceki: ${kiloComparison > 0 ? "+" : ""}${kiloComparison.toFixed(1)} kg` : ""}</p>
            <p>Bel: ${numberText(measurement.bel, " cm")} · Göğüs: ${numberText(measurement.gogus, " cm")}</p>
            <p>Sağ Kol: ${numberText(measurement.sag_kol, " cm")} · Sol Kol: ${numberText(measurement.sol_kol, " cm")}</p>
            <p>Sağ Bacak: ${numberText(measurement.sag_bacak, " cm")} · Sol Bacak: ${numberText(measurement.sol_bacak, " cm")}</p>
            <p>Kalça: ${numberText(measurement.kalca, " cm")} · Yağ Oranı: ${numberText(measurement.yag_orani, "%")}</p>
        `;

        const actions = document.createElement("div");
        actions.className = "profil-veri-actions";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.textContent = "Düzenle";
        editButton.addEventListener("click", async () => {
            const kilo = prompt("Kilo (kg):", measurement.kilo ?? "");
            if (kilo === null) return;
            const bel = prompt("Bel (cm):", measurement.bel ?? "");
            if (bel === null) return;
            const gogus = prompt("Göğüs (cm):", measurement.gogus ?? "");
            if (gogus === null) return;
            const sagKol = prompt("Sağ Kol (cm):", measurement.sag_kol ?? "");
            if (sagKol === null) return;
            const solKol = prompt("Sol Kol (cm):", measurement.sol_kol ?? "");
            if (solKol === null) return;
            const sagBacak = prompt("Sağ Bacak (cm):", measurement.sag_bacak ?? "");
            if (sagBacak === null) return;
            const solBacak = prompt("Sol Bacak (cm):", measurement.sol_bacak ?? "");
            if (solBacak === null) return;
            const kalca = prompt("Kalça (cm):", measurement.kalca ?? "");
            if (kalca === null) return;
            const yagOrani = prompt("Yağ oranı (%):", measurement.yag_orani ?? "");
            if (yagOrani === null) return;

            const updatePayload = {
                kilo: kilo === "" ? null : Number(kilo),
                bel: bel === "" ? null : Number(bel),
                gogus: gogus === "" ? null : Number(gogus),
                sag_kol: sagKol === "" ? null : Number(sagKol),
                sol_kol: solKol === "" ? null : Number(solKol),
                sag_bacak: sagBacak === "" ? null : Number(sagBacak),
                sol_bacak: solBacak === "" ? null : Number(solBacak),
                kalca: kalca === "" ? null : Number(kalca),
                yag_orani: yagOrani === "" ? null : Number(yagOrani),
                updated_at: new Date().toISOString()
            };

            const { error: updateError } = await auth.supabase
                .from("measurements")
                .update(updatePayload)
                .eq("id", measurement.id);

            if (updateError) {
                alert("Ölçüm güncellenemedi.");
                return;
            }
            await loadMeasurements(auth);
        });

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Sil";
        deleteButton.addEventListener("click", async () => {
            if (!confirm("Bu ölçüm kaydını silmek istiyor musunuz?")) return;
            const { error: deleteError } = await auth.supabase
                .from("measurements")
                .delete()
                .eq("id", measurement.id);
            if (deleteError) {
                alert("Ölçüm silinemedi.");
                return;
            }
            await loadMeasurements(auth);
        });

        actions.append(editButton, deleteButton);
        card.appendChild(actions);
        list.appendChild(card);
    });
}

async function init() {
    const auth = await waitForAuth();
    if (!auth) return;

    const session = await auth.getSession();
    if (!session?.user) {
        window.location.replace("account.html#giris");
        return;
    }

    auth.supabase.auth.onAuthStateChange((_event, nextSession) => {
        if (!nextSession?.user) {
            window.location.replace("account.html#giris");
        }
    });

    async function guardProfileSession() {
        const currentSession = await auth.getSession();
        if (!currentSession?.user) {
            window.location.replace("account.html#giris");
        }
    }

    window.addEventListener("pageshow", guardProfileSession);

    const user = session.user;
    const metadata = user.user_metadata || {};
    const displayName = metadata.display_name || metadata.full_name || metadata.name || user.email?.split("@")[0] || "Kullanıcı";
    const photoUrl = metadata.avatar_url || metadata.picture || "";

    document.getElementById("profilKullaniciAdi").textContent = displayName;
    document.getElementById("profilEposta").textContent = user.email || "";
    document.getElementById("profilAyarEposta").textContent = user.email || "";
    document.getElementById("profilGorunenAd").value = displayName;

    const avatar = document.getElementById("profilAvatar");
    if (photoUrl) {
        const image = document.createElement("img");
        image.src = photoUrl;
        image.alt = "";
        avatar.innerHTML = "";
        avatar.appendChild(image);
    } else {
        avatar.textContent = initials(displayName);
    }

    document.querySelectorAll(".profil-sekme").forEach((tab) => {
        tab.addEventListener("click", () => {
            document.querySelectorAll(".profil-sekme").forEach((item) => item.classList.toggle("aktif", item === tab));
            document.querySelectorAll("[data-profil-bolum-icerik]").forEach((section) => {
                const active = section.dataset.profilBolumIcerik === tab.dataset.profilBolum;
                section.hidden = !active;
                section.classList.toggle("aktif", active);
            });

            if (tab.dataset.profilBolum === "programlar") loadPrograms(auth);
            if (tab.dataset.profilBolum === "olcumler") loadMeasurements(auth);
        });
    });

    document.getElementById("profilBilgiForm").addEventListener("submit", async (event) => {
        event.preventDefault();
        const displayName = document.getElementById("profilGorunenAd").value.trim();
        if (!displayName) return;
        const { error } = await auth.updateProfile(displayName);
        if (error) {
            alert("Profil güncellenemedi.");
            return;
        }
        document.getElementById("profilKullaniciAdi").textContent = displayName;
        document.getElementById("profilAvatar").textContent = initials(displayName);
        alert("Profil bilgileri güncellendi.");
    });

    document.getElementById("profilSifreForm").addEventListener("submit", async (event) => {
        event.preventDefault();
        const password = document.getElementById("profilYeniSifre").value;
        const { error } = await auth.updatePassword(password);
        if (error) {
            alert("Şifre değiştirilemedi.");
            return;
        }
        document.getElementById("profilYeniSifre").value = "";
        alert("Şifre değiştirildi.");
    });

    document.getElementById("profilSifreSifirlamaBtn").addEventListener("click", async () => {
        const { error } = await auth.resetPassword(user.email);
        if (error) {
            alert("Şifre sıfırlama bağlantısı gönderilemedi.");
            return;
        }
        alert("Şifre sıfırlama bağlantısı e-posta adresinize gönderildi.");
    });

    document.getElementById("profilCikisBtn").addEventListener("click", async () => {
        const { error } = await auth.signOut();
        if (error) {
            alert("Çıkış yapılamadı. Tekrar deneyin.");
            return;
        }
        window.location.replace("account.html#giris");
    });
}

init();
