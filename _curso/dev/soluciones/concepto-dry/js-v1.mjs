export const IVA = 0.21;
export const conIva = (b) => b * (1 + IVA);
export const soloIva = (b) => b * IVA;
export const sinIva = (t) => t / (1 + IVA);
