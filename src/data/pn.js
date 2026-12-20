import acData from "./AC.json";

export const pn = { ...acData };

Object.defineProperty(pn, "getACLibelle", {
    enumerable: false,
    value(code) {
        if (!code) return null;
        const codeNorm = String(code).toUpperCase().trim();

        for (const group of Object.values(acData)) {
            if (!group?.niveaux) continue;
            for (const niveau of group.niveaux) {
                const ac = (niveau.acs || []).find(
                    (a) => String(a?.code || "").toUpperCase().trim() === codeNorm
                );
                if (ac) return ac.libelle || null;
            }
        }
        return null;
    },
});