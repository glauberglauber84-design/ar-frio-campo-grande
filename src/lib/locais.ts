import locaisJson from '../data/locais.json';
import { allBairros } from '../data/bairros';
import type { Local } from '../types';

// Rotulos que sobrepoem o locais.json (fato do cliente: sem laudo/PMOC com responsavel tecnico).
const labelOverrides: Record<string, string> = {
  'contrato-pmoc': 'Manutenção de Ar-Condicionado para Empresas',
};

const locais: Local[] = (locaisJson as Local[]).map((l) => ({
  ...l,
  bairros: allBairros,
  servicoLabel: labelOverrides[l.servico] ?? l.servicoLabel,
}));

export function loadLocais(): Local[] {
  return locais;
}

export function loadBairros(): string[] {
  return [...allBairros].sort((a, b) => a.localeCompare(b, 'pt-BR'));
}

export function slugOf(l: Pick<Local, 'servico' | 'cidade'>): string {
  return `${l.servico}-${l.cidade}`;
}

export function pathOf(l: Pick<Local, 'servico' | 'cidade'>): string {
  return `/${slugOf(l)}/`;
}

export function bairroSlug(bairro: string): string {
  return bairro
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function bairroPathOf(local: Pick<Local, 'servico' | 'cidade'>, bairro: string): string {
  return `/${slugOf(local)}/${bairroSlug(bairro)}/`;
}
